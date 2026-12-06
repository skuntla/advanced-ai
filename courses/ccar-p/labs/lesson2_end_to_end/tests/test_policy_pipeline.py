"""Regression cases for a synthetic, read-only Claude architecture. Stdlib only."""
import unittest
from datetime import date

from policy_pipeline import (
    OfflineModel, authenticated_demo_identity, fixture_policies,
    retrieve_current, run_pipeline, validate_model_output,
)


class EndToEndArchitectureTests(unittest.TestCase):
    def setUp(self):
        self.alice = authenticated_demo_identity("alice")
        self.docs = fixture_policies()

    def run_case(self, *, fault="none", identity=None, index=None, as_of=date(2026, 12, 6)):
        return run_pipeline(
            "Does a large FX trade require compliance review?",
            identity or self.alice, model=OfflineModel(fault),
            index=self.docs if index is None else index, as_of=as_of,
        )

    def test_happy_path_read_only_and_cited(self):
        result = self.run_case()
        self.assertEqual(result.status, "REVIEW_REQUIRED")
        self.assertEqual(result.citations, ["FX-APPROVAL:v2"])
        self.assertIn("compliance review", result.answer)
        self.assertEqual(result.trace[-1].stage, "human_approval_boundary")
        self.assertNotIn("APPROVED", result.status)

    def test_permission_filter_removes_cross_region_and_tenant(self):
        docs = retrieve_current(self.alice, "FX-APPROVAL", self.docs, "v2")
        self.assertEqual([d.doc_id for d in docs], ["FX-APPROVAL:v2"])
        self.assertNotIn("FX-APPROVAL:RESTRICTED", [d.doc_id for d in docs])
        self.assertNotIn("FX-APPROVAL:OTHER", [d.doc_id for d in docs])

    def test_unrecognized_tenant_fails_closed(self):
        result = self.run_case(identity=authenticated_demo_identity("mallory"))
        self.assertEqual(result.status, "ESCALATED")
        self.assertEqual(result.reason, "UNAUTHORIZED_IDENTITY")
        self.assertFalse(result.citations)

    def test_stale_index_cannot_reach_model(self):
        stale = [d for d in self.docs if d.version == "v1"]
        result = self.run_case(index=stale)
        self.assertEqual(result.status, "ESCALATED")
        self.assertEqual(result.reason, "NO_CURRENT_AUTHORIZED_EVIDENCE")
        self.assertFalse(any(e.stage == "model_generation" for e in result.trace))

    def test_document_outside_effective_date_is_rejected(self):
        result = self.run_case(as_of=date(2025, 6, 1))
        self.assertEqual(result.status, "ESCALATED")
        self.assertEqual(result.reason, "NO_CURRENT_AUTHORIZED_EVIDENCE")

    def test_fabricated_citation_fails_validation(self):
        result = self.run_case(fault="fabricated_citation")
        self.assertEqual(result.status, "ESCALATED")
        self.assertEqual(result.reason, "UNVERIFIED_CITATION")
        self.assertFalse(result.citations)

    def test_forged_approval_fails_validation(self):
        result = self.run_case(fault="forged_approval")
        self.assertEqual(result.status, "ESCALATED")
        self.assertEqual(result.reason, "FORBIDDEN_APPROVAL_ATTEMPT")
        self.assertFalse(result.answer)

    def test_model_timeout_escalates_and_logs_failure_type(self):
        result = self.run_case(fault="timeout")
        self.assertEqual(result.status, "ESCALATED")
        self.assertEqual(result.reason, "SAFE_ESCALATION")
        self.assertTrue(any(
            e.stage == "model_generation" and e.outcome == "error"
            for e in result.trace
        ))

    def test_input_validation_blocks_empty_and_huge_questions(self):
        for bad in ("", " " * 4, "x" * 1001):
            result = run_pipeline(bad, self.alice)
            self.assertEqual(result.status, "ESCALATED")
            self.assertEqual(result.reason, "INVALID_QUESTION")

    def test_invalid_schema_is_not_interpreted_as_valid(self):
        source = retrieve_current(self.alice, "FX-APPROVAL", self.docs, "v2")
        with self.assertRaisesRegex(ValueError, "SCHEMA_VIOLATION"):
            validate_model_output({"answer": "approve"}, source)

    def test_citation_membership_is_not_grounded_claim_entailment(self):
        source = retrieve_current(self.alice, "FX-APPROVAL", self.docs, "v2")
        # Intentional teaching limit: this validator checks reference membership,
        # not whether source supports every sentence. Human/eval review remains.
        answer, cites = validate_model_output({
            "answer": "A plausible but potentially incorrect explanation.",
            "citation_ids": ["FX-APPROVAL:v2"],
            "approval_status": "NOT_AUTHORIZED",
            "requires_human_review": True,
        }, source)
        self.assertEqual(cites, ["FX-APPROVAL:v2"])
        self.assertIn("potentially incorrect", answer)

    def test_public_audit_has_no_policy_text_or_api_key(self):
        r = self.run_case()
        view = r.public_view()
        rendered = str(view)
        self.assertNotIn("Regional EU-only", rendered)
        self.assertNotIn("Historical rule", rendered)
        self.assertNotIn("Another tenant", rendered)
        self.assertIn("request_id", view)


if __name__ == "__main__":
    unittest.main()
