## What changed

<!-- One or two sentences. -->

## Why

<!-- Which requirement or bug? Link the Upslack ticket.
     Ticket: none — <reason>  is acceptable for docs, chore, and test only. -->

## Type of change

- [ ] Feature (`feat`)
- [ ] Bug fix (`fix`)
- [ ] Hotfix (`hotfix`) — still `uat` → `main`, fast-tracked
- [ ] Infrastructure (`infra`)
- [ ] CI/CD (`ci`)
- [ ] Documentation (`docs`)
- [ ] Security (`security`)
- [ ] Chore (`chore`)

## How this was validated

<!-- Environment, command, and result. Say what you checked on UAT. -->

## Definition of Done

From Operational_readiness.md in SMARTCCM-Engineering-Standards. Leave a box unchecked if it is not true.

- [ ] The change works on the UAT environment
- [ ] Validation is described above
- [ ] Automated checks on this pull request are green
- [ ] No secret, credential, token, or connection string is in the diff
- [ ] Docs are updated when behaviour, architecture, or operations changed
- [ ] Migrations in this pull request were reviewed for reversibility
- [ ] Health, readiness, logging, and alerting still hold if this change touches them
- [ ] Upslack ticket is referenced, or an explicit reason is given above
- [ ] I have read my own diff
- [ ] This will be squash-merged, one commit on `main`

## Notes for reviewer

<!-- Risks, follow-ups, or anything easy to miss. Delete if unused. -->
