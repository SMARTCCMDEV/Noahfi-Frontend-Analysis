# Contributing

Day-to-day rules for this repository. The full text is [SMARTCCM-Engineering-Standards/CONTRIBUTING.md](https://github.com/SMARTCCMDEV/SMARTCCM-Engineering-Standards/blob/main/CONTRIBUTING.md).

## Branches

| Branch | What you do |
|---|---|
| `uat` | Push directly, or merge a short-lived branch. No pull request required. |
| `main` | Pull request from `uat` only. The people named in this repository's ruleset approve. **Squash and merge.** One commit. |

`main` is protected. You cannot push to it.

Short-lived branches: `feat/UPSLACK-142-password-reset`, `fix/UPSLACK-88-session-expiry`, `hotfix/UPSLACK-17-auth-bypass`. A hotfix still merges to `uat` first, then takes the same pull request to `main`.

## Commits

```
feat(auth): add password reset flow

Refs: UPSLACK-142
```

Types: `feat`, `fix`, `hotfix`, `chore`, `docs`, `infra`, `ci`, `security`, `test`, `refactor`, `build`. Lowercase summary, present tense, no trailing full stop.

Variable names are the same in every environment. No `_UAT` or `_PROD` suffix. Doppler picks the value.

## Pull requests

Use the template. It is the Definition of Done from [Operational readiness](https://github.com/SMARTCCMDEV/SMARTCCM-Engineering-Standards/blob/main/Operational_readiness.md). Do not delete the checklist. Reviewers use the [code review section](https://github.com/SMARTCCMDEV/SMARTCCM-Engineering-Standards/blob/main/CONTRIBUTING.md#5-code-review) of the standards.

The pull request title becomes the squash commit subject, so it must already be a conventional commit message.

## Creating another repository

Follow [Creating a new repository](https://github.com/SMARTCCMDEV/SMARTCCM-Engineering-Standards/blob/main/CONTRIBUTING.md#6-creating-a-new-repository). Use this template. Set `SERVICE_KIND`. Do not copy a pipeline out of SMARTCCM-Platform; the workflows in this repo only call it.
