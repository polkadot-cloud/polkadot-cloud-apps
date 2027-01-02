# Changelog

## [0.12.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/global-bus-v0.11.0...global-bus-v0.12.0) (2027-01-02)


### Features

* bump dedot to `1.4.1`, remove patches ([#4038](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4038)) ([c5d725e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5d725e6979776627a3ef95d1dc3897f0e01f48d))
* Validator metrics enhancements ([#3957](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3957)) ([6671fdd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6671fdd2f645a4a05ef3e9cb342ecd6e803b75f0))


### Bug Fixes

* recover from malformed saved RPC endpoints ([3f45382](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3f45382bd7333a34d1bc63a2448ade7d6f172952))

## [0.11.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/global-bus-v0.10.0...global-bus-v0.11.0) (2026-10-28)

### Features

- Add standalone `app-validators` package ([#3745](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3745)) ([deed964](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/deed964b872a849bd83375c87b8be80fdfe5434a))
- Add swap page to `app-swap` with swap tx submission ([#3883](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3883)) ([c9ef113](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9ef113c8d800ce65a6ac50db4cbd5ca7be025bc))
- Connect flow edge case fixes ([#3840](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3840)) ([4a137c9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4a137c96ae27d1a40de24c41ae952f2fef7524d4))
- **nominate:** validator flag ([ca7064e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ca7064e427437230ce81d113e34c807e93a177c1))
- prepare swap interface and shared transaction hooks ([#3887](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3887)) ([62ad126](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62ad126fd87f50d423375fb96f4731760ca647a1))
- **refactor:** Bump and refresh connect packages, handle ledger errors ([#3841](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3841)) ([2231631](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2231631c101bac7801b93d02c214e4d8e1bab767))
- **refactor:** Init `data-gate` with nomination status use case ([#3810](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3810)) ([d9af5f0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d9af5f028a881d4ba51bea811b4e551c8df5bd13))
- **refactor:** Rremove w3ux dependencies ([#3832](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3832)) ([a868b21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a868b21083b94de8a2a2410b428c28177978c362))
- Remove RPC health check ([#3750](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3750)) ([128e3da](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/128e3dacd2738f659ab8e600bb0da216136398e5))

## [0.10.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/global-bus-v0.9.0...global-bus-v0.10.0) (2026-08-09)

### Features

- Add stablecoin service layer ([#3697](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3697)) ([e931ab6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e931ab691680692b2331cd90a083235cbf5d86a6))
- Add validator self stake reward in `NetworkStats` ([#3716](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3716)) ([62750d7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62750d7b70ea72c52b64a3a0ed93ad60471898a5))
- bootstrap stablecoins app ([#3638](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3638)) ([abeaa5b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/abeaa5b553e9a88c557af60d3ad8c37d8a9373cb))
- **fix:** derive effective unbond duration from chain state for unbonding displays ([#3624](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3624)) ([089a9c5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/089a9c56d4c32656af788b488e5a26026b83234a))
- **fix:** Fix pool nomination refresh on update ([#3561](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3561)) ([2452c21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2452c21dae618de28a7e324084645777352ee884))
- Prepare shared stablecoin support ([#3696](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3696)) ([5f8605f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5f8605f2e90cdaed82a5d03a1dae03fabba66c9d))
- **refactor:** Add `network` to transaction UIDs ([#3690](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3690)) ([4b1f8e5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4b1f8e54b5f2a54d3bee10ecea2b14b5b6dba2f8))
- **refactor:** init `app-staking` ([#3614](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3614)) ([b2bc71e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2bc71e96eae2a99f15e815654c3dba88da6a830))
- Remove deprecated validator commission UI ([#3640](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3640)) ([2586616](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2586616543521052215bdab495ea601319cad135))
- Validator Retainment UI - Phase 1 ([#3732](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3732)) ([dd6d864](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd6d86471113e0faaac021cc4ddc6e799f2fc23c))


### Performance Improvements

- **validators:** cache validator ranks instead of re-sorting per call ([#3565](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3565)) ([0cb3428](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0cb34282cb07ca44e95086e1b8a7b7bc5a3dab2b))
