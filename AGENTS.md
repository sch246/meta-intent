<!-- meta-intent:entry:start -->
## Intent-package entry

Maintain an executable installation and maintenance map as user understanding, upstream software and environments change. The first map can be incomplete; use user feedback and checked reality to improve it, rather than making accumulated implementation debt the permanent design.

- Start with [this package's STATE](state/STATE.md) and the user's request. STATE tells an unfamiliar Agent which effects to provide, why they matter, where to find resources, and how to install, adapt, verify and remove them under applicable conditions. Keep every supported capability reachable from that map.
- Before writing, distinguish the information's role. STATE owns intended effects and reusable operational guidance. LOG owns selected actual decisions, observations and their reasons; historical implementation gaps, debt inventories and task progress belong there or in a disposable work record. Keep conditions and adaptation steps needed to act in STATE, without turning it into a status table. LOCK retains an exact purpose-bound realization, not permanent requirements. Do not turn this distinction into a mandatory document transaction for each repair.
- Inspect the target and recover relevant existing decisions before inferring new requirements. Code, tests and past installations are evidence about implementations; they do not decide user intent. Optional cooperation does not establish a required dependency. Change STATE when feedback clarifies an effect or experience improves the executable route, not merely because current code differs.
- Maintain confirmed intent in STATE, not a parallel product-behavior test suite. Do not routinely add tests to obtain confidence in an inferred interpretation. Retain useful externally grounded contract and mechanical-invariant checks; remove superseded UI/behavior expectations and unused test scaffolding within the authorized scope. A test is evidence, not a veto over clarified intent, and retained tests need not run for unrelated changes.
- Act within the user's existing authority. Read selected sources when why, scope or attribution matters; do not replay every LOG. Choose checks that resolve a real uncertainty at reasonable cost, and distinguish observed results from unperformed checks.
- This entry routes attention; it does not replace STATE or the selected protocol. Follow the package's state record for protocol/binding changes. See [meta-intent's map](state/STATE.md) when maintaining this guidance or when the roles themselves are unclear.
<!-- meta-intent:entry:end -->

# Agent entry

This repository is the canonical meta-intent package.

- Start with `state/STATE.md` for current meaning and the executable maintenance route. Read `state/STATE.json` and its selected protocol when changing package semantics, serialization or realization bindings. Retrieve source logs for relevant attribution or unresolved decisions, not as a routine full-history prerequisite.
- `logs/` preserves sources and investigated tensions; `state/` is current semantic authority; `locks/` contains concrete protocol realizations.
- Protocol 0.2 is adopted. Validator success is evidence, not authority to adopt a future revision.
- Classify before changing semantic artifacts. Implementation-only repair does not require a new LOG, STATE revision or LOCK; each artifact added must have its own continuing semantic, authority or realization purpose.
- Do not reseal or mutate an accepted protocol bundle. Prepare state or protocol changes in a separate candidate bundle and use its reseal command before adoption.
- Protocol adoption, publication changes, licensing, destructive migration, and external Git actions require explicit user authority.
