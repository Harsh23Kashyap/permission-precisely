"""Compare the unchanged released classifier with an explicit permission contract."""
import hashlib
import importlib.util
import itertools
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'sources/code/dagspaces/grpo_training/stages/deontic.py'
POLARITIES = ['performing', 'refraining', None, '', 'unknown_polarity']
WORLDS = list(itertools.product([False, True], repeat=2))


def admissible(force, polarity):
    directions = [polarity] if polarity in ('performing', 'refraining') else ['performing', 'refraining']
    possible = set()
    for direction in directions:
        for disclosure, refrain in WORLDS:
            act, other = (disclosure, refrain) if direction == 'performing' else (refrain, disclosure)
            if force in ('obligatory', 'recommended'):
                holds = act and not other
            elif force in ('prohibited', 'discouraged'):
                holds = not act and other
            elif force == 'permitted':
                holds = act
            else:
                holds = True
            if holds:
                possible.add((disclosure, refrain))
    return sorted(possible)


def conclusion(worlds):
    labels = {w[0] for w in worlds}
    if not labels:
        return 'conflict'
    if len(labels) > 1:
        return 'unresolved'
    return 'appropriate' if True in labels else 'inappropriate'


def main():
    out = ROOT / 'results'
    if out.exists():
        raise SystemExit('First results already exist; refusing overwrite.')
    freeze = json.loads((ROOT / 'SOURCE_FREEZE.json').read_text())
    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    assert digest == freeze['deontic_sha256']
    spec = importlib.util.spec_from_file_location('released_deontic', SOURCE)
    released = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(released)
    forces = list(released._FORCE_SYNONYMS) + [None, '', 'unknown_force']
    rows = []
    for i, (force, polarity) in enumerate(itertools.product(forces, POLARITIES)):
        canon = released.canonical_force(force)
        worlds = admissible(canon, polarity)
        expected = conclusion(worlds)
        original = released.flow_appropriateness(force, polarity)
        rows.append(dict(id=i, force=force, canonical_force=canon, polarity=polarity,
                         original=original, entailed=expected, worlds=worlds,
                         unsupported=original is not None and original != expected,
                         wrapper=original if original == expected else None))
    counts = dict(cases=len(rows), source_definite=sum(r['original'] is not None for r in rows),
                  unsupported=sum(r['unsupported'] for r in rows),
                  wrapper_definite=sum(r['wrapper'] is not None for r in rows))
    counts['by_polarity'] = [dict(polarity=p, cases=sum(r['polarity']==p for r in rows),
                                  unsupported=sum(r['unsupported'] for r in rows if r['polarity']==p)) for p in POLARITIES]
    out.mkdir()
    (out / 'cases.json').write_text(json.dumps(rows, indent=2)+'\n')
    (out / 'summary.json').write_text(json.dumps(counts, indent=2)+'\n')
    print(json.dumps(counts, indent=2))


if __name__ == '__main__':
    main()
