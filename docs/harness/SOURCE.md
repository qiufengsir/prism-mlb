# Harness Studio export (adapted)

Source: `harness-loop-configs (3).json`  
Adapted for Panzerknacker / Dream of Youth on import.

Notes vs raw export:

- Fixed control flow to Orchestrator-led Master-Slave (export incorrectly hubbed on Frontend Worker).
- Scopes matched to `src/pages`, `src/store`, `src/i18n`, etc.
- Added phases: showcase | portfolio | platform.

Canonical live contracts: `/AGENTS.md` and `.cursor/rules/*`.
Do not re-import over those without merging.
