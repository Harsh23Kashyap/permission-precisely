"""Verify sealed science, fresh CPU reproduction and the exact runtime set."""
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT=Path(__file__).resolve().parent
for manifest in ['SCIENTIFIC_SEAL.json','WEBSITE_RELEASE.json']:
    frozen=json.loads((ROOT/manifest).read_text())
    for name,digest in frozen.items():
        assert hashlib.sha256((ROOT/name).read_bytes()).hexdigest()==digest,(manifest,name)
subprocess.run(['python3',str(ROOT/'check_results.py')],check=True)
subprocess.run(['node',str(ROOT/'check_browser_math.cjs')],check=True)
site=json.loads((ROOT/'site/study.json').read_text())
assert site['cases']==json.loads((ROOT/'results/cases.json').read_text())
assert site['summary']==json.loads((ROOT/'results/summary.json').read_text())
with tempfile.TemporaryDirectory(prefix='permission-reproduction-') as d:
    dest=Path(d)
    for name in ['study.py','SOURCE_FREEZE.json','sources/code/dagspaces/grpo_training/stages/deontic.py']:
        target=dest/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/name,target)
    subprocess.run(['python3',str(dest/'study.py')],check=True,capture_output=True)
    for name in ['cases.json','summary.json']:
        assert (dest/'results'/name).read_bytes()==(ROOT/'results'/name).read_bytes(),name
runtime={str(p.relative_to(ROOT)) for p in (ROOT/'site').rglob('*') if p.is_file()}
assert runtime==set(json.loads((ROOT/'WEBSITE_RELEASE.json').read_text()))
print('PASS: sealed study, independent full census, fresh exact reproduction, application projection and runtime manifest.')
