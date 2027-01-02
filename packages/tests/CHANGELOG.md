# Changelog

## [1.3.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/tests-v1.2.0...tests-v1.3.0) (2027-01-02)


### Features

* `app-swap` People chain support in Send & Bridge  ([#3905](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3905)) ([f7c3a04](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f7c3a047764deb310b5ef5c65e7d1480ae65b6de))
* Add liquidity reserves UI ([#4009](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4009)) ([ce4d6a6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ce4d6a6c891802443411eb0dbb9db1f329c8dd27))
* Add Liquidity section to `app-swap` ([#3976](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3976)) ([f8dd578](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f8dd57841cc686ef756d81408e3841e34da3ca86))
* Add missing contact info filter ([#3960](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3960)) ([89c77d0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/89c77d07b8fdc0a2b111672aa837a87f67157325))
* Add missing contact info validator warning ([#3961](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3961)) ([9403929](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9403929e2c3a3d4eaa726d17168ff663b9ec6231))
* bump dedot to `1.4.1`, remove patches ([#4038](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4038)) ([c5d725e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5d725e6979776627a3ef95d1dc3897f0e01f48d))
* enable two-way DOT bridging between Polkadot People and Hydration ([#3917](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3917)) ([d4f4714](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d4f47143163447f9e735ebc3b3f2939d39c7dc6a))
* Enhance validator list filters ([#3958](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3958)) ([4ea8166](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4ea81662e904aac3676cc1ca293589dd8e8e6e87))
* **refactor:** Refresh og images & meta generation ([#4008](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4008)) ([63ad246](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/63ad246d2d5be3b376f5c127995ec38840b281d0))
* Revise nomination generate options ([#4039](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4039)) ([c08c7a0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c08c7a09614bc7c889ffe3d30cec299356ebcea9))
* **ux:** Explore Polkadot Cloud modal  ([#3902](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3902)) ([b8a65dc](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b8a65dc3da24c1e3754c88b737e6217a6d92e433))
* validator backing history ([eb7adbb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/eb7adbb5067aa5e751819e54dbce8dd7f88d46b6))
* Validator contact details in `ValidatorMetrics` ([#3959](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3959)) ([40974fb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/40974fb52b32ff332675192d218689c3668d92c3))
* Validator metrics enhancements ([#3957](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3957)) ([6671fdd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6671fdd2f645a4a05ef3e9cb342ecd6e803b75f0))


### Bug Fixes

* recover from malformed saved RPC endpoints ([3f45382](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3f45382bd7333a34d1bc63a2448ade7d6f172952))

## [1.2.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/tests-v1.1.0...tests-v1.2.0) (2026-10-28)

### Features

- Add detailed validator list items on Kusama ([#3815](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3815)) ([1c01a96](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1c01a968635eafdb5cfd73651636a70ffa48d4e3))
- Add hetzner validator warning ([#3806](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3806)) ([ec31d61](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ec31d617c77c2508f2bf79e222f8dabcf64c4aa8))
- add shared account balances modal ([#3885](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3885)) ([c49bde8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c49bde8535f55f45ca2e000cc30e3beef2a12ad9))
- Add swap page to `app-swap` with swap tx submission ([#3883](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3883)) ([c9ef113](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9ef113c8d800ce65a6ac50db4cbd5ca7be025bc))
- Add validator warnings and optimize nomination UI ([#3794](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3794)) ([582e733](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/582e733902b086f4e7a90d913e0dd0db5965b7d4))
- Bootstrap additional `data-gate` queries, era stakers data point ([#3811](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3811)) ([dd5bbf9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd5bbf913350f5f806b038ae421cc00cc73c14be))
- Connect flow edge case fixes ([#3840](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3840)) ([4a137c9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4a137c96ae27d1a40de24c41ae952f2fef7524d4))
- Implement low backing warnings ([#3871](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3871)) ([c9011f5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9011f59c3b8f44cfb2ad4a5d13e9d04212cfcfa))
- implement overviews in focused queries ([#3818](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3818)) ([ad540ca](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ad540ca58d23cec44abba07e81acd2e1cf8c4c71))
- prepare swap interface and shared transaction hooks ([#3887](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3887)) ([62ad126](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62ad126fd87f50d423375fb96f4731760ca647a1))
- **refactor:** Apply retainment schema updates ([#3792](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3792)) ([3105699](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/310569991497544d62f6e1ee27493b35b1ec0634))
- **refactor:** Init `data-gate` with nomination status use case ([#3810](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3810)) ([d9af5f0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d9af5f028a881d4ba51bea811b4e551c8df5bd13))
- **refactor:** Move `ValidatorEntries` to `data-gate` ([#3816](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3816)) ([6c17103](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6c17103f724049017ade855b39577cf9a31814d9))
- **refactor:** Rremove w3ux dependencies ([#3832](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3832)) ([a868b21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a868b21083b94de8a2a2410b428c28177978c362))
- **refactor:** Speed up validator status and total stake syncing ([#3808](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3808)) ([6ffed46](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6ffed46b0e198c9c25dab37042ff076417c6eac4))
- Retainment UI uses rolling 3 month figures in lists ([#3787](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3787)) ([8d5891a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8d5891aea486ca6e65935c615587f9de2d4acebb))
- Support cloud rpc auth token ([#3817](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3817)) ([1590005](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/15900052faac815912e3a51fe3f79968b040bb16))
- support dotUSD in asset send ([#3884](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3884)) ([a6ac3f7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a6ac3f7e056a4d8ab4966bdabcd2f552313a1ae3))
- **ux:** Add validator warning badges to row items ([#3809](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3809)) ([6283ab7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6283ab7f1ab1bfa41c515ad415c3c3c9130ad91e))
- **ux:** Nominate UI enhancements and simplification ([#3837](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3837)) ([0ddffb7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0ddffb756c26c7128315a72f0db7b2dba2fcd613))
- Validating accounts category, revise hook setup ([#3788](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3788)) ([1d611b0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1d611b0e41691e670a7523489a9c5df4efe853bd))
- Validator incentive rewards support ([#3853](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3853)) ([dbba5f4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dbba5f4570d1b022be79066b9e29c3e8d350b020))
- Validator reward projection enhancements ([#3854](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3854)) ([fc2084d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fc2084dd739933a06f878674e174f88c77a75940))

## [1.1.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/tests-v1.0.0...tests-v1.1.0) (2026-08-09)

### Features

- **refactor:** init `app-staking` ([#3614](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3614)) ([b2bc71e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2bc71e96eae2a99f15e815654c3dba88da6a830))
- **refactor:** Rename stablecoins -&gt; swap app ([#3701](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3701)) ([8f2bf87](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f2bf87830d832a179d6cacff747d5b0892d51fb))
- Support DOT transfers in `SendForm` ([#3700](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3700)) ([27a71ea](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/27a71ea0ccbccc8f1b1be95a7bf6e88395da84c4))
- **ux:** Revise balance inputs, add `BalanceInputMulti` ([#3695](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3695)) ([cb62237](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/cb62237a18b0c93246c5843bc728dfa98aa940de))
- Validator Retainment UI - Phase 1 ([#3732](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3732)) ([dd6d864](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd6d86471113e0faaac021cc4ddc6e799f2fc23c))


### Bug Fixes

- **balances:** read back stored fee reserve and guard malformed localStorage ([#3564](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3564)) ([2f0e839](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2f0e8397b685402cf0acdd027f36fca8b6f09ba1))
- **utils:** treat unbonding chunks maturing in the current era as unlocked ([#3672](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3672)) ([5032827](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/50328272c70ae3643db6ba0543f1de79fd0c096c))
