# Security

Reporting rules for this repository. Backups, recovery targets, Doppler, branch protection, the control matrix, and data protection are in [SMARTCCM-Engineering-Standards/SECURITY.md](https://github.com/SMARTCCMDEV/SMARTCCM-Engineering-Standards/blob/main/SECURITY.md). How to roll back or restore is in [Runbook.md](https://github.com/SMARTCCMDEV/SMARTCCM-Engineering-Standards/blob/main/Runbook.md).

## Reporting a vulnerability

Do not open a GitHub issue. Issues are disabled.

| Channel | When |
|---|---|
| security@smartccm.com | Vulnerabilities, leaked credentials, personal-data incidents |
| Slack `#security` | Internal and urgent |

Include the repository, impact, and how to reproduce. Remove secrets and personal data from logs. You will get an acknowledgement within two business days.

## Secrets

Nothing secret is committed. Doppler is the source of truth. The only GitHub Actions secret is `DOPPLER_TOKEN` on the `uat` and `production` environments. A leaked secret is rotated within 15 minutes. Deleting the file does not remove it from history.

## Production gate

`main` is protected by a ruleset. Developers cannot push to it. The merge is a squash from `uat`, with the reviewers that ruleset names, and with the checks from SMARTCCM-Platform green. High and critical image findings block a backend release. Cloudflare terminates TLS and runs the WAF.
