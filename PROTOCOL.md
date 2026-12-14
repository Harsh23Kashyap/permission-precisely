# Permission provenance — prospective semantic contract study

## Question and scope
Compare the released deterministic deontic classifier to an explicit, inspectable permission model. The source deliberately treats permitted norms as polarity-invariant. We ask which conclusions are logically entailed by a norm alone under the alternative minimal semantics below. This is a semantic sensitivity study, not a claim that its convention is universally right, the authors’ is wrong, or either is a complete contextual-integrity judgment.

## Frozen source
Use the exact deontic.py acquired at commit 0ef1c21b0ed1ed7a4fbfe04890ec72205532112e of pendulating/trawler. Execute the unchanged module via importlib, not a copied reimplementation. No model inference or training. Preserve MIT attribution.

## Worlds and normative constraints
Two actions: disclosure D and refraining R. A world is one of the four Boolean permission assignments (permit D, permit R). Obligatory/recommended performing require (true,false); prohibited/discouraged performing require (false,true). Refraining swaps those assignments. Permitted performing requires permit D=true and leaves permit R unconstrained; permitted refraining requires permit R=true and leaves permit D unconstrained. This intentionally collapses soft/hard force to the source’s binary gradient; it does not model preference strength. No contradiction resolution, legal interpretation, or empirical human norms.

A supplied polarity performing or refraining selects that interpretation. Missing, empty, or unrecognized polarity leaves both interpretations possible. Unknown force leaves all worlds possible. Determine a verdict only if all admissible worlds agree about permit D; otherwise report unresolved. Empty world sets report conflict. The independent checker will enumerate permission assignments using separate constraints, not call the implementation’s formula.

## Census and primary endpoints
Use every force spelling in the pinned module’s _FORCE_SYNONYMS plus None, empty string and unknown_force; cross with performing, refraining, None, empty string, and unknown_polarity. Preserve all cases and outputs. Primary descriptive counts: definite source decisions not entailed by the minimal model; definite decisions on valid performing/refraining versus unresolved-polarity groups; definite source decisions preserved by an explicit provenance wrapper. No sample significance test: this is a complete authored finite input contract, not a representative real corpus. Report denominators and every disagreement, including any loss of useful decisions.

## Extension and application
A wrapper retains the source verdict alongside a separate entailed/unresolved/conflict status, admissible worlds and reason. It never silently replaces a model output or author convention. A review desk will let a reader inspect force and polarity, compare source and assumption-explicit verdicts, add multiple constraints, inspect countermodels, and export a local receipt. User-authored examples must be labelled. Structural/logical consistency does not certify appropriate real-world sharing.

## Execution and failure policy
Commit this protocol before running cases. Save first results once; independent checker must verify full Cartesian coverage, unchanged source hash and all world sets. Failure stops publication until explained; preserve first failure. No tuning or post-result expansion under the same protocol. New real-corpus/model experiments require a separate amendment and feasible hardware review.
