# Sonenta i18n CI example

A minimal example showing how to catch **internationalization regressions on every pull request** with [Sonenta](https://sonenta.dev). On each PR, a GitHub Action runs `sonenta ci`, diffs the branch, and posts one sticky comment with the i18n impact plus a check.

It is **advisory by default** (it never blocks your PR) and needs **no backend and no API key** for the core checks: everything runs from the git diff.

## What it checks

From the pull request diff, `sonenta ci` reports:

- **New hardcoded UI strings** in changed files, so user-facing copy becomes a managed translation key instead of a literal (it skips `t()`, bound attributes, and URLs to keep false positives low).
- **Translation keys added or removed** across your `locales/` files.
- **Placeholder and plural parity**, flagging a key whose `{{variables}}` differ between languages (a classic silent break).

Each finding comes with an agent hand-off: a ready prompt to fix it (for example, "Run sonenta-i18n to translate the new keys").

## What lands on the PR

```md
## Sonenta i18n impact: 🔴 FAIL

| Signal | Result |
| --- | --- |
| New hardcoded UI strings | 4 |
| Translation keys added | 1 |
| Translation keys removed | 1 |
| Placeholder/plural mismatches | 1 |

### Placeholder/plural mismatch
- `common:welcome`: en: {user} . es: {user} . fr: { }

### Next steps
- Extract the 4 hardcoded strings into managed keys. The sonenta-i18n skill does this automatically.
- Translate the 1 new key. Run sonenta-i18n to fill missing languages, then sonenta push.
```

## Add it to your repo

Copy [`.github/workflows/i18n-ci.yml`](.github/workflows/i18n-ci.yml) into your project. That is the whole setup. It runs the published CLI (`npx -y @sonenta/cli ci`) and posts the comment and check with the built-in `GITHUB_TOKEN`.

To **enforce** instead of advise, set `SONENTA_CI_STRICT=1` in the workflow so a failing check fails the PR.

## Two tiers, one discipline

- **In the editor:** the `sonenta-i18n` skill and guard hook (`sonenta skills add sonenta-i18n`) catch hardcoded strings the moment a developer writes them.
- **On the pull request:** this CI check sees the whole diff across everyone's commits, so nothing untranslated merges unnoticed.

## Learn more

- CLI: `npx -y @sonenta/cli --help` (see the `ci`, `skills`, and `push` commands)
- Sonenta: https://sonenta.dev

MIT licensed. This repository is an example you can copy from freely.
