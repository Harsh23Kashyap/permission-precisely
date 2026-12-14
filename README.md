# Permission, Precisely

An assumption-explicit permission review desk related to Helen Nissenbaum and coauthors’ work on normative simulacra. The application compares a released deontic classifier’s intended convention with a minimal-permission model, exposes countermodels, and exports a local review receipt.

[Open the desk](https://harsh23kashyap.github.io/permission-precisely/)

## What was actually run

The exact released `deontic.py` at `pendulating/trawler` commit `0ef1c21b0ed1ed7a4fbfe04890ec72205532112e` was executed on all 24 declared force spellings plus three unknown/empty controls, crossed with five polarity inputs. All 135 cases and first outputs are retained. The protocol predates execution in the private study history: `e9495f5` protocol, `65f9994` frozen runner/source, `a80b439` first outputs and independent checker.

The source makes 120 definite decisions. The explicit alternative retains 43 and leaves 77 unresolved: 72 exercise the documented fallback for missing/empty/unrecognized polarity; five are permission synonyms applied to refraining. These are **differences between formal conventions**, not evidence of superior privacy judgments or a newly discovered source bug. Read [FINDINGS.md](FINDINGS.md) and [PROTOCOL.md](PROTOCOL.md) before interpreting the counts.

The code is newer than the selected April 2026 v1 paper. This does not reproduce that paper’s training, model results, human judgment or benchmarks. No model inference was performed.

## Use the application

Select a force and act polarity. Inspect the source convention beside all permission assignments compatible with the explicit model. Add up to eight additional constraints for the same disclosure/context; inspect contradictions without inventing a priority rule. Use **Next world** for static stepping, or the finite four-step explanation. Reduced-motion preference makes the explanation advance one step without a timer. Export the assumptions, worlds and limitations as JSON. Nothing is uploaded or sent.

The saved census loads separately; failure to load it does not disable the authored-example desk. The complete case ledger can be filtered on demand.

## Reproduce on a CPU

Python 3.12+ and Node 20+ suffice. No packages, credentials, network connection, model or GPU are needed for the study.

```sh
python check_results.py
node check_browser_math.cjs
python verify_release.py
python -m http.server 4655 --directory site
```

`verify_release.py` checks scientific/source seals, independently checks the complete census, stages a fresh execution in a temporary directory, compares its result bodies exactly, checks the browser’s numerical projection, and verifies all runtime files. `study.py` refuses to overwrite an existing first-results directory. To execute manually, copy `study.py`, `SOURCE_FREEZE.json`, and `sources/code/dagspaces/grpo_training/stages/deontic.py` into a new directory preserving paths, then run the copied `study.py`.

## Assumptions and limits

A world assigns permission separately to disclosure and refraining. Permission for the named act leaves its opposite unspecified. Obligation/recommendation and prohibition/discouragement collapse into the source’s two-sided binary gradient. Unresolved polarity permits either interpretation. This is an explicit small formal model; it is not the contextual-integrity framework in full, and does not model soft preference strengths, relevance, exceptions, priorities, institutions, law or human interpretation.

Synonyms are not independent normative situations. No population prevalence, confidence interval or real-world accuracy claim follows from this finite authored census. The browser’s source label is a checked projection of the released deterministic function; the browser does not execute a language model or the upstream training stack.

## Sources and attribution

- Franchi, Choksi, Triedman and Nissenbaum, [Reinforcing privacy reasoning in LLMs via normative simulacra from fiction, arXiv:2604.20904v1](https://arxiv.org/abs/2604.20904v1).
- [Pinned Trawler source](https://github.com/pendulating/trawler/tree/0ef1c21b0ed1ed7a4fbfe04890ec72205532112e). Only the unchanged MIT deontic module is redistributed here, with [its full copyright/license](sources/code/LICENSE). The parent reward stack was inspected, not run.

The source explicitly documents missing-polarity semantics, prior polarity fixes and retrieval limitations. Those findings belong to the authors. Their normative convention is preserved alongside the alternative interpretation. Paper PDFs, fiction text and private contact records are not redistributed.

Local native-browser checks and remaining manual accessibility/performance limitations are recorded in [QA.md](QA.md).
