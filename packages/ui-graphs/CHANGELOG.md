# Changelog

## [1.7.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/ui-graphs-v1.6.0...ui-graphs-v1.7.0) (2026-12-23)


### Features

* Add liquidity reserves UI ([#4009](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4009)) ([ce4d6a6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ce4d6a6c891802443411eb0dbb9db1f329c8dd27))
* validator backing history ([eb7adbb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/eb7adbb5067aa5e751819e54dbce8dd7f88d46b6))

## [1.6.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/ui-graphs-v1.5.0...ui-graphs-v1.6.0) (2026-10-28)

### Features

- **refactor:** Bump and refresh connect packages, handle ledger errors ([#3841](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3841)) ([2231631](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2231631c101bac7801b93d02c214e4d8e1bab767))
- **refactor:** Rremove w3ux dependencies ([#3832](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3832)) ([a868b21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a868b21083b94de8a2a2410b428c28177978c362))
- **ux:** Introduce pastel light & charcoal dark theming ([#3835](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3835)) ([b7ca991](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b7ca9915fc7a0803693985f210f5ea9cc1c30652))
- Validator incentive rewards support ([#3853](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3853)) ([dbba5f4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dbba5f4570d1b022be79066b9e29c3e8d350b020))

## [1.5.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/ui-graphs-v1.4.0...ui-graphs-v1.5.0) (2026-08-09)

### Features

- **fix:** Biome deprecation, lint CSS ([#3609](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3609)) ([2554736](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2554736f2fa465aa82e62b1e8c1c9321c40dbc96))
- **refactor:** init `app-staking` ([#3614](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3614)) ([b2bc71e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2bc71e96eae2a99f15e815654c3dba88da6a830))
- **ux:** Enhance pool share graph ([#3720](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3720)) ([f185a6f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f185a6f231c27e42b44085316a4b2386d0e34e81))


### Bug Fixes

- missing theme value ([a8c9c3f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a8c9c3f09d710abf2962325849879e206cece22f))

## [1.4.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/ui-graphs-v1.3.0...ui-graphs-v1.4.0) (2026-05-26)

### Features

- Pool shares chart ([#3498](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3498)) ([e70ace2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e70ace2ec9265571e11397bd2378237ff37a5df5))
- **refactor:** Add latest stylelint setup ([#3215](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3215)) ([a6a33b0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a6a33b0296ef9892b9e44a7fd95199ba07a35ad9))
- **refactor:** Bump deps, dedot as peer, refresh pnpm.lock ([#3261](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3261)) ([75d783e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/75d783ee6a9d0e971aa2b88154d31d8476a89f6e))
- **refactor:** Deprecate direct wallet connect support ([#3211](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3211)) ([071cd78](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/071cd78c41d19fd5a2a57123b45837400e9eccfc))
- **refactor:** Theme variable naming revision ([#3214](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3214)) ([7e673f8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7e673f8ae3313884347316ac1617b8b6b5ea6bda))
- **ui:** Add pool shares to PayoutBar graphs ([#3484](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3484)) ([1410f36](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1410f3605cee592b1bc779e5137cbe5f3c7f0f33))
- **ux:** Halving step graph adjustments ([#3254](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3254)) ([ece5018](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ece5018fa2c825e10b6255e767dbe2a62be7cd3e))
- **ux:** Overview revisions ([#3217](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3217)) ([6aa82ef](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6aa82ef8f0f329ce416f0deb8dbcba3490e68038))


### Performance Improvements

- **utils:** remove redundant null fallback in duration helper ([#3320](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3320)) ([f770db6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f770db6cfc41bd7bc7e4aa8ad61a79e30a702abd))

## [1.3.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/ui-graphs-v1.2.0...ui-graphs-v1.3.0) (2026-01-12)

### Features

- Lazy people api connection, query queuing implementation ([#3039](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3039)) ([d08f80e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d08f80ebf610153c7145965dd2ff40d3af245f87))
- **refactor:** linting with `@biomejs/biome` ([#2933](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2933)) ([b95da17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b95da17d4fa0d60cfdc3cd44a0de537cae461bf5))
- **refactor:** mv modal header to ui-core/modal ([#3098](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3098)) ([8f24eaa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f24eaa83abc369bf7d66293750a9d1addb37df8))

## [1.2.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/ui-graphs-v1.1.0...ui-graphs-v1.2.0) (2025-06-17)

### Features

- **refactor:** Migrate from yarn to pnpm ([#2628](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2628)) ([7efe25e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7efe25e7e98895ad89a69c3e55a2688e088f82a5))
- **refactor:** Optimise tsconfigs ([#2781](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2781)) ([00245a0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/00245a01717d82f7b0e33c384a7e9cf2fb5a728f))
- **refactor:** Upgrade to `tsup` builds of `[@w3ux](https://github.com/w3ux)` library ([#2821](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2821)) ([cb39a10](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/cb39a106f21d18fd2f8d7a1d09c71d205be24963))

## [1.1.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/ui-graphs-v1.0.0...ui-graphs-v1.1.0) (2025-02-24)

### Features

- **refactor:** Init `ui-graphs`, replace pie chart with pure CSS `Pie` component ([#2496](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2496)) ([98adc49](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/98adc49a7dfb423d422b77f200b32aacb45b198c))
