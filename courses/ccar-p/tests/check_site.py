#!/usr/bin/env python3
"""Structural CCAR-P site smoke tests. No external dependencies."""
from pathlib import Path
from html.parser import HTMLParser
import json
root=Path(__file__).resolve().parents[1]
outline=json.loads((root/'content/course-outline.json').read_text(encoding='utf-8'))
items=[e for d in outline['domains'] for e in d['lessons']]
assert len(outline['domains'])==7 and len(items)==38, '38 lessons / 7 domains'
assert sum(d['weight'] for d in outline['domains'])==100
published=[e for e in items if e['status']=='published']
assert len(published)==6 and all(e['domain']==1 for e in published)
assert all(e['status']=='planned' and e['url'] is None for e in items if e['domain']!=1)
for item in published:
    assert (root/item['url']).is_file(), f'Missing published URL {item}'
index=(root/'index.html').read_text(encoding='utf-8')
for item in published:
    assert item['url'] in index, f'Missing index link for {item["url"]}'
assert 'assets/domain1.js' in index
for asset in ('assets/styles.css','assets/app.js','assets/domain1.css','assets/domain1.js'):
    assert (root/asset).is_file(), f'Missing asset: {asset}'
# Lesson 1 architect mastery v2 — short chapters + archived full source.
import re
hub1=(root/'lessons/01-01.html').read_text(encoding='utf-8')
assert 3000<len(hub1)<11000, 'Lesson 1 dashboard should be short'
assert 'academy-polish.css' in hub1 and 'data-l1-teach-progress' in hub1
assert 'data-l1-progress' in hub1 and 'id="l1-continue"' in hub1
original1=(root/'lessons/01/foundation-reference.html').read_text(encoding='utf-8')
assert len(original1)>90000, 'Original lesson and worked reviews not preserved'
assert original1.count('class="question"')==6
assert original1.count('class="m1-q"')==8
assert 'id="review-notes"' in original1
assert 'id="m1-discovery"' in original1
for key in ('volume','minutes','resolution','rate','download-proposal','grade-quiz'):
    assert f'id="{key}"' in original1
lesson1chapters=(
 '01-problem-framing.html','02-discovery-interview.html',
 '03-choosing-solutions.html','04-solution-architecture.html',
 '05-business-value.html','06-pilot-and-failures.html',
 '07-foundation-quiz.html','08-advanced-quiz.html',
 '09-architecture-review.html'
)
for c in lesson1chapters:
    body=(root/'lessons/01'/c).read_text(encoding='utf-8')
    assert f'01/{c}' in hub1
    ids=re.findall(' id="([^"]+)"',body)
    assert len(ids)==len(set(ids)), f'Duplicate HTML IDs in {c}'
    if c == '01-problem-framing.html':
        # Reference teaching format: one visible concept, optional explanation,
        # automatic position saving, and one next-step action.
        assert 15000 < len(body) < 27000
        assert body.count('data-t1-step=') == 5
        assert body.count('data-t1-response') == 5
        assert body.count('data-t1-reveal') == 5
        assert body.count('data-t1-answer') == 5
        assert body.count('data-t1-listen') == 5
        assert 'id="t1-next"' in body and 'id="t1-previous"' in body
        assert 'id="t1-progress-bar"' in body
        assert 'data-topic-visual' in body
        assert '../../assets/lesson1-topic1-simple.css' in body
        assert '../../assets/lesson1-topic1-simple.js' in body
        assert 'id="l1-flow"' not in body
        assert 'id="l1-guided"' not in body
        assert 'data-teach-step=' not in body
        assert '02-discovery-interview.html' in body
        assert 'foundation-reference.html' in body
    else:
        # The remaining eight chapters are unchanged during the Topic 1 pilot.
        assert 4000<len(body)<23500, f'Chapter too large or incomplete: {c}'
        assert 'data-l1-chapter=' in body and 'id="l1-mark"' in body
        assert 'data-l1-progress' in body and 'data-l1-bar' in body
        assert 'data-l1-teach-progress' in body
        assert 'id="l1-guided"' in body and 'id="l1-teach-back"' in body
        assert body.count('data-teach-step=')==4
        assert 'data-teach-narration' in body and 'data-teach-listen' in body
        assert 'data-teach-answer' in body and 'data-teach-cues' in body
        assert '../../assets/lesson1-teach-content.js' in body
        assert '../../assets/lesson1-teacher.js' in body
        assert '../../assets/academy-polish.css' in body
        assert '../../assets/lesson1-teacher.css' in body
        assert '../../assets/lesson1-course.js' in body
        assert '../../assets/lesson2-course.css' in body
        assert '../../assets/lesson1-mastery.js' in body
