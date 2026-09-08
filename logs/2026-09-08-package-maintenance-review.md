# Maintenance guidance tested against local intent packages

Date: 2026-09-08

## Request and scope

After comparing DeepSeek Harness documentation with meta-intent, the user requested:

> 我想要你帮忙优化一下meta-intent，，可以先找找它的设计目标和实际痛点，实际上/root下已经有大量meta-intent驱动的包

This authorizes investigation and optimization, not protocol adoption, publication or deployment. The review used current local worktrees, including pre-existing uncommitted changes. Findings describe that inspected state, not a released version. Existing design decisions about installation maps, artifact proportionality and bootstrap roles remain the basis of the repair.

## Observed population and useful counterexamples

A bounded local survey found the canonical package and 19 primary embedded packages, excluding duplicate worktrees, caches, frozen examples and realization inputs. The embedded packages were dsh-agent-games, dsh-file-drop, dsh-file-manager, dsh-file-viewer, dsh-manage-plugin-changes, dsh-preset-manager, dsh-remote-exec, dsh-reply-model-hint, dsh-resource-links, dsh-right-sidebar, dsh-shared-room, dsh-skill-manager, dsh-spawn-agent, dsh-status-bar-inspect, dsh-tool-model-catalog, dsh-trusted-network-web, dsh-warm-minimal, dsh-weather-tool and factor-runtime. This is investigation evidence, not a registry or a claim of exhaustive discovery across every local nesting convention.

Thirteen embedded packages selected protocol 0.2. Viewer and remote-exec explicitly selected no protocol; file-drop, file-manager, reply-model-hint and resource-links had Markdown maps without STATE.json. All 19 embedded managed Agent entries passed the existing synchronizer's read-only check. This establishes entry freshness, not agreement of all later-loaded instructions or installation correctness.

The lightweight maps supply real operational guidance: file-manager and resource-links link root operation tables, distinguish optional features from their shared provider, require explicit installation targets and separate inspection from mutation. Reply-model-hint distinguishes revision-bound visual evidence from retained visual intent. These cases oppose treating absent JSON, differing directory size or lack of a current LOCK as a defect by itself.

## Checked friction and its limits

**An active workflow can undo a corrected entry.** The installed dsh-manage-plugin-changes skill resolves to its independently maintained repository. Its root SKILL.md, under “Establish authority and scope,” still said: “an implementation mismatch needs evidence in logs” and conditionally instructed following a “log → state → lock flow.” Under “Prepare the change,” it coupled ownership-receipt and intent-realization updates. These words did not explicitly demand a fresh LOCK for every edit, but could reintroduce the transaction reading rejected by [artifact proportionality](2026-08-31-artifact-proportionality-correction.md). The managed AGENTS block was already current. A bounded search of the other packages' active entries/maps found no second explicit artifact-flow conflict; it did not inspect every possible workflow.

**A version restriction can be a valid tool guard without being permanent intent.** Warm-minimal's current map, “Current sources and ownership,” limits setup/removal to its supplied alpha.2 baseline; “Maintenance, validation and removal” separately explains adaptation to newer Harness capabilities. The map and scripts disclose that Host patch, preset and profile writes are not one atomic transaction. Its maintenance-map log records that setup can leave Host/preset writes when profile registration fails. No failed installation was reproduced in this review. This supports clearer operation/recovery guidance, not removing the guard or inventing a universal receipt format.

**Consumer checks have a narrower scope than shared-source ownership.** Right-sidebar's “Host prerequisites and shared ownership” states that the uninstall entry rejects package-declared sidebar consumers while shared Host consumers still require inspection. Its check-consumers.mjs inspects profile dependency metadata; uninstall.sh can reverse the complete owned patch. The map correctly states that whole-patch reversal cannot perform partial ownership transfer. This is an actual implementation limitation with an honest map, not evidence of an observed destructive uninstall or authority to alter every plugin's lifecycle scripts.

**Some repeated maintenance work is still not packaged as a command.** Preset-manager's historical-preset-projection-cache-mismatch log records user-visible ungrouped historical Sessions caused by missing projection rows; its current map discloses that no ready-made backfill command is retained. This is a package-specific follow-up candidate. It does not establish that meta-intent needs a global installer, registry or shared report schema.

## Selected repair

Add a current STATE-owned maintenance-review route for investigating actual operations, reconciling active instructions, handling version-guard scope and recovering partial operations. Link it directly from STATE and README, keeping implementation-specific findings here. Clarify validator applicability to explicitly selected protocols. Preserve the shared entry template, accepted protocol bundles and all existing acceptance obligations.

Correct the installed plugin-maintenance skill at its source: distinguish evidence from compulsory artifact production, retain truthful ownership receipts, and distinguish compatible reuse from clean synthesis on an incompatible target. This is a repair to the workflow under already established intent; it creates no new skill realization or package acceptance claim. Preserve its profile-consistency checks, risk-based isolation and activation boundaries.

Do not introduce a word budget, persistent inventory, knowledge graph, new protocol, universal installer or automatic bulk rewrite. The observed population and reading exercise do not demonstrate a need for them. Reconsider navigation machinery when concrete failed retrieval shows what existing links/search cannot supply; consider a package-specific recovery command when its repeated operation and safe inputs are established.

## Verification

Before the edit, an independent cold Agent reconstructed a supplied incompatible-Host/partial-install scenario from AGENTS, STATE and selected protocol sections. It recovered clean reconstruction, preservation of other consumers, selective artifacts and missing target/ownership facts. It did not produce a concrete per-contribution recovery plan or explicitly preserve the old installer's guard. This was a successful general reading route with limited operational detail, not a demonstrated unsafe action or an installation trial.

After the edit, a separate cold Agent received the same task scenario and normal entry, with this assessment log excluded. It followed STATE to the new maintenance-review guide, explicitly retained the old installer's guard, separated Host patch/preset/profile into absent/applied/drifted/unknown observations, considered retry idempotence, and proposed completion, retention, repair or authorized scoped reversal. Both Agents identified missing real target and ownership inputs. This is one bounded improvement in task reconstruction; the task did not supply an actual installation or demonstrate recurrence classification and later intervention consumption required by META-015.

An independent diff review identified two action-sufficiency/proportionality issues: the pre-existing wording could require entry refresh on every maintenance operation, and the new guide needed concrete external-package validation commands. The final wording restricts refresh to creation or missing/stale entries and supplies canonical-checkout commands with the target host root.

The protocol 0.2 validator passed for meta-intent, its managed entry remained current, 22 local inline Markdown targets/fragments resolved in the changed documents, and Git whitespace checks passed in both changed repositories. The installed skill's structure validator passed. Byte comparison against the pre-edit snapshot found all 37 files under canonical locks unchanged. No plugin runtime, installer, profile, service, deployment or publication was changed or tested; pre-existing worktree changes were preserved.
