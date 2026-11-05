#!/usr/bin/env python3
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
outline=json.loads((root/'content/course-outline.json').read_text())
items=[e for d in outline['domains'] for e in d['lessons']]
assert len(outline['domains'])==7 and len(items)==38
assert sum(d['weight'] for d in outline['domains'])==100
assert sum(e['status']=='published' for e in items)==1
for item in items:
    if item['status']=='published': assert (root/item['url']).exists()
lesson=(root/'lessons/01-01.html').read_text()
assert lesson.count('class="question"')==6
for id in ('volume','minutes','resolution','rate','download-proposal','grade-quiz'):
    assert f'id="{id}"' in lesson
print('PASS: 38 lesson map and Lesson 1 controls')
