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
first=(root/'lessons/01-01.html').read_text(encoding='utf-8')
assert first.count('class="question"')==6
for key in ('volume','minutes','resolution','rate','download-proposal','grade-quiz'):
    assert f'id="{key}"' in first
# Lesson 1 architect mastery extension: preserve foundation + verify enhancements.
import re
mastery=(root/'lessons/01-01.html').read_text(encoding='utf-8')
assert mastery.count('class="question"')==6, 'Original six questions preserved'
assert mastery.count('class="m1-q"')==8, 'Expected eight advanced architect questions'
assert mastery.count('data-m1-ask=')==6, 'Six interview discovery branches required'
assert mastery.count('data-m1-decision data-correct=')==4, 'Four pattern decision challenges required'
assert mastery.count('data-m1-field=')==6, 'Six architecture memo fields required'
assert mastery.count('data-m1-rubric')==6, 'Six independent self-review rubric items required'
for name in ('lesson1-mastery.js','lesson1-mastery.css'):
    assert (root/'assets'/name).exists(), f'Missing mastery asset: {name}'
    assert '../assets/'+name in mastery, f'Missing page reference: {name}'
for id in ('m1-mastery','m1-discovery-workshop','m1-choice-lab','m1-architecture',
           'm1-pilot','m1-failure','m1-memo','m1-advanced-quiz','m1-export',
           'm1-grade','m1-score'):
    assert f'id="{id}"' in mastery, f'Mastery section/control missing: {id}'
ids=re.findall(' id="([^"]+)"',mastery)
assert len(ids)>=45, 'HTML id extraction unexpectedly empty or incomplete'
assert len(ids)==len(set(ids)), 'Duplicate HTML ids in Lesson 1'
assert 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests' in mastery
assert len(mastery)>80000, 'Architect mastery content appears truncated'

for lesson in range(2,7):
    text=(root/f'lessons/01-0{lesson}.html').read_text(encoding='utf-8')
    assert len(text)>=12000, f'Lesson {lesson} is suspiciously short'
    assert text.count('class="d1-question"')==5, f'Lesson {lesson} missing practice questions'
    assert text.count('data-d1-note=')==4, f'Lesson {lesson} missing lab prompts'
    assert text.count('<section class="card" id="topic-')==5, f'Lesson {lesson} missing detailed sections'
    assert 'data-d1-quiz' in text and 'data-d1-grade' in text
    assert 'data-d1-complete' in text and '../assets/domain1.js' in text
    assert 'https://www.anthropic.com/research/building-effective-agents' in text
    assert '01-0'+str(lesson-1)+'.html' in text
    if lesson < 6: assert f'01-0{lesson+1}.html' in text
assert '[data-d1-replay]' in (root/'assets/domain1.js').read_text(encoding='utf-8')
print('PASS: 38-lesson syllabus; 6 published Domain 1 lessons; links, interactions, and 39 practice questions')