# Additional test for the chapter's independent progression contract.
topic_controller=(root/'assets/lesson1-topic1-simple.js').read_text(encoding='utf-8')
assert 'ccarp-lesson1-topic1-v1' in topic_controller
assert 'ccarp-lesson1-chapters-v1' in topic_controller
assert "chapters.problem=true" in topic_controller
assert 'saved.notes' in topic_controller and 'saved.revealed' in topic_controller
assert "window.location.assign('02-discovery-interview.html')" in topic_controller
assert 'SpeechSynthesisUtterance' in topic_controller
assert (root/'assets/lesson1-topic1-simple.css').is_file()
assert 'id="m1-discovery"' in (root/'lessons/01/02-discovery-interview.html').read_text()
assert 'data-m1-decision data-correct=' in (root/'lessons/01/03-choosing-solutions.html').read_text()
assert 'id="l1-system"' in (root/'lessons/01/04-solution-architecture.html').read_text()
assert 'id="volume"' in (root/'lessons/01/05-business-value.html').read_text()
assert 'id="l1-pilot"' in (root/'lessons/01/06-pilot-and-failures.html').read_text()
assert (root/'lessons/01/07-foundation-quiz.html').read_text().count('class="question"')==6
assert (root/'lessons/01/08-advanced-quiz.html').read_text().count('class="m1-q"')==8
memo=(root/'lessons/01/09-architecture-review.html').read_text()
assert memo.count('data-m1-field=')==6 and 'id="m1-export"' in memo and 'id="m1-memo"' in memo
for asset in ('lesson1-mastery.js','lesson1-mastery.css','lesson1-course.js','lesson1-course.css',
              'lesson1-teacher.js','lesson1-teacher.css','lesson1-teach-content.js','academy-polish.css'):
    assert (root/'assets'/asset).is_file(), f'Missing Lesson 1 asset {asset}'

# Guided teaching materials contain nine independent content scripts and an explicit
# self-assessment mechanism (not automated AI grading).
teacher=(root/'assets/lesson1-teach-content.js').read_text(encoding='utf-8')
assert teacher.count('headline:')==9 and teacher.count('teach:')==9
assert teacher.count('exampleSimple:')==9 and teacher.count('exampleArchitect:')==9
controller=(root/'assets/lesson1-teacher.js').read_text(encoding='utf-8')
assert 'SpeechSynthesisUtterance' in controller and 'data-teach-cues' in controller
assert 'ccarp-lesson1-teach-v1:' in controller
tracker=(root/'assets/lesson1-course.js').read_text(encoding='utf-8')
assert 'explainedCount' in tracker and 'l1-teach-updated' in tracker
assert 'academy-polish.css' in index
# Lesson 2: concise eight-chapter guided learning path, instead of one long page.
hub=(root/'lessons/01-02.html').read_text(encoding='utf-8')
assert 3000<len(hub)<10000, 'Lesson 2 dashboard should be concise'
assert 'data-l2-progress' in hub and 'l2-continue' in hub
chapter_files=(
    '01-architecture-map.html','02-input-and-retrieval.html',
    '03-context-and-claude.html','04-output-and-approvals.html',
    '05-feedback-and-observability.html','06-runnable-lab.html',
    '07-scenario-questions.html','08-architecture-review.html'
)
assert len(chapter_files)==8
for path in chapter_files:
    relative=Path('lessons/02')/path
    body=(root/relative).read_text(encoding='utf-8')
    assert 4000<len(body)<26000, f'Chapter should be focused and short: {path}'
    assert 'data-l2-chapter=' in body and 'id="l2-mark"' in body
    assert 'data-l2-progress' in body and 'data-l2-bar' in body
    assert '../../assets/lesson2-course.js' in body
    assert '../../assets/lesson2-mastery.js' in body
    assert '../../assets/lesson2-course.css' in body
    assert '../../assets/lesson2-mastery.css' in body
    assert '../../assets/academy-polish.css' in body
    assert 'id="l2-guided"' in body and 'id="l2-interview"' in body
    assert 'id="l2-teach-back"' in body, f'Teach-back missing: {path}'
    assert 'data-l2-teach-progress' in body and 'data-l2-interview-progress' in body
    assert 'data-teach-listen-all' in body, f'Guided narration option missing: {path}'
    assert body.count('data-teach-step=')==4, f'Four guided steps expected: {path}'
    assert body.count('data-l2-diagram-node=')==4, f'Animated diagram node count: {path}'
    for control in ('data-teach-listen','data-teach-speed','data-teach-narration',
                    'data-teach-answer','data-teach-cues',
                    'data-interview-prompt','data-interview-clock',
                    'data-interview-start','data-interview-followup',
                    'data-interview-model','data-interview-criteria'):
        assert control in body, f'Missing {control} in {path}'
    assert '../../assets/lesson2-teach-content.js' in body
    assert '../../assets/lesson2-teacher.js' in body
    assert '../../assets/lesson1-teacher.css' in body
    assert '../../assets/lesson2-teacher.css' in body
    assert f'02/{path}' in hub, f'Dashboard missing {path}'
    ids=re.findall(' id="([^"]+)"',body)
    assert len(ids)==len(set(ids)), f'Duplicate IDs in {path}'
