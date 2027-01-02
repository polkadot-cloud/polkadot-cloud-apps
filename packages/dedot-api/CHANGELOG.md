# Changelog

## Unreleased

- Add `stablecoins.xcm.prepare` for DOT, USDC and USDT using the Dedot ParaSpell SDK and existing service clients for Asset Hub and Hydration.

## [0.12.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/dedot-api-v0.11.0...dedot-api-v0.12.0) (2027-01-02)


### Features

* `app-swap` People chain support in Send & Bridge  ([#3905](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3905)) ([f7c3a04](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f7c3a047764deb310b5ef5c65e7d1480ae65b6de))
* Add Liquidity section to `app-swap` ([#3976](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3976)) ([f8dd578](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f8dd57841cc686ef756d81408e3841e34da3ca86))
* bump dedot to `1.4.1`, remove patches ([#4038](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4038)) ([c5d725e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5d725e6979776627a3ef95d1dc3897f0e01f48d))
* enable two-way DOT bridging between Polkadot People and Hydration ([#3917](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3917)) ([d4f4714](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d4f47143163447f9e735ebc3b3f2939d39c7dc6a))
* Validator metrics enhancements ([#3957](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3957)) ([6671fdd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6671fdd2f645a4a05ef3e9cb342ecd6e803b75f0))

## [0.11.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/dedot-api-v0.10.0...dedot-api-v0.11.0) (2026-10-28)

### Features

- Add standalone `app-validators` package ([#3745](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3745)) ([deed964](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/deed964b872a849bd83375c87b8be80fdfe5434a))
- Add swap page to `app-swap` with swap tx submission ([#3883](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3883)) ([c9ef113](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9ef113c8d800ce65a6ac50db4cbd5ca7be025bc))
- Bootstrap additional `data-gate` queries, era stakers data point ([#3811](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3811)) ([dd5bbf9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd5bbf913350f5f806b038ae421cc00cc73c14be))
- Connect flow edge case fixes ([#3840](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3840)) ([4a137c9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4a137c96ae27d1a40de24c41ae952f2fef7524d4))
- init `app-nominate` ([#3763](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3763)) ([897545b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/897545b5a09ab3a5975a15817c02853267b0e7c8))
- **nominate:** validator flag ([ca7064e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ca7064e427437230ce81d113e34c807e93a177c1))
- prepare swap interface and shared transaction hooks ([#3887](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3887)) ([62ad126](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62ad126fd87f50d423375fb96f4731760ca647a1))
- **refactor:** Bump and refresh connect packages, handle ledger errors ([#3841](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3841)) ([2231631](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2231631c101bac7801b93d02c214e4d8e1bab767))
- **refactor:** Move `ValidatorEntries` to `data-gate` ([#3816](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3816)) ([6c17103](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6c17103f724049017ade855b39577cf9a31814d9))
- **refactor:** Rremove w3ux dependencies ([#3832](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3832)) ([a868b21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a868b21083b94de8a2a2410b428c28177978c362))


### Bug Fixes

- patch dedot versioned transaction signing ([80ec4b3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/80ec4b3b7913b3ee5e68b36f23c0345e4adef7bc))

## [0.10.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/dedot-api-v0.9.0...dedot-api-v0.10.0) (2026-08-09)

### Features

- Add stablecoin service layer ([#3697](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3697)) ([e931ab6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e931ab691680692b2331cd90a083235cbf5d86a6))
- Add validator self stake reward in `NetworkStats` ([#3716](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3716)) ([62750d7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62750d7b70ea72c52b64a3a0ed93ad60471898a5))
- bootstrap stablecoins app ([#3638](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3638)) ([abeaa5b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/abeaa5b553e9a88c557af60d3ad8c37d8a9373cb))
- **fix:** derive effective unbond duration from chain state for unbonding displays ([#3624](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3624)) ([089a9c5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/089a9c56d4c32656af788b488e5a26026b83234a))
- **fix:** Fix pool nomination refresh on update ([#3561](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3561)) ([2452c21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2452c21dae618de28a7e324084645777352ee884))
- **refactor:** init `app-staking` ([#3614](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3614)) ([b2bc71e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2bc71e96eae2a99f15e815654c3dba88da6a830))
- **refactor:** Sunset Westend support ([#3733](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3733)) ([830362c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/830362cacf610858d27a8d8f3e3dd3161345a37b))
- Remove deprecated validator commission UI ([#3640](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3640)) ([2586616](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2586616543521052215bdab495ea601319cad135))
- Support DOT transfers in `SendForm` ([#3700](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3700)) ([27a71ea](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/27a71ea0ccbccc8f1b1be95a7bf6e88395da84c4))
- Validator Retainment UI - Phase 1 ([#3732](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3732)) ([dd6d864](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd6d86471113e0faaac021cc4ddc6e799f2fc23c))
