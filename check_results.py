"""Independent finite-world oracle; does not import the study implementation."""
import hashlib
import itertools
import json
from pathlib import Path

p = Path(__file__).resolve().parent
rows = json.loads((p/'results/cases.json').read_text())
freeze = json.loads((p/'SOURCE_FREEZE.json').read_text())
assert hashlib.sha256((p/'sources/code/dagspaces/grpo_training/stages/deontic.py').read_bytes()).hexdigest() == freeze['deontic_sha256']
forces = ['obligatory','obligated','obligation','required','must','recommended','encouraged','advised','should','permitted','permissible','allowed','optional','may','discouraged','disfavoured','disfavored','should_not','prohibited','forbidden','prohibition','banned','impermissible','must_not',None,'','unknown_force']
polarities = ['performing','refraining',None,'','unknown_polarity']
assert [(r['force'],r['polarity']) for r in rows] == list(itertools.product(forces,polarities))
constraints = {'obligatory':{(1,0)},'recommended':{(1,0)},'prohibited':{(0,1)},'discouraged':{(0,1)},'permitted':{(1,0),(1,1)}}
for row in rows:
    allowed = constraints.get(row['canonical_force'],{(0,0),(0,1),(1,0),(1,1)})
    reversed_worlds = {(b,a) for a,b in allowed}
    if row['polarity']=='refraining': allowed = reversed_worlds
    elif row['polarity']!='performing': allowed = allowed | reversed_worlds
    observed = {tuple(map(int,w)) for w in row['worlds']}
    assert observed==allowed, row['id']
    discl = {a for a,b in allowed}
    label = 'unresolved' if len(discl)>1 else ('appropriate' if 1 in discl else 'inappropriate')
    assert row['entailed']==label
    assert row['unsupported']==(row['original'] is not None and row['original']!=label)
    assert row['wrapper']==(row['original'] if row['original']==label else None)
print('PASS: all 135 cases, complete frozen Cartesian domain, independent world oracle, source hash, provenance wrapper.')