diagram=(root/'lessons/02/01-architecture-map.html').read_text(encoding='utf-8')
assert diagram.count('data-m2-node=')==6 and 'id="m2-play"' in diagram
assert 'id="l2-guard"' in (root/'lessons/02/02-input-and-retrieval.html').read_text()
assert 'id="l2-context"' in (root/'lessons/02/03-context-and-claude.html').read_text()
assert 'id="l2-output-check"' in (root/'lessons/02/04-output-and-approvals.html').read_text()
obs=(root/'lessons/02/05-feedback-and-observability.html').read_text()
assert 'id="m2-latency"' in obs and 'id="m2-feedback-case"' in obs
quiz2=(root/'lessons/02/07-scenario-questions.html').read_text()
assert quiz2.count('class="m2-quiz"')==10
assert quiz2.count('type="checkbox"')==8, 'Two select-TWO items should have eight choices'
memo2=(root/'lessons/02/08-architecture-review.html').read_text()
assert memo2.count('data-m2-field=')==6 and 'id="m2-export"' in memo2
archive=(root/'lessons/02/foundation-reference.html').read_text()
assert archive.count('class="d1-question"')==5, 'Original Lesson 2 foundation preserved'
for name in ('lesson2-course.js','lesson2-course.css','lesson2-mastery.js',
             'lesson2-mastery.css','lesson2-teach-content.js','lesson2-teacher.js',
             'lesson2-teacher.css'):
    assert (root/'assets'/name).is_file()
teach2=(root/'assets/lesson2-teach-content.js').read_text(encoding='utf-8')
assert teach2.count('headline:')==8 and teach2.count('interview:')==8
assert teach2.count('followup:')==8 and teach2.count('exampleSimple:')==8
assert teach2.count('exampleArchitect:')==8
teacher2=(root/'assets/lesson2-teacher.js').read_text(encoding='utf-8')
assert 'SpeechSynthesisUtterance' in teacher2
assert 'data-l2-diagram-node' in teacher2 and 'data-interview-start' in teacher2
assert 'listenAll?.addEventListener' in teacher2 and 'u.onend' in teacher2
assert 'ccarp-lesson2-teach-v1:' in teacher2
assert 'data-l2-teach-progress' in hub and 'data-l2-interview-progress' in hub
assert 'interviewCount' in (root/'assets/lesson2-course.js').read_text(encoding='utf-8')
lab=root/'labs/lesson2_end_to_end'
for name in ('README.md','policy_pipeline.py','tests/test_policy_pipeline.py'):
    assert (lab/name).is_file()
# Lessons 3–6 remain unchanged while upgrading one lesson at a time.
for lesson in range(3,7):
    text=(root/f'lessons/01-0{lesson}.html').read_text(encoding='utf-8')
    assert len(text)>=12000, f'Lesson {lesson} is suspiciously short'
    assert text.count('class="d1-question"')==5, f'Lesson {lesson} missing practice questions'
    assert text.count('data-d1-note=')==4, f'Lesson {lesson} missing lab prompts'
    assert text.count('<section class="card" id="topic-')==5
    assert 'data-d1-quiz' in text and 'data-d1-grade' in text
    assert 'data-d1-complete' in text and '../assets/domain1.js' in text
    assert 'https://www.anthropic.com/research/building-effective-agents' in text
    assert '01-0'+str(lesson-1)+'.html' in text
    if lesson < 6: assert f'01-0{lesson+1}.html' in text
assert '[data-d1-replay]' in (root/'assets/domain1.js').read_text(encoding='utf-8')
print('PASS: 38-lesson syllabus; 6 published Domain 1 lessons; modular Lessons 1-2, preserved source, interactions, and 44 pathway practice questions')
