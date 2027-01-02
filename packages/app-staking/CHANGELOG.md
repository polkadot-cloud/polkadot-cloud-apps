# Changelog

## Unreleased

- Upgrade to Connect Ledger 2.0.0, using Ledger's Device Management Kit for hardware wallet support.

## [2.6.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-staking-v2.5.0...app-staking-v2.6.0) (2027-01-02)


### Features

* Add missing contact info filter ([#3960](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3960)) ([89c77d0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/89c77d07b8fdc0a2b111672aa837a87f67157325))
* Add missing contact info validator warning ([#3961](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3961)) ([9403929](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9403929e2c3a3d4eaa726d17168ff663b9ec6231))
* bump dedot to `1.4.1`, remove patches ([#4038](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4038)) ([c5d725e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5d725e6979776627a3ef95d1dc3897f0e01f48d))
* Enhance validator list filters ([#3958](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3958)) ([4ea8166](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4ea81662e904aac3676cc1ca293589dd8e8e6e87))
* **refactor:** Refresh og images & meta generation ([#4008](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4008)) ([63ad246](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/63ad246d2d5be3b376f5c127995ec38840b281d0))
* Revise nomination generate options ([#4039](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4039)) ([c08c7a0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c08c7a09614bc7c889ffe3d30cec299356ebcea9))
* **ux:** Explore Polkadot Cloud modal  ([#3902](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3902)) ([b8a65dc](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b8a65dc3da24c1e3754c88b737e6217a6d92e433))
* validator backing history ([eb7adbb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/eb7adbb5067aa5e751819e54dbce8dd7f88d46b6))
* Validator contact details in `ValidatorMetrics` ([#3959](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3959)) ([40974fb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/40974fb52b32ff332675192d218689c3668d92c3))
* Validator metrics enhancements ([#3957](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3957)) ([6671fdd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6671fdd2f645a4a05ef3e9cb342ecd6e803b75f0))

## [2.5.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-staking-v2.4.0...app-staking-v2.5.0) (2026-10-28)

### Features

- `ValidatorMetrics` display cloud provider and country code ([#3812](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3812)) ([7cdab56](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7cdab5651b5a41f4a3f8cbee9c6396c1659e0045))
- Add `CLOUD` validator fetch method, cloud validator ([#3793](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3793)) ([af6ee05](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/af6ee056f2d616247879ef2511d8ea62c26d17ba))
- Add detailed validator list items on Kusama ([#3815](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3815)) ([1c01a96](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1c01a968635eafdb5cfd73651636a70ffa48d4e3))
- Add hetzner validator warning ([#3806](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3806)) ([ec31d61](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ec31d617c77c2508f2bf79e222f8dabcf64c4aa8))
- Add nominator retainment warning ([#3775](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3775)) ([66bb362](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/66bb362e5fc40a3c495671e11ecebe4a78eeaa27))
- add shared account balances modal ([#3885](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3885)) ([c49bde8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c49bde8535f55f45ca2e000cc30e3beef2a12ad9))
- Add standalone `app-validators` package ([#3745](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3745)) ([deed964](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/deed964b872a849bd83375c87b8be80fdfe5434a))
- Add validator warnings and optimize nomination UI ([#3794](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3794)) ([582e733](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/582e733902b086f4e7a90d913e0dd0db5965b7d4))
- Bootstrap additional `data-gate` queries, era stakers data point ([#3811](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3811)) ([dd5bbf9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd5bbf913350f5f806b038ae421cc00cc73c14be))
- Connect flow edge case fixes ([#3840](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3840)) ([4a137c9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4a137c96ae27d1a40de24c41ae952f2fef7524d4))
- Implement low backing warnings ([#3871](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3871)) ([c9011f5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9011f59c3b8f44cfb2ad4a5d13e9d04212cfcfa))
- implement overviews in focused queries ([#3818](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3818)) ([ad540ca](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ad540ca58d23cec44abba07e81acd2e1cf8c4c71))
- init `app-nominate` ([#3763](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3763)) ([897545b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/897545b5a09ab3a5975a15817c02853267b0e7c8))
- **nominate:** validator flag ([ca7064e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ca7064e427437230ce81d113e34c807e93a177c1))
- **refactor:** Apply retainment schema updates ([#3792](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3792)) ([3105699](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/310569991497544d62f6e1ee27493b35b1ec0634))
- **refactor:** Bump and refresh connect packages, handle ledger errors ([#3841](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3841)) ([2231631](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2231631c101bac7801b93d02c214e4d8e1bab767))
- **refactor:** Init `data-gate` with nomination status use case ([#3810](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3810)) ([d9af5f0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d9af5f028a881d4ba51bea811b4e551c8df5bd13))
- **refactor:** Move `ValidatorEntries` to `data-gate` ([#3816](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3816)) ([6c17103](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6c17103f724049017ade855b39577cf9a31814d9))
- **refactor:** Remove legacy extensions ([#3765](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3765)) ([f87da39](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f87da3998a957ae06fb030ac711cefb674b22500))
- **refactor:** Rremove w3ux dependencies ([#3832](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3832)) ([a868b21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a868b21083b94de8a2a2410b428c28177978c362))
- **refactor:** Speed up validator status and total stake syncing ([#3808](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3808)) ([6ffed46](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6ffed46b0e198c9c25dab37042ff076417c6eac4))
- **refactor:** Unify warning ui ([#3778](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3778)) ([8c233e7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8c233e77bcae19c4819c6d502f8926c29160712e))
- **refactor:** Validator performance indicator revision ([#3764](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3764)) ([426c43d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/426c43df6f2cf93dba2122121cab356fca7427d8))
- Retainment UI uses rolling 3 month figures in lists ([#3787](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3787)) ([8d5891a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8d5891aea486ca6e65935c615587f9de2d4acebb))
- Support cloud rpc auth token ([#3817](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3817)) ([1590005](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/15900052faac815912e3a51fe3f79968b040bb16))
- **ux:** Add Canvas card design, use with `ManageNominations` ([#3757](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3757)) ([8e7afdd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8e7afdd3feacabb9d70f5e2cf90c761a9da9f17d))
- **ux:** Add nomination retainment warnings ([#3760](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3760)) ([31c978e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/31c978e865d8db367cd1b409640db007c1816a4f))
- **ux:** Add validator warning badges to row items ([#3809](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3809)) ([6283ab7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6283ab7f1ab1bfa41c515ad415c3c3c9130ad91e))
- **ux:** Basic validator UI in Overview ([#3777](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3777)) ([5e6f838](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5e6f838e8a6f7554f76ea221cd35e254f3742f19))
- **ux:** Confirm re-generate optimal selection ([#3762](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3762)) ([593ff3c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/593ff3ce60295b6989582c6881646c8bb753bb8a))
- **ux:** display validator warnings in nominations list ([#3814](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3814)) ([1ceddbc](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1ceddbcbb5477d6d88a7f290bdaa77aa9d525543))
- **ux:** input guards, loading states, footer price & confirmation toasts ([#3613](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3613)) ([7db254b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7db254b736b817932ccf58c26651240086e074e6))
- **ux:** Introduce pastel light & charcoal dark theming ([#3835](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3835)) ([b7ca991](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b7ca9915fc7a0803693985f210f5ea9cc1c30652))
- **ux:** Manage nomination submission to head, with summary popover ([#3758](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3758)) ([db5b1c0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/db5b1c01fdb4ad867363d6dfb381769b4714e93f))
- **ux:** Manage Nominations menu simplification ([#3759](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3759)) ([e973d6b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e973d6b29061727e72420e12093345d458b21cf3))
- **ux:** Nominate UI enhancements and simplification ([#3837](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3837)) ([0ddffb7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0ddffb756c26c7128315a72f0db7b2dba2fcd613))
- **ux:** Refine validator health labels and retainment history ([#3790](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3790)) ([572b2b4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/572b2b4212522330d295b5d0f7b383fc62a9bd38))
- **ux:** Retainment history modal ([#3786](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3786)) ([e878847](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e878847975e2301ad39476a2f61c2951bc8ac57c))
- **ux:** Revise validator bar design w. top header ([#3791](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3791)) ([0ee1b2a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0ee1b2ae87735722f96640aebfa444af44ba616c))
- **ux:** Strip UI for warnings, add waiting only warning ([#3761](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3761)) ([7c19c78](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7c19c78bda656fa3ceba3a5cf839593f57eee3c4))
- Validating accounts category, revise hook setup ([#3788](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3788)) ([1d611b0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1d611b0e41691e670a7523489a9c5df4efe853bd))
- Validator incentive rewards support ([#3853](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3853)) ([dbba5f4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dbba5f4570d1b022be79066b9e29c3e8d350b020))
- Validator reward projection enhancements ([#3854](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3854)) ([fc2084d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fc2084dd739933a06f878674e174f88c77a75940))

## [2.4.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-staking-v2.3.0...app-staking-v2.4.0) (2026-08-09)

### Features

- add `app-stablecoins` skeleton [2] ([#3687](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3687)) ([5b7868b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5b7868b64a4fa7c2d03166d259848349cc82976c))
- Add simple analytics vite plugin to apps, rm `SAEnabled` flag ([#3715](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3715)) ([86e44d4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/86e44d47d34ed245a0121daf7bcf619e7acf1ccd))
- Add stablecoin service layer ([#3697](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3697)) ([e931ab6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e931ab691680692b2331cd90a083235cbf5d86a6))
- Add validator self stake reward in `NetworkStats` ([#3716](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3716)) ([62750d7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62750d7b70ea72c52b64a3a0ed93ad60471898a5))
- bootstrap stablecoins app ([#3638](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3638)) ([abeaa5b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/abeaa5b553e9a88c557af60d3ad8c37d8a9373cb))
- Choose another known pool in simple mode ([#3730](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3730)) ([e03e282](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e03e2827921ea2a4ffb7df9867a08a10ad3a7388))
- **fix:** Count unique nominators ([#3693](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3693)) ([734a3a5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/734a3a59838da1ca61a76ff85b1b09c97ff74678))
- **fix:** derive effective unbond duration from chain state for unbonding displays ([#3624](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3624)) ([089a9c5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/089a9c56d4c32656af788b488e5a26026b83234a))
- **fix:** Fix pool preloader on zero values, fix biome formatting ([#3644](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3644)) ([2b479e9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2b479e9bcbf528ece94d0792c95e5a79cfc1448d))
- **fix:** pool shares: also wait for active-pools sync ([6d30546](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6d305460f8b358cc60c3ea0161c7064ff14ccab8))
- **fix:** Show dash instead of $0.00 when token price is unknown ([#3611](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3611)) ([b9ea6f7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b9ea6f7585b21d245c368dca97e6c61bfaa0c225))
- **locales:** add Russian (ru) language support ([#3594](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3594)) ([299b4ca](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/299b4cab28f24ca9636e85fb4bc167b065587d54))
- **refactor:** `Headers` takes nodes with keys ([#3685](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3685)) ([6c4f6b6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6c4f6b6f27063c58c018135b8b1ccbf7bce43d6e))
- **refactor:** Abstract advanced menu, add `enableAdvancedMenu` prop ([#3686](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3686)) ([f8d429a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f8d429ae57762e4a81eff2735fbebb0ee5f6c142))
- **refactor:** Abstract key library and context components ([#3617](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3617)) ([6fee099](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6fee099114c1bdcd5a7887d7e14b5f8125bf7d3c))
- **refactor:** Abstract side menu UI ([#3668](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3668)) ([35aae55](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/35aae5540b0df5ca5195a8edab4dcf8442f60ced))
- **refactor:** Amend consts config, abstract rpc endpoints ([#3648](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3648)) ([bc812fb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/bc812fbfa655b72e026d7913a83cda6bf9af17cb))
- **refactor:** init `app-staking` ([#3614](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3614)) ([b2bc71e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2bc71e96eae2a99f15e815654c3dba88da6a830))
- **refactor:** Init `tx-submit` package ([#3652](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3652)) ([52f42dd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/52f42dd598ef7241c981e2ec4289c6db38f4cc05))
- **refactor:** Init `ui-modals`, mv `Accounts` modal ([#3616](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3616)) ([ed170be](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ed170be36e996fcabe57f0cdc410db5abf79e186))
- **refactor:** Move `ActionItem` to `ui-core` ([#3615](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3615)) ([8907f84](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8907f846d9bc7be9cb4957852106d53222892e7c))
- **refactor:** Move `app-staking/library` components to `ui-app` package ([#3654](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3654)) ([d2afe49](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d2afe49d6867fc5bbf9e000469c56526a9c69fc6))
- **refactor:** Move `usePageFromHash` hook ([#3655](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3655)) ([1e6a6e6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1e6a6e6d8a688516c09a5cb5ae49fd7984636d92))
- **refactor:** Move `useTheme` to `hooks` ([#3619](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3619)) ([8a4f72a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8a4f72aef00df6af7b4535617c6a61bfd4652e77))
- **refactor:** Move key modals to `ui-modals` ([#3618](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3618)) ([341b053](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/341b053a87659d7683adc201d5ee9fc28c24aa91))
- **refactor:** Move shared app components to `ui-app` ([#3649](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3649)) ([8f75624](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f756246bc8dbabbe6cc7670ee054dd6798488fc))
- **refactor:** Move ThemeValues to `hooks` ([#3620](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3620)) ([e070e76](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e070e76b141d80e1b4524b87d5eca7a98a1214cb))
- **refactor:** Move Tx library components to `ui-app` ([#3622](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3622)) ([c63a3b3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c63a3b334712902979e778b85f9c870edeeffe2d))
- **refactor:** Remove outer `SubmitButton` ([#3621](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3621)) ([a494046](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a4940467d70546f187317d252031bd2067a8ce82))
- **refactor:** Share `lazyNamed` through `ui-overlay` ([#3684](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3684)) ([6a331cb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6a331cb067c2035e54d5ff047dbca0164f65b915))
- **refactor:** Shared favicons via `vite-shared` package ([#3646](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3646)) ([b9d470b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b9d470bad181aabca9e36a32bcbe2a6615eaf722))
- **refactor:** Sunset Westend support ([#3733](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3733)) ([830362c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/830362cacf610858d27a8d8f3e3dd3161345a37b))
- **refactor:** Support production pool candidates ([#3639](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3639)) ([c5f5e17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5f5e177619a346e1cba86f959a57c76c61c1225))
- Remove deprecated validator commission UI ([#3640](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3640)) ([2586616](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2586616543521052215bdab495ea601319cad135))
- Use direct nomination status query ([#3718](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3718)) ([c6ab077](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c6ab0771238896c1d40bd7e30bcdc45da66101e4))
- Use sanitize nominee candidates query ([#3641](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3641)) ([db7d720](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/db7d72028edd85b0caab73f7fae241b54361b04d))
- **ux:** Enhance pool share graph ([#3720](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3720)) ([f185a6f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f185a6f231c27e42b44085316a4b2386d0e34e81))
- **ux:** Improve bond status badge UI ([#3645](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3645)) ([11aaff9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/11aaff9efa26735ee3a69eafb9ad9d0cc99fecf1))
- **ux:** Revise balance inputs, add `BalanceInputMulti` ([#3695](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3695)) ([cb62237](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/cb62237a18b0c93246c5843bc728dfa98aa940de))
- **ux:** Show reward trend demo when no active pool ([#3643](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3643)) ([0d235bc](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0d235bc7c5c33fbcdc6994d5ea7cce8a19234bc6))
- Validator Retainment UI - Phase 1 ([#3732](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3732)) ([dd6d864](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd6d86471113e0faaac021cc4ddc6e799f2fc23c))


### Performance Improvements

- **era-stakers:** avoid redundant exposure cache writes ([#3570](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3570)) ([902e13d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/902e13df4635777933d03cc535e2e9695ab46052))

## [2.3.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-v2.2.0...app-v2.3.0) (2026-05-26)

### Features

- Add Account Sync QR ([#3360](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3360)) ([580ad3d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/580ad3d6a1f894d49a38f5bda18f251694dce604))
- Add Paseo testnet support ([#3237](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3237)) ([6f8254b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6f8254b514fba0cd582c33bb33615640b4407170))
- Allow groups of Ledger addresses, multi-device support ([#3268](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3268)) ([8ef6ff3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8ef6ff3935a6aafe42069c4192de7d9bffd94cd2))
- **dual-staking:** Re-enable dual staking (nominator + pool member) ([#3265](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3265)) ([3b42de5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3b42de5714aa6d684ac77e1a8fdada7147da3578))
- Enhanced rewards list pagination ([#3497](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3497)) ([31a3c32](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/31a3c32d04921d75143a65ebad302586ba939ed1))
- Fetch validator identities from Staking API identity cache ([#3210](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3210)) ([77c9f87](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/77c9f87f050caac5ccc4c35e1ea31a4bfd4355c3))
- **fix:** Fix reward trend API ([#3250](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3250)) ([2540c35](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2540c35fb74851e6c70bd4cf6714e0be84fec70d))
- improved pool & validator sharing functionality ([#3290](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3290)) ([16ce3e9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/16ce3e9d0efc2a0c690f5d321673967917d6fe69))
- lazy-load modals and canvas components ([#3431](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3431)) ([8bc4a3d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8bc4a3d8a407330ba9b555b91feb6092ac257800))
- Ledger Flex & Stax device support ([#3248](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3248)) ([75918a9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/75918a938a4711b95bc442a1271899257d624c07))
- **locale:** Add German (Deutsch) language support ([#3262](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3262)) ([8b751b8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8b751b8df0a10413f352fcadd50d4308a9bbcbc8))
- **nominations:** Add Favorite Validators button to Manage Nominations ([#3264](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3264)) ([0d458be](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0d458bed3d0cc7640b5f81738141c016dd202f0c))
- Pool shares chart ([#3498](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3498)) ([e70ace2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e70ace2ec9265571e11397bd2378237ff37a5df5))
- **refactor:** Abstract proxy account support ([#3449](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3449)) ([abef2fb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/abef2fbc238ed41682e29bd96bfa30fdade56bdc))
- **refactor:** Add `era` arg to `getNomineesStatus` ([#3316](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3316)) ([d627ff9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d627ff9eb8f0c4dc3cec63af98a8995e8ac99538))
- **refactor:** Add latest stylelint setup ([#3215](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3215)) ([a6a33b0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a6a33b0296ef9892b9e44a7fd95199ba07a35ad9))
- **refactor:** Async pool role identity fetch ([#3199](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3199)) ([a892941](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a892941c665943846a55dad0c405beeb445d4554))
- **refactor:** Bump deps, dedot as peer, refresh pnpm.lock ([#3261](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3261)) ([75d783e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/75d783ee6a9d0e971aa2b88154d31d8476a89f6e))
- **refactor:** Deprecate direct wallet connect support ([#3211](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3211)) ([071cd78](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/071cd78c41d19fd5a2a57123b45837400e9eccfc))
- **refactor:** Ensure pool title with missing metadata ([#3213](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3213)) ([79eb6bc](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/79eb6bc0cb2512ca94d3cb4be17d41368e1e0c25))
- **refactor:** Lazy load advanced mode pages ([#3483](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3483)) ([e18755b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e18755b6380cde3c19f0f64396c826014331edf0))
- **refactor:** Modularise page sections into reusable components ([#3246](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3246)) ([01a9628](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/01a9628aa42a6f033d1dce97c0a89bd3ea58f422))
- **refactor:** Optimise vite react plugin ([#3375](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3375)) ([d98c3c1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d98c3c1e3f15712167ae91500725928aee167a6a))
- **refactor:** Platform URLs to consts ([#3196](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3196)) ([29e3a17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/29e3a179ca3a7d86006598d9f57251b8fa7b49b8))
- **refactor:** Pool commission management UX redesign ([#3435](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3435)) ([50ce159](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/50ce159117ce8c04ea0be96fb4875409ce997829))
- **refactor:** Proxy hardware accounts hook, refactor connect package conventions ([#3407](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3407)) ([b2ced36](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2ced3636a6dc89bf05e0305b860d628f3d74bbf))
- **refactor:** Separate active proxy context ([#3430](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3430)) ([42b9b03](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/42b9b03270e04fc275fb8de80b04a9ed2cb52ecc))
- **refactor:** Stop connecting to relay api on app bootstrap ([#3198](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3198)) ([3d6a52b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3d6a52b5108242d3dda788fd7f483f1e05daff8b))
- **refactor:** Theme variable naming revision ([#3214](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3214)) ([7e673f8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7e673f8ae3313884347316ac1617b8b6b5ea6bda))
- **refactor:** Unify pool warning queries ([#3232](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3232)) ([42c521d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/42c521d8591974fd29a456baf12a47044dd73dce))
- **refactor:** use `@polkadot-cloud/connect` ([#3433](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3433)) ([ac8df71](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ac8df71150af84ff5fb13b46dc8808b36f793cd0))
- **refactor:** use stable identifiers as React keys for list rendering ([#3432](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3432)) ([2d5032f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2d5032fde7f667d64401173d0a3544b774ed9e6b))
- Track provider change events between RPC and Light Client ([#3231](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3231)) ([ca4fbbf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ca4fbbfe56b5c9f2d481b4db7d47d2b4f02cf7e2))
- **ui:** Add pool shares to PayoutBar graphs ([#3484](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3484)) ([1410f36](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1410f3605cee592b1bc779e5137cbe5f3c7f0f33))
- Use latest connect kit ([#3409](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3409)) ([de1d38f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/de1d38fec73bb1801cc647454639e76603acb0d8))
- **ux:** Add pool commission change rate warning ([#3230](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3230)) ([554d676](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/554d676099e74d1010c9ecd46ef230317cdcd052))
- **ux:** Draw down secondary theme color ([#3236](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3236)) ([42fa381](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/42fa381ef56d9cd1d16efe1da851691a3b8ad09c))
- **ux:** Font overrides on per-language basis ([#3288](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3288)) ([0ceb786](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0ceb78605d524ebc6c0d667c238797ef21735123))
- **ux:** Header menu adjustments ([#3253](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3253)) ([4074928](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/407492824389de4718870e580a2a72ad3125c5ca))
- **ux:** Implement `NominateBuffer` for nominator recommendation ([#3197](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3197)) ([77b57d0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/77b57d0c9c17216f3ad3f37dc918f9ea55d52c18))
- **ux:** Lighten bg, amend card shadow ([#3325](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3325)) ([83bc305](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/83bc305ad2c12173a6db0ee9b989989d6020a108))
- **ux:** Manage nominations styling improvements ([#3233](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3233)) ([8c72d47](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8c72d47ae57c0ceea6257147131208c1c3933f03))
- **ux:** Overview revisions ([#3217](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3217)) ([6aa82ef](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6aa82ef8f0f329ce416f0deb8dbcba3490e68038))
- **ux:** Quick action revisions, always show staking CTAs ([#3194](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3194)) ([3cc473b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3cc473b218e0305ffd286fb540059e7fe0d4d24b))
- **ux:** Transaction submission UI redesign ([#3291](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3291)) ([36dbad7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/36dbad704ad2a23a6db428e392a94cabfcc9764f))
- **ux:** Visual progress tracker for unbonding chunks ([#3292](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3292)) ([732ff9d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/732ff9df35fc10e1c1888b9cbc88f4e3ddec547d))


### Bug Fixes

- correct Ledger hardware handling bugs ([#3249](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3249)) ([36e6d4b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/36e6d4b1a060a2cabac043c98780858f60d61e73))
- correct typos ([#3314](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3314)) ([ab48baa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ab48baa3e8051da02f509ff54267ca6ff03665a3))
- Direct users to Unstake when bonded below minimum nominator bond ([#3289](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3289)) ([c1a141c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c1a141c81bb4d67c6ce1c25319962401f31de71d))
- enable Ledger device confirmation and add debug logging for Nano X address issue ([#3216](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3216)) ([7553146](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7553146e5e7b634970ded42f9798c44a8dec1c2f))
- event listener leak in ThemesProvider ([#3326](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3326)) ([65021ae](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/65021aec631d63c664deaaf29a2d6e1c453b9cf9))
- fetch all pages of erasStakersPaged for nomination status ([#3338](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3338)) ([89d5ae8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/89d5ae860f783d2bb18c05744efd1b0fbfc4bc45))
- graph key ([f789d0b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f789d0bbbed355f1576e5dda4624aae4465678b0))
- **Invite:** strip duplicate https:// prefix and improve icon contrast ([#3434](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3434)) ([75577a3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/75577a3b7921e725b65caf6c36cdf395b5e8f077))
- localise hardcoded string and remove console.error in validator search ([#3313](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3313)) ([8061514](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8061514e7720011fa3d107cf04e0a16b450a1be7))
- minor spelling and grammar corrections across locale files ([#3376](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3376)) ([4726632](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/47266323645701bece0e6d754dd084d3ef5ea004))
- network filter ([1866f62](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1866f62e3e967ed1124a4596aa1fc67ad6e458fa))
- remove unused dep, hardcoded variable, alt text ([#3377](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3377)) ([4c03713](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4c03713be0a737e8781951ff33079521967445de))
- resolve proxy account source mismatch preventing delegate signing ([#3287](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3287)) ([02f0a4e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/02f0a4e5f4b3c61eefdf7365a97c3ffd44ee3bb2))
- Show correct stake amount per validator in nomination status ([#3273](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3273)) ([18cba17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/18cba1736f02b1f8fe8b95ba5551df4d5422bc51))
- stale closure in Tooltip mousemove handler ([#3327](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3327)) ([a6f6aeb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a6f6aeb865b4483c6add2eefcad6dd736c3f9825))


### Performance Improvements

- memoize FiltersContext value and stabilise handler refs ([#3358](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3358)) ([1cdf293](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1cdf293321148345aa0625d4d17197a0d4a753dc))
- stabilise handler refs and memoize context values in UI overlay providers ([#3359](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3359)) ([036cf9d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/036cf9d0ede0e21a7fd8b882d4e1a14e3f2ffe3d))
- stabilise wrappedPoolSearchFilter reference with useCallback ([#3357](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3357)) ([1af7b6e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1af7b6e0ccb3e6dd5cd2d68cd57f3a09e0ee27e9))
- stable callbacks and memoised lookups in useValidatorFilters ([#3393](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3393)) ([1651689](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/16516895befc60535e81db318c0f843106114cd3))
- **utils:** remove redundant null fallback in duration helper ([#3320](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3320)) ([f770db6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f770db6cfc41bd7bc7e4aa8ad61a79e30a702abd))

## [2.2.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-v2.1.2...app-v2.2.0) (2026-01-12)

### Features

- Add `AccountDropdown` component ([#3075](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3075)) ([0e350aa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0e350aa3fb3964c8afe26ec320e1ed7a5887912c))
- Add `onTabVisitEvent` for tab event tracking ([#3136](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3136)) ([77f8902](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/77f8902344ae96f211c27d05b50f8b3cdb9a8d32))
- Add Mimir connect option ([#2974](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2974)) ([708ba72](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/708ba727f248840069053d008ac72510f5dfe2b8))
- Display pool member claim permission in member list ([#3151](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3151)) ([c14cd91](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c14cd91c10ccb46e97d250c0fe4959a9e7a071bc))
- Fast nomination status syncing ([#2937](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2937)) ([a1ddb08](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a1ddb08e4151961a917aa7c93942726b342e8a73))
- **fix:** Misc UI fixes ([#3028](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3028)) ([31828b4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/31828b4a01dbd072afa495430b752f4f365cd3b9))
- floating menu switches categories ([e32ed67](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e32ed673c11f6f7d25d4e6f228c8771f228de38d))
- Force disable plugins per network, disable Staking API on Kusama, Westend ([#3026](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3026)) ([00ae973](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/00ae9737fa0d759ebafe0599590ed25fb7fe9c32))
- get/set local `activeSection` ([#2978](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2978)) ([0f9412d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0f9412de1a18f8e26a9845242c4bc789871d62a8))
- Init `event-tracking` package ([#2987](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2987)) ([98150d8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/98150d89f12406e00ee0c17d7136f74276edd8a5))
- Introduce validator APY to validator and nominator lists ([#3109](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3109)) ([7fbccc3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7fbccc30d4f2bfae5b84aeb609e16d1f82e50c96))
- Invites -&gt; notifications UI ([#3071](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3071)) ([a0ae3be](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a0ae3bef1e07db9ba6d93c29a596bc070d163336))
- Move pools list to advanced `pools` category ([#3124](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3124)) ([781c8c1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/781c8c176d9ddca51bbea73a230baf8ef3e26f02))
- nav section from url & hook ([1ed6860](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1ed6860ccbc0445fde9116817a58a9d5667bba51))
- **refactor:** `@apollo/client` v3 - v4 migration ([#3171](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3171)) ([5237c99](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5237c998a45845a1c216f6fd3eb1907422cc2f51))
- **refactor:** Introduce `useBondActions` hook, tidy up bond logic ([#3012](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3012)) ([024d54a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/024d54ada60a4a144882b13abc5d7f8dc4dcfcc8))
- **refactor:** Kusama asset hub migration ([#3025](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3025)) ([da04a75](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/da04a75b3c4745a9849fa09983657dbda7e4a82e))
- **refactor:** linting with `@biomejs/biome` ([#2933](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2933)) ([b95da17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b95da17d4fa0d60cfdc3cd44a0de537cae461bf5))
- **refactor:** Migrate `framer-motion` -&gt; `motion` ([#3062](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3062)) ([e6ebb39](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e6ebb397387c796df5644ad60d358a070b8790d9))
- **refactor:** mv modal header to ui-core/modal ([#3098](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3098)) ([8f24eaa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f24eaa83abc369bf7d66293750a9d1addb37df8))
- **refactor:** Remove `OtherAccounts` context, simplify account import logic ([#3170](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3170)) ([b2191f7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2191f734ec86b43016c503ac5827937c3a78b7f))
- **refactor:** Remove fast unstake support ([#3135](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3135)) ([1b17230](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1b17230a5cb691219aef94a04280f5b9a6d98463))
- remember last active page per category in advanced mode ([#3126](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3126)) ([e030907](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e03090714f431ab09f517c2daf609bfad0d352f7))
- Replace subscan pool member query with staking api ([#3149](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3149)) ([0a3d8f9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0a3d8f92555073982aef3d64860eae124b12aae7))
- Simple mode pool joining + pool joining amendments ([#3066](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3066)) ([86b36d3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/86b36d3d290082fa0abc4abf5ce9d941fc4dbabb))
- Support multi-source same account import ([#3043](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3043)) ([8cb1b16](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8cb1b1685f013957b335a6a4b5bdf088fce87ada))
- Support multiple Dedot providers for automatic RPC failover ([#3113](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3113)) ([7063c2a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7063c2a2f5e7106ec2bdf31e553c33f25b13d8a1))
- **ux:** Add `SimpleNominate` modal for one-click nominate ([#3189](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3189)) ([24f8780](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/24f8780d64bc2738c2bf08eb7c37f89aed1a2882))
- **ux:** Header and side menu revisions, new advanced mode menu design ([#2962](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2962)) ([41611be](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/41611be616300cbaa93bf6da1adf9e4a096fe97f))
- **ux:** Help tooltip, resources to docs ([#3087](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3087)) ([0a66b31](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0a66b31427fc50e9a8eed4f1d3414ed4b6eab4ec))
- **ux:** Pool member list supports any pool ([#3188](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3188)) ([06c2960](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/06c29609072ed83bb3241a8c0e5406bcbb9aeb41))
- **ux:** Use `closeModal`, disable body scroll ([#3072](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3072)) ([f97cde6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f97cde643e41f841cb3f61a6ef7af8c9f0d0e505))
- **ux:** Use account dropdown component ([#3086](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3086)) ([a11b9cd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a11b9cde0fbb19c2e181b34475f92c76b78d6d82))


### Bug Fixes

- `pageKey` on navigation event ([6bf9000](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6bf9000cbad721fc1fa895eeb19e1452f7921613))
- Remove double button ([#2971](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2971)) ([60d433c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/60d433c5e09c7f30ab2cc7eb5d89650d620c1478))
- Use balanceTxFees instead of transferableBalance for transaction validation ([#3110](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3110)) ([56029ad](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/56029ad9984e2e9b9018a456f22c220b28ac6feb))

## [2.0.0-beta.1](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-v2.0.0-beta.0...app-v2.0.0-beta.1) (2025-07-24)

### Features

- Auto-navigate between pools/nominate on account switch ([#2902](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2902)) ([d888fb9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d888fb9e7828b847ec76adebc38158a854114cbb))
- **fix:** Bond checks `isBonding`, disallow new nominator if bonding or nominating already ([#2878](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2878)) ([39bd910](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/39bd91098e46fe5fb0841d228610ec638b5bbf0b))
- **fix:** treat bonding only as nominating ([#2884](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2884)) ([38682e0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/38682e0165ca41d5c5cf26a24a13253cb8b6f6cf))
- **refactor:** Total Nominator Count optimisations ([#2897](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2897)) ([5a3ec27](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5a3ec2777b0e8470a8e410f3142518c0e7411fb2))
- Search for validators in Manage Nominations ([#2900](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2900)) ([7e925ea](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7e925ea4cfa9092f8765e27aff9e7d66f35bb85d))
- **ux:** Share nominee addresses via header menu ([#2903](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2903)) ([395ce5e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/395ce5ec8a9e7d7a626f82764b7401c5f28715d8))
- **ux:** Tiered, network-aware help resources with multi-language support ([#2748](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2748)) ([330142b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/330142bf9506be41857f311969ef45f017139f25))
- Validator search commission filter for Manage Nominations ([#2901](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2901)) ([de64b5d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/de64b5d1260d2704d1b0f4188b875e4f94dccf40))


### Bug Fixes

- align fast unstake UI eligibility with transaction validation ([#2894](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2894)) ([a2b0b56](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a2b0b56096f4d7c827f2488e4c3511152e1277c6))
- allow unbond/unstake for any user with bonded funds, not just active nominators ([#2874](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2874)) ([fbab4e0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fbab4e0b13d87ea64fee297c244399fd7527028e))
- allow withdrawals from destroying pools after unbonding period ([#2893](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2893)) ([2310182](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2310182714624e28d29452e0b012ce847e211941))

## [2.0.0-beta.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-v1.9.0...app-v2.0.0-beta.0) (2025-06-17)

### Features

- Add `rpc-config` package with scheduled updates ([#2706](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2706)) ([a27b300](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a27b30049d0db72ec23a057dd2686585fa1045f3))
- **ci:** Add `build:verify` and `lint:check` scripts, cache Vite build ([#2559](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2559)) ([b966b69](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b966b690f871c2cd5b6c6d93842e0d718014ecb1))
- Controller migration prompt ([#2780](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2780)) ([1d29aa7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1d29aa7a11f1f87aaf4290cdb7c52a3f3ea59ae2))
- Disable Westend in production - Prep for AssetHub Migration ([#2702](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2702)) ([349d1e0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/349d1e030fedc48df3c6df5396bcb12af098fd77))
- **fix:** Fix `@zondax/ledger-substrate` breaking changes ([#2704](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2704)) ([6732fdb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6732fdb4cbcba060acbeae2a2528491dff8e378c))
- **fix:** identity formatting, rm `@polkadot/util`, add `dedot` ([#2629](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2629)) ([2e7cac0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2e7cac0eeb3bbab33c7defa3349a8ea3931e0ae6))
- Implement RPC health check on network connect ([#2822](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2822)) ([6891521](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/689152198ab00deb7a7e1a11866a83c048636f76))
- Init `global-bus`, refactor assets, consts, network data. Network to global bus ([#2640](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2640)) ([00d7ca4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/00d7ca4d765777ca59ce055484c23fc138bdb935))
- Init Dedot API support, expand `global-bus`, `dedot-api` packages, remove Polkadot API ([#2656](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2656)) ([024eff3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/024eff3a8c006ed842af42b9d86f97f1e7481da2))
- Init simple mode, advanced mode toggle ([#2742](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2742)) ([2d5274b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2d5274b243b95407821de6587ebd6e71d34b2d39))
- **locales:** Add multi-currency support for staking rewards & balances ([#2563](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2563)) ([c25e64f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c25e64f0b35beb555641a1a6f018b63bb3cf32db))
- Migrate Westend api to asset hub ([#2749](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2749)) ([e48a1cd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e48a1cdb9ff5b6c62d06feeabccb3f82185b9f8c))
- Pool and Nominator Setups Revision, One-Click Setup ([#2729](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2729)) ([92750f0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/92750f08c99626fbcc19dbf58aad4c6656588ec0))
- Quick actions component for overview page ([#2728](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2728)) ([ce60b2f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ce60b2f8800d19287647d388bb47f3a98eecabc3))
- **refactor:** `[@w3ux](https://github.com/w3ux) bumps`, types updates ([#2619](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2619)) ([08a0027](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/08a0027f941cf2505311c381855e7994aef582ff))
- **refactor:** Abstract balance functions, add unit tests, `useAccountBalances` hook ([#2819](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2819)) ([78160d7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/78160d740ec2a6d53136a7ea05938b3b0b927639))
- **refactor:** Draw down modal wrappers ([#2816](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2816)) ([501928a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/501928a85ca155c0c1ababe8435c93ec064aa57e))
- **refactor:** Global bus external accounts, use `activeAddress` ([#2642](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2642)) ([f2e0842](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f2e084261201dfe67ac8ca613940f8e1b7fd1bd9))
- **refactor:** Migrate from yarn to pnpm ([#2628](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2628)) ([7efe25e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7efe25e7e98895ad89a69c3e55a2688e088f82a5))
- **refactor:** misc fixes and bumps ([#2792](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2792)) ([a312dd1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a312dd18510d745550d26c3afdad34fc805fa6e8))
- **refactor:** Move active proxy logic to `global-bus`, `dedot-api` ([#2786](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2786)) ([40a6bdb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/40a6bdbfb623d6ad4d17f4ca9457f9c39f0b35ed))
- **refactor:** Move syncing to `global-bus` and `dedot-api` ([#2741](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2741)) ([c8f4531](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c8f45316ffd68f55cd2930097ae145f85a535737))
- **refactor:** Notifications to global bus ([#2797](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2797)) ([6a833ca](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6a833cae656451c269d6f293dcfaf4238aa19f58))
- **refactor:** Optimise tsconfigs ([#2781](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2781)) ([00245a0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/00245a01717d82f7b0e33c384a7e9cf2fb5a728f))
- **refactor:** Pass `BigInt` directly into `BigNumber`s ([#2644](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2644)) ([0eaf59d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0eaf59d77237ef943c8a49c6babf6c1a1db4cb37))
- **refactor:** Separate eras stakers context, re-org methods ([#2830](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2830)) ([c3c9b44](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c3c9b44d94563a68a2e7b71b325cdd84bf5a8785))
- **refactor:** staking context tidy up ([#2752](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2752)) ([5cab8bb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5cab8bbe48ade057d6cbee1ca2ca7f9886c1cc67))
- **refactor:** Tx submission to global bus ([#2829](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2829)) ([c9a1f41](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9a1f410b31395e2b5061751744d6e4b0c986cd8))
- **refactor:** Unified hardware account providers ([#2639](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2639)) ([71a36de](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/71a36dea72b3e038c77adede02d89816161e1037))
- **refactor:** Upgrade to `tsup` builds of `[@w3ux](https://github.com/w3ux)` library ([#2821](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2821)) ([cb39a10](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/cb39a106f21d18fd2f8d7a1d09c71d205be24963))
- **refactor:** Upgrade to React 19 ([#2618](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2618)) ([28cea52](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/28cea52e963ab6203bab533761dc5b0da6ee7588))
- **refactor:** Use `createSafeContext`, `useSafeContext` hook, remove context defaults ([#2615](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2615)) ([a890a9d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a890a9d6aee49a11d89537edbd6efc2810570a05))
- **refactor:** Use `validatorStats` endpoint ([#2791](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2791)) ([7e1d8a6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7e1d8a6adbab3d273bb02c50fd7579f0e709bfc8))
- **refactor:** use latest connect kit w. observables ([#2630](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2630)) ([769bb50](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/769bb5087d2fad34223a7bafcd715c16e5503c4f))
- support unmigrated controller accounts in `dedot-api` ([#2779](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2779)) ([9c36a4e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9c36a4edbe0ecd28502812e6b8e90f6b2618e354))
- Use `dedot/merkleized-metadata`, misc tidy-ups ([#2721](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2721)) ([51d1cee](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/51d1cee9cd3e9020edd201a42ba83e5c33558d2e))
- use unified `ExtensionsProvider` ([221d934](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/221d9345b325ed3a314c9520e5077f09f6a8a4c9))
- **ux:** Add canvas max width support ([#2609](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2609)) ([077ba6b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/077ba6b790acbc2a4becdae5f9a6867b3a3c7877))
- **ux:** Canvas uses `SimpleBar` ([#2746](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2746)) ([85f3a9f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/85f3a9f3820f366b9a78c8e0a1b2d9a7244ccc27))
- **ux:** Expanded balance UI on `Overview` ([#2576](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2576)) ([e179dca](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e179dcadcc372724acc348b6f8a2fb0ad8c93732))
- **ux:** Force show labels in simple mode ([#2750](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2750)) ([0e15cee](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0e15ceeb3815dc5da75ca008fb4d777b6bb01f4a))
- **ux:** Improved nomination management selection UI ([#2603](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2603)) ([f75ff6f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f75ff6ff07409b8b90c73f9b7f0b0b10c1d592ea))
- **ux:** Manage Nominations Full Screen UI, Remove confirm dialogue ([#2613](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2613)) ([7afb86f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7afb86fc9ebeed9ddd580a01179ebb1ef6f90320))
- **ux:** nomination management UI improvements, confirm dialogues ([#2604](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2604)) ([ee1dfef](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ee1dfefb6d1337c1d1d5b913bfd505d0d10cdc04))
- **ux:** Nomination pool invites ([#2751](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2751)) ([7d8d098](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7d8d0989a607a07fc56bfaea93b1175475a3bb6a))
- **ux:** pool members replaces inflation rate to stakers ([#2747](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2747)) ([d9b0a40](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d9b0a40a1126fc93729109ac21721511f6b5df12))
- **ux:** Revised wallet & hardware account management flow ([#2595](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2595)) ([2f7faea](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2f7faea0080322e67f62f1f02ac70ead7865caf9))
- **ux:** Simplified header UI, new Account, Settings popovers ([#2573](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2573)) ([d384b83](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d384b83409e6941187da2fd910a96b803644fcdc))
- **ux:** Stop body scroll on canvas open ([#2745](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2745)) ([1f15235](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1f152351e814ffa3c1bbd943b0f34fe301f6bc0c))
- Various fixes for solo chain support ([#2778](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2778)) ([d27fc66](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d27fc66b09ab4d5bd6edd875ec4f1db9fd195ccc))


### Bug Fixes

- add url prefix ([1634dde](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1634dde8ca28049569e47988d53bb600bfa78525))
- correct balance calculations to properly handle unbonding funds ([#2787](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2787)) ([0ed626f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0ed626f07316bffcf97fc53c6f0aaab1a2e6ebfe))
- correct validator stake calculation on list and details views ([#2725](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2725)) ([be26b3a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/be26b3ac6780256e4cd2187ac755dba39a12c03a))
- Currency in modal order ([#2577](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2577)) ([2843f76](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2843f76cc425f764be657e8d63319ec1c2baae54))
- Fix spelling errors in comments and translations ([#2789](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2789)) ([3a745e4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3a745e4a8a1ba5a3efb6d590cc6a41c548f46ea6))
- improve error handling consistency across QR and Vault signers ([#2788](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2788)) ([68a9b5c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/68a9b5cf0de53a58537772f3059d1ee9af6d2db2))
- Minimum to earn rewards to be at least min nominator bond ([#2627](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2627)) ([ecdbc5f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ecdbc5f533557fc636e533c41e7a2270805d6f34))

## [1.9.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-v1.8.0...app-v1.9.0) (2025-02-24)

### Features

- Abstract identity components, use in canvases, easier pool metrics access ([#2479](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2479)) ([3dd021b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3dd021be779485875b0976cca70ec36bd293b370))
- Add pool commission label to `Pool` canvas ([#2478](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2478)) ([9bd440a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9bd440ad45a5a47f2eda2e522a3b0e510ac4410f))
- Backing terminology for nomination list items ([#2449](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2449)) ([adcbc97](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/adcbc9784e31588e92d81cce56ff3554bf9b7895))
- Copy button redesign ([#2528](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2528)) ([a4b88fb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a4b88fb8f73622af169cf0949f7025e7db79b07f))
- Easier access to validator metrics ([#2450](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2450)) ([12379a5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/12379a5f041d742b67a70672fa093379ee8cf397))
- Enhance graphs, add validator rewards, pool reward history graphs ([#2462](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2462)) ([ccda2cb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ccda2cbaeac8075e8a6650410538f9f0ae9885d5))
- Force plugins in production environment, promote tips to UI ([#2458](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2458)) ([fb1d3b3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fb1d3b39e136a6c16c7946900aa7447c3d126ceb))
- Global token price provider ([#2495](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2495)) ([1839d8f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1839d8fda077ff06e9849c9632b9b8b59a0d5afe))
- implement rewards calculator and merge payout history ([#2482](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2482)) ([d463aa4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d463aa4bb361e3cdfed435a12ad8713b9a9d04ec))
- Pool performance & join candidates from Staking API, fallbacks, UI enhancements ([#2457](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2457)) ([73f198c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/73f198c7956bfbd1cbb47780bcfac8e10d15d689))
- **refactor:** Enhance accent colors, unify primary & secondary colors ([#2500](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2500)) ([cd80af7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/cd80af7d2740d5920a2fb088216659a1615aa2ad))
- **refactor:** Flatten locale files, combine base & library into app ([#2543](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2543)) ([db77b58](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/db77b58f77871e5d53175bb1a750dc41d0dffa76))
- **refactor:** graph colors to CSS, remove JS based config ([#2502](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2502)) ([befad34](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/befad3486f128074877d1a53540d0c08fde75068))
- **refactor:** Init `ui-graphs`, replace pie chart with pure CSS `Pie` component ([#2496](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2496)) ([98adc49](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/98adc49a7dfb423d422b77f200b32aacb45b198c))
- **refactor:** List components to `ui-core` ([#2465](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2465)) ([01d5c77](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/01d5c7705a51e8cbcb96fd77ef5f710aaa75d470))
- **refactor:** Misc updates & renames ([#2461](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2461)) ([ea3d4c3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ea3d4c3e796e09bfff3da659f5816416129ff933))
- **refactor:** Refactor stat cards to `ui-` packages, remove legacy code ([#2499](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2499)) ([26ae9d5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/26ae9d5e8cb4fc9bd62c07c6a6bf3d8241afca42))
- **refactor:** Simplify bond buttons, unify "Unstake" term for nominators and pools ([#2467](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2467)) ([90bd894](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/90bd894af33ba276f29d50d054dbad5d550c72b0))
- **refactor:** Staking API arg `chain` -&gt; `network` ([#2515](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2515)) ([ccb2a63](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ccb2a63549ea3decdd1336848e46f95391cedf82))
- Rename dapp to Polkadot Cloud Staking ([#2550](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2550)) ([4e36712](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4e3671232bb0e7ffcbf73348c1a2af883277146f))
- Use medium button sizes for key CTAs ([#2517](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2517)) ([f0e11ec](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f0e11ec095fd5f0034450a44a32d452a7b051f61))
- **ux:** Amend side menu toggle to top of menu ([#2527](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2527)) ([7def405](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7def4057175f9504fa27dd5fb640b66f6b5c2b44))
- **ux:** Get theme values directly from CSS, discontinue network colors ([#2501](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2501)) ([b8630d1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b8630d1291b9e39a83a6cd98eb7da8f5ed128bf2))
- **ux:** Minify tips toggle ([#2518](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2518)) ([057c2cd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/057c2cdbf575d18f0388ff7c28a10f7965ad1dfd))
- **ux:** Plug role identities into `Pools` canvas, improve identity handling ([#2481](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2481)) ([dd576b5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd576b58eb10c2855ab51d67b283f7c783c2d101))
- **ux:** Shrink maximised side menu ([#2541](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2541)) ([2708b07](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2708b07a3c1889b20d042d7bceb61c57ec73580e))
- **ux:** Use Cloud icon for favicon & app icon ([#2503](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2503)) ([2324eec](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2324eec09f2cfcd6c986cda6d1364b2bdc173b13))
- Validator performance charts from Staking API ([#2466](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2466)) ([6215f47](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6215f4731505e95bf78ffe826f57918b99e7a6a5))
- Validator ranks from Staking API, stop historical era point scraping ([#2480](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2480)) ([abe0b1c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/abe0b1c097dc89b60fd2c540fe84f66f69a2b6c4))


### Bug Fixes

- batch call test ([#2447](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2447)) ([6f4f9ae](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6f4f9ae861bca36e4252cf76301ee6633b434acd))

## [1.8.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-v1.7.0...app-v1.8.0) (2025-01-16)

### Features

- Add 100% validator commission prompt. ([#2358](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2358)) ([01294ae](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/01294aed9a437a26fe5543f8abb48ae5a0023cec))
- Disable dual staking ([#2368](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2368)) ([e94d92d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e94d92d27fee4739a1f349a4c5ed897cae24fa1a))
- **fix:** Abstract `LeavePool`, use as depositor unbond ([#2370](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2370)) ([a97eaaf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a97eaaf1591a0306d6de760ee6f74875fb4d52de))
- **fix:** Ensure unclaimed payouts are ints ([#2336](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2336)) ([9b59277](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9b59277365ae06a88ad9f8ce8d70de113169717d))
- **fix:** Fix prettier organize imports, lint. ([#2340](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2340)) ([441caf7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/441caf7069b7d9a59116c05a88e82748e7b31388))
- **fix:** Remove left pool from state ([#2373](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2373)) ([4b823b9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4b823b9108b7502f0a40ed4c08da3197dd4f343c))
- **fix:** use compact prefix ([#2374](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2374)) ([f923419](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f923419f04637b8fcf8e1026ce394cbc3dc0b58c))
- Historical pool rewards to Staking API, replace Subscan ([#2376](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2376)) ([9233131](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9233131dfc4cb2781f719b80c825adc4fbc6c94c))
- init `ui-structure`, `consts`, `styles` packages, migrate Structure kit ([#2330](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2330)) ([6d15f49](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6d15f49460315940ec7a2502a2dca238f72c401f))
- Init monorepo, `app` and `ui-buttons` packages ([#2327](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2327)) ([09c8daa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/09c8daa701596e65143799497c1116242358560f))
- Init Staking API GraphQL Plugin, discontinue Binance Spot ([#2332](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2332)) ([297b1d4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/297b1d463a770fcd213d9e9083e85446ce6fa834))
- **light client:** Use wss boot nodes only ([#2345](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2345)) ([02e778d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/02e778d1731c405cb9ff955b49fc6a91645f3cdc))
- Nominator Rewards from Staking API, discontinue Subscan nominator rewards ([#2365](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2365)) ([5e36d3a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5e36d3ae97177b19fc4875a891958b70186b0781))
- normalise title w. polkadot ([e163a0f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e163a0fa411764e335e9e5a858f8ba1bc2140f62))
- **refactor:** `ui-structure` to `ui-core`, handle multiple exports ([#2411](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2411)) ([21d6d87](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/21d6d876826cdea76cc85ea1db1ad0df56afe3c8))
- **refactor:** Add assets package, move svgs to package ([#2361](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2361)) ([15c08b1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/15c08b1f224cad6578575eae67cc03fe0947d938))
- **refactor:** Initialise `ui-overlay` package, restructure components ([#2409](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2409)) ([70a81bf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/70a81bfafbe0dff74b4a6c5053b9842d86d43dea))
- **refactor:** Locales to package, fixes and structural improvements. ([#2338](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2338)) ([b9efa04](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b9efa04f90839b13d6276c2209229d6adfe330f4))
- **refactor:** Migrate to ESLint 9 ([#2342](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2342)) ([43db0c0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/43db0c0259de34f7ce989de4b7596011e8a22000))
- **refactor:** Modal close refactor, helmet async, rm react-scroll ([#2412](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2412)) ([7977231](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/797723187060e8e32e696c81cc8aa0c899507708))
- **refactor:** Move CardHeader to `core-ui` ([#2423](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2423)) ([8793f3a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8793f3a4f6c1aed50797df4b7d493ffa5a43b8fc))
- **refactor:** Pool rewards to controller, pool types to `types` package ([#2344](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2344)) ([437ffe4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/437ffe4cca9ac23fe412cec68f59ee095f1e195f))
- **refactor:** Remove semi ([#2356](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2356)) ([4c10b19](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4c10b192612f557128b3eb23af68a24a993f41e7))
- **refactor:** Rm `useSize` hook, `lodash` deps ([#2341](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2341)) ([a03169b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a03169bab77b74f1d2dc1b16aef7405babb30185))
- **refactor:** Simplify `ui-core` structure ([#2414](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2414))t ([b9f42d2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b9f42d2c3c776fbc833e4fea36aefba0cdbbb737))
- **refactor:** Use `@lottiefiles/dotlottie-react` ([#2413](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2413)) ([01fbcd8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/01fbcd815db5fa51b2facecbf2f8be302a4264b6))
- **refactor:** Use Staking API for validator era points ([#2417](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2417)) ([9e1b37f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9e1b37f1f032173700ce8cfacb18460143070db0))
- Refetch token price if online status is true ([#2337](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2337)) ([c87a8f2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c87a8f2d6cff43b72c817c170fa83ced6d2786b9))
- Revise footer ([#2408](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2408)) ([30e739e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/30e739ed1ca7bebcc2ca6c4b4ebee2e54b2d2e77))
- Support options refresh with Discord and Mail ([#2331](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2331)) ([0700594](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/07005940dc45a1921d530e18c5c49efd0f4c4d61))
- Tx subscriptions to `TxSubmission` ([#2372](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2372)) ([04308d4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/04308d45f9d8bec4ef29695767b2b982485c1ffc))
- Use `useCanFastUnstake` query ([#2377](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2377)) ([0d99cbb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0d99cbb7156c30a047b4db32187977c1bc7b42c4))
- use latest validator assets ([#2375](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2375)) ([b2a8af1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2a8af1ff57fa8412efe67d08e1233e6eeea50ac))
- Use pool points for unbonding / leaving pool ([#2369](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2369)) ([e1c3a08](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e1c3a085b458a34f4559a9f43e947fbe610ef600))


### Bug Fixes

- average dip ([374e07f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/374e07f27530b3b1de8e04615c89d3e91c6ce9c8))
- Manage pools formatting error ([#2363](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2363)) ([eedef20](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/eedef2048720e31f6bf51d5bc36239eeb071f6bf))
- Proxy support logic for Polkadot API ([#2359](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2359)) ([a6a37f1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a6a37f1ff061d82de42a54dcd504f6b80b62e739))
- theme Selectable buttons ([#2334](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2334)) ([20b33e5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/20b33e5ef485dde1b2d92f57ddf3044e7add9afe))

## [1.7.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.6.0...v1.7.0) (2024-11-08)

### Features

- **fix:** Render timeleft on `end` time update ([#2320](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2320)) ([fd7c52b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fd7c52b1d38d7ca29686f6a59db5a6f14205731e))
- Logo and font update ([#2269](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2269)) ([96b952f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/96b952fc95e0c6b687574c507506e06cde6ed0b1))
- **refactor:** Abstract `useTimeleft` ([#2321](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2321)) ([950081f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/950081fafc6b05bde7bbbbcd47d05d2810e6f301))
- **refactor:** Generalise `useSize` hook ([#2312](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2312)) ([51ec08a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/51ec08aa057d46a87099eb125e13b955e515abcb))
- **refactor:** Initialise PAPI, ws & smoldot support, fetch network consts, tests ([#2318](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2318)) ([a670f90](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a670f9018e7949685fdbb1101c750f5a4878f374))
- **refactor:** Update `withProviders` ([#2314](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2314)) ([d43bd60](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d43bd604f777952ca0fe77035f0b6bfe9f1a1d23))
- **refactor:** Update Release Please ([#2268](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2268)) ([9b52f6d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9b52f6d3ba919b30df71fb45a4afe2f161d0f787))
- **refactor:** Update to latest w3ux utils ([#2283](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2283)) ([fa4df58](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fa4df58066e19381687299151b2f055ebdd4d689))
- **refactor:** Use `useOnResize`, remove `lodash.throttle`. ([#2313](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2313)) ([5d012c0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5d012c06c71176e5ff398dc2e2f73d0f735edaf4))
- **refactor:** Use latest `@w3ux/utils`, rm `@polkadot/keyring` ([#2262](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2262)) ([a5c969f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a5c969f5b476600cda7da4bdf64f6089cea3eef9))
- **refactor:** Use new Polkicon from `@w3ux/polkicon` ([#2315](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2315)) ([be74cd5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/be74cd52aa9f741e6f882302751b23db09a249fc))
- **refactor:** Use re-exported `[@polkadot](https://github.com/polkadot)` utils. ([#2267](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2267)) ([63d0b55](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/63d0b55ce117a3835cb27f170d71291ca5cbb4cb))
- Replace `maxElectingVoters` const with `counterForNominators` storage ([#2319](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2319)) ([f55229f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f55229f101977f82904504cdc9bde577710eebfb))
- simplify pool item UI ([#2238](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2238)) ([fdfcaf0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fdfcaf0cbab26bc23b505ead99e05fb5f8f0d456))
- Wallet Connect support ([#2276](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2276)) ([388b882](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/388b882fa20464a3a0effeb7d1295b65819d0283))


### Bug Fixes

- era subscription bug ([6bbc917](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6bbc9177f6ed60c7eeaf94e66921ebc0a3e91e76))
- other account duplicate when added to extension ([#2272](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2272)) ([72d2412](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/72d241294ad0972329f86a8fc5abc6ea49443be2))
- people status on identity sync ([#2236](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2236)) ([52f7998](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/52f7998c75f16c43b69ec4811f135fc9b62551de))

## [1.6.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.5.0...v1.6.0) (2024-08-01)

### Features

- Activate People Chain and re-enable identities ([#2198](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2198)) ([2a6a624](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2a6a6245037a52e4a2666712d77c48cc7eabd3c6))
- Check if Polkadot app is at least generic version ([#2191](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2191)) ([4aea706](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4aea706af315d816c0c31003b46b5139937b0b98))
- Generic Ledger app support ([#2181](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2181)) ([e4b2c0c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e4b2c0cc13490605a148578f4f79cbd809042d66))
- Misc styling ([#2157](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2157)) ([e5f2537](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e5f2537e35b791565f4e652db622ce48b0722a33))
- New ledger app tx support ([#2165](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2165)) ([71b218f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/71b218fc6a8f087f31e66a4499d540cf03d2a768))
- Nominee decentralization: How decentralized is your nomination? ([#2185](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2185)) ([7dd170a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7dd170a7a50cf1e6b41c5f68d65fcf9743acc8da))
- **refactor:** `@substrate/connect` updates ([#2196](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2196)) ([0a868b6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0a868b6c16cc0d0485ea8771c18e70a84ec1639a))
- **refactor:** Abstract state bootstrapping & subscriptions from Api ([#2193](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2193)) ([8accc8b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8accc8bc5ba0ac8c39bfd0b5815ad85fd3b08991))
- **refactor:** Controller renames ([#2194](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2194)) ([e2a6829](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e2a682948ba3e19032b753135b8dc684d1eaf84e))
- **refactor:** disable identities on networks where People Chain is being used ([#2183](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2183)) ([e5edec2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e5edec27f20c3a26d1c3398195311ccd49cfd57e))
- **refactor:** People chain on Polkadot - disable identities on Relay Chain ([#2192](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2192)) ([6097a12](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6097a12b36177fbf84f1cf565233d3f36b72a6d9))
- **refactor:** Remove pre-paged rewards deprecation logic ([#2197](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2197)) ([c4fada1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c4fada1e5a616b48fe5c3327c14282eff8f13d75))
- **refactor:** Use `merkelise-metadata` for Ledger signing, discontinue metadata service ([#2195](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2195)) ([907ea60](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/907ea603d062af4b0fdaee762e69d106da08b0ac))
- update favicon ([#2162](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2162)) ([830b126](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/830b1266b2becbd2d5782c3721b6252b8a9803ba))
- update header logo ([#2161](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2161)) ([e640d21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e640d210003afcd67760e7ab63457e3aff3bbfa9))


### Bug Fixes

- ledger hardware patch ([#2186](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2186)) ([038219f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/038219f4305c48aca3bf6209b0727e05da98d76c))
- vault payload ([b431d78](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b431d78c07c12723a976be6f997d061d505321f8))


## [1.5.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.4.4...v1.5.0) (2024-06-12)

### Features

- **refactor:** Remove pre-paged rewards code (part 1) ([#2101](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2101)) ([6fa02f9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6fa02f9d394930d6f339d46dfc227fc0c70795ad))
- **refactor:** Tidy up `TxMeta` context ([#2130](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2130)) ([95468bf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/95468bfcee68759560d5ea46b399d7c1756c3eaf))
- **refactor:** Use `@w3ux/types` types ([#2156](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2156)) ([6db115a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6db115a317b1ab3a8eb67e2c0cd08302af8da512))


## [1.4.4](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.4.3...v1.4.4) (2024-04-23)

### Features

- **refactor:** Use package.json version ([#2097](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2097)) ([2b9cf15](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2b9cf1526c6f829a9514dcebfd1f9f6140ee4c5d))


### Bug Fixes

- Get local active accounts on network switch ([#2098](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2098)) ([a20df19](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a20df19e2d0d9b70a87ab2a34d5972bbc74c22d2))
- Paged rewards payout fixes ([#2095](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2095)) ([6cb4d49](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6cb4d4971130e2e9f676cbc6a1a18465f1f0a09b))
- prevent polkagate snap popup unless explicitly connected ([#2099](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2099)) ([96e27ba](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/96e27ba741e29a8165fef37225ea3433fde4f378))


## [1.4.3](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.4.2...v1.4.3) (2024-04-22)

### Features

- remove over subscribed ([#2092](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2092)) ([5c17a3a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5c17a3af0f049333b69e4c0364a092d905a438a7))


### Bug Fixes

- More over subscribed fixes ([#2094](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2094)) ([2c438e0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2c438e0681d538cdabdf7357f85340c88d71e890))


## [1.4.2](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.4.1...v1.4.2) (2024-04-22)

### Features

- Runtime upgrade 1,002,000 fixes ([#2090](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2090)) ([3b0bfb3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3b0bfb380510cea5a882ddd3e72b9fa60184ec7d))


## [1.4.1](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.4.0...v1.4.1) (2024-04-18)

### Features

- Enable paged rewards on Kusama, disable `missing_identity` ([#2088](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2088)) ([dda72ef](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dda72efb2f6569ecca99c67258d8ab732371f07b))



## [1.4.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.3.1...v1.4.0) (2024-04-18)

### Features

- **refactor:** Network as arg for vault & ledger account API ([#2083](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2083)) ([6a01661](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6a01661ae6cc03eb8c8bc8bc0448b5435a583ca3))
- **refactor:** Use `stringToBigNumber` from `@w3ux/utils` ([#2085](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2085)) ([4425227](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/44252276b95519fc87be89646917eb5fb55680f4))
- **refactor:** Use formatAccountSs58 util ([#2084](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2084)) ([ebcc9c6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ebcc9c66babf6b2ce6b3959bf66041d899d2c795))
- **refactor:** VaultAccountsProvider to w3ux ([#2082](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2082)) ([a26cda7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a26cda7597e05b53f846ae0e535163ca890e4783))


### Bug Fixes

- Fix free balances (Overview & Nominate) ([#2075](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2075)) ([44c6bcd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/44c6bcdd94b1bb15b8c80c6cd06bf3f6acc90aab))
- **manage-nominations:** Revert changes behavior in Manage nominations ([#2077](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2077)) ([a5bc9e9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a5bc9e91dee0a4412b449158d8eeca34c5d20e05))
- **pools:** don't unsubscribe from ActivePools ([#2080](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2080)) ([7f3d3a6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7f3d3a62425c0502291d13695bec435fb3f69b67))
- Search filters fix ([#2087](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2087)) ([adfd8ec](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/adfd8ec5659082877fac872f841754d78296b449))
- Show border bottom only if dashboard tips is shown ([#2076](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2076)) ([459da24](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/459da2477b5f1e032cf974ccb819be85a7a682be))
- use transient prop for styled components ([#2081](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2081)) ([f2a0d73](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f2a0d73a172d815cd8d12207320947b82a24dc99))


## [1.3.1](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.3.0...v1.3.1) (2024-04-09)

### Features

- **ux:** Simplify pool list, fetch performance on More ([#2070](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2070)) ([fb5008d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fb5008d0ebae166943ee6b3749f4c350758c9315))


## [1.3.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.2.1...v1.3.0) (2024-04-08)

### Features

- Create pool canvas ([#2061](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2061)) ([de3ad50](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/de3ad50ed2eda49a0378a26c22fb8a48fdc9e305))
- Join pool progress bar on performance fetch. ([#2064](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2064)) ([e5027ff](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e5027fffc3151dbdf0c4b7cce09f37aaeb184971))
- Open `JoinPool` canvas immediately, preloader, prioritise low member pools. ([#2059](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2059)) ([5360eaa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5360eaa17ef08b6b602d21967d9174f2eed9cf83))
- Pool performance data to batches. Per-page fetching, pool join subset. ([#2057](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2057)) ([965d3e1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/965d3e182c77e0b6d46c2d1c603e74a30cd7be92))
- **refactor:** Persist all imported accounts active pools. ([#2066](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2066)) ([1a1847d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1a1847deb0d4763b893335293c85dbe8d3f330b1))
- Simple pool join & call to action UI ([#2050](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2050)) ([6d04429](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6d0442947b4322ec949bbb88e82b24720dce4143))
- Start nominating canvas ([#2062](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2062)) ([0208d5f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0208d5fc5658bc375eeef3aa853954c05290796f))
- use `bondedPool.memberCounter`, deprecate `nomination_pool/pool` Subscan call ([#2054](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2054)) ([b536faf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b536faf8fc410c8291dea84fa2b96189ab2c8e76))
- **ux:** `JoinPool`: Inline sync for provided pool ([#2067](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2067)) ([e146bfc](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e146bfcb15df96cd0a10fe1d268e3eab343ef1d1))
- **ux:** Disconnect from extension ([#2069](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2069)) ([c5c2ecb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5c2ecb54d31b59cc4db3bdb20b55e48cc01160a))
- **ux:** Improve Join Pool preloader ([#2063](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2063)) ([69d716e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/69d716e2e99a6f32e45407362d951352fd6a884f))
- **ux:** Pool display polishes, pre-release fixes ([#2065](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2065)) ([89e5f98](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/89e5f98dd146d4838b9580a857eddfa73090762f))
- **ux:** use secondary accent color for status UI ([#2055](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2055)) ([bf16d80](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/bf16d80a661ca1d1cd0cf038bcff4525fbff19c8))


### Bug Fixes

- Search bar initial value on Pools/Validators page ([#2032](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2032)) ([c4749c6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c4749c6e7ca338a9f3fd3299ebb53bbf45c3de07))
- Fixes an issue where Polkagate Snap enablement would also enable other extensions .


## [1.2.1](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.2.0...v1.2.1) (2024-03-14)

### Features

- Deprecate Canny.io in favour of Polkadot Support ([#2018](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2018)) ([c8e3c4e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c8e3c4ea84c643fa3b2e35f3bf932ec8d23cba57))
- **refactor:** Instantiatable Apis ([#2023](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2023)) ([574ab62](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/574ab62ad6e9e9081e90466339a69337d0fb5999))
- Remove Parity RPC endpoint from westend ([#2019](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2019)) ([54ecbbe](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/54ecbbeb66382d86c59641c90bafa2239574a214))
- **ux:** Remove controller deprecation prompt ([#2026](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2026)) ([76f964b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/76f964bdfbab2791a02ce420cb1a3f52b1f6d1d2))


### Bug Fixes

- check BalancesController unsub before calling ([#2016](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2016)) ([13d0ebd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/13d0ebd5f9c2481e9c211925b7cf97293c29f10a))
- Ensure signer fallback on corrupt source ([#2021](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2021)) ([26e1793](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/26e179389a2c8b8823e743a6ae1ae89f26a66744))
- fast unstake eligibility based on bonding, not nominating ([#2025](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2025)) ([44a19c1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/44a19c13b58f40ced422a4402a15ce8a3a591871))
- Fix errornous unclaimed payouts from Subscan ([#2028](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2028)) ([7a4f172](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7a4f172c176eb7767b957487347bfc0e197fa490))
- Misc Subscan payout fixes ([#2027](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2027)) ([4081c0a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4081c0a938aee6ffdadd5683789fb010051fb533))
- updated typo in modals file ([#2022](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2022)) ([621ff1b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/621ff1b218410c2aa314680a1d0852bfd8f911a0))


## [1.2.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.7...v1.2.0) (2024-03-04)

### Features

- **refactor:** Overlay to kit ([#1994](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1994)) ([e1cd02f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e1cd02fca5dece54e412dbd4625c9108bbe1c394))
- **refactor:** remove react ([#1996](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1996)) ([b202039](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b202039b32f504da66dbd10bb57a2f2e383f3004))
- **refactor:** Softer offline events ([#2013](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2013)) ([5ddb614](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5ddb61435bbf4a0223c4023b6ab0e15c22dbb476))
- **refactor:** stricter validator operator svgs ([#1986](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1986)) ([058cb24](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/058cb24dd52e41ebc254522e162c9ba55cb74b5b))
- **refactor:** use @w3ux/extension-assets and @w3ux/validator-assets ([#1987](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1987)) ([f0b5eaa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f0b5eaa82b8fdeda0793d376f4c18a05358201dd))
- **refactor:** use @w3ux/utils ([#1988](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1988)) ([70b02ff](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/70b02ffa860a3e230417f9a4b91f1745ac36de8f))
- **refactor:** Use w3ux components ([#1995](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1995)) ([d2d928d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d2d928df5945abd73efda33775c02c457b8f948b))
- **ux:** add `txVersionNotSupported`, check major version instead of minor ([#1993](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1993)) ([07bcbef](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/07bcbef1db97f967c9ea3128d89837151632e354))
- **ux:** Add dedicated withdraw prompt for active unlock chunks ([#2011](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2011)) ([e2d4b1c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e2d4b1c13ae9d78764b2c4efe7bef13eb8030a33))
- **ux:** Update detect SubWallet in SubWallet in-app browser ([#1983](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1983)) ([#1984](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1984)) ([d1325a0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d1325a0ceab7216907df44316fe1a0b7c71a9b06))


### Bug Fixes

- accounts modal height ([#2007](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2007)) ([2639454](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2639454df59c99206035f650186eac21edb45ffd))
- add CSS license check ([#2012](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2012)) ([9788710](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/97887101676832f22f06159f1f4f191084cc6f39))
- always show reserve ([#2003](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2003)) ([b118f9c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b118f9c65bded8f6b5afdb66e0432032d76ec2c4))
- fast unstake, proxy fixes on account & network switch ([#2001](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2001)) ([68f701b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/68f701ba7f808607ee8e0f6cfb3b3dce9fcc37f0))
- simplify fast unstake subscription ([#2002](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2002)) ([8edfc0c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8edfc0c8881d8736087539d906641b3c950a7afc))



## [1.1.7](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.6...v1.1.7) (2024-02-24)

### Features

- **refactor:** Add Structure kit ([#1963](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1963)) ([e6b181b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e6b181be92c4abf706fd3b7bbe43bbf86abb6318))
- **refactor:** buttons to project ([#1960](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1960)) ([24d365c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/24d365cc7bc4ec42ff7240a5fd7d0b24285b94d4))
- **refactor:** use local themes ([#1953](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1953)) ([03e9f71](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/03e9f7172a73d74b20fee0831bfd8fdc154f43c2))
- **ux:** Check SubWallet Mobile and filter Subwallet extension ([#1983](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1983)) ([3700fad](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3700fad464318bb7befd75ff254921c085cb194d))


## [1.1.6](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.5...v1.1.6) (2024-02-15)

### Bug Fixes

- fix manage nominations refresh ([#1950](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1950)) ([e09176b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e09176bd74f4f78b1d8c2fb2779c77967a9f1c5d))
- stringify nomination comparison ([#1952](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1952)) ([f454dbf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f454dbf4ee14745c6791b2d5ec763ad0a77d6fc2))


## [1.1.5](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.4...v1.1.5) (2024-02-14)

### Features

- **refactor:** Active pools and syncing state redesign ([#1929](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1929)) ([d2446e1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d2446e1140fff47424984ec37e6233388b9f542b))
- **refactor:** create pool accounts to hooks ([#1913](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1913)) ([42c0638](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/42c0638f464662e741085966a886bb2fdf00c4b2))
- **refactor:** Hooks to own folder ([#1914](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1914)) ([4e46904](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4e469041aeafcddd51e2abbc36d2a453529a4bff))
- **refactor:** Menu refresh with mouse-based position ([#1945](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1945)) ([bf856d0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/bf856d0610a7dc2df844440ea895496e39666148))
- **refactor:** Misc project tidy ups ([#1933](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1933)) ([c905258](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c905258ddc5587b41febfa4266fd388bf00ee75e))
- **refactor:** nominatons to BalancesController ([78c8300](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/78c8300dd1046a261dfda888f9d5ac4d0c916e20))
- **refactor:** persist Subscan results to class ([#1942](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1942)) ([b6312e6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b6312e60c62daef57f4fe14aaa0cc04db03eeaba))
- **refactor:** Pool memberships to active balances ([#1915](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1915)) ([764a880](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/764a880e0640416a5ad88b69d2e84887624b8f11))
- **refactor:** Syncing improvements ([#1935](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1935)) ([61645b1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/61645b17cb8efb0a1a72532930583ab2c671c1af))
- **refactor:** Use identities hook ([#1916](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1916)) ([f55f70f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f55f70f165a26615ad3046f30ad4ca50ca62ba96))
- **ux:** View & copy pool addresses ([#1941](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1941)) ([850c0d9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/850c0d9d6c8d8f481a4a5ca59616b7b0ce34b14f))


### Bug Fixes

- stricter member count fetching ([#1911](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1911)) ([c453dd1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c453dd1e07016b46425938a26615138d361819de))



## [1.1.4](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.3...v1.1.4) (2024-01-28)

### Features

- **ci:** add markdown-link-check ([#1865](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1865)) ([7e7134e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7e7134ea2a42ec56d095e0809a4eaa05f94ad793))
- **fix:** account for staking rate in average reward rate ([#1886](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1886)) ([9938620](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9938620ee417bd42761a6e63828e3dd3ab8e7ee2))
- **refacor:** Pool config to bootstrap app state ([#1900](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1900)) ([8f51a86](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f51a8672b843b7cd7172144e2157148d03325ca))
- **refactor:** Move balance syncing to static class, `activeBalances` in UI only. ([#1858](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1858)) ([a372487](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a3724879f377c38baf0e9b04e03749e0e2f65ee0))
- **refactor:** Move Polkawatch to inline instantiation ([#1890](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1890)) ([d7b88bd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d7b88bd57701c16ad143a6e2b70897b5086f82f6))
- **refactor:** Move staking metrics `payee` to active balances ([#1904](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1904)) ([7b692e0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7b692e06006448604929ec23fe510a7c7492141b))
- **refactor:** network metrics to static, bootstrap all state before subscribe ([#1896](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1896)) ([08a813c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/08a813c7d47d2055984f7d32c1d8b34bec9791f4))
- **refactor:** remove unneeded bonded getters ([7108e55](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7108e55d3f1aeeb07cdaa7cdb5608425b0d6641a))
- **refactor:** rm `ExtrinsicsProvider`, nonces to `TxMeta` ([4194150](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/41941509cb0d930d53f3fc98a12736b0356c6846))
- **refactor:** Staking metrics to bootstrap and API ([#1905](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1905)) ([f6c0b93](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f6c0b93fc5fcaf2961c91cdeae770d5503766fe8))
- **refactor:** Subscan refactor, remove fetching from Providers ([#1878](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1878)) ([57e2a1b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/57e2a1bed952b41441635dc9eba02b79d63d3fc0))


### Bug Fixes

- balances no accounts sync ([#1889](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1889)) ([5316283](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5316283029f9a28003bb25814623f768f3294fb8))
- Render safe guards, pool useEffect fixes ([#1906](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1906)) ([7c0212f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7c0212f428e56b2eba9c735a6299c3661dd47b25))
- roll back Substrate Connect ([#1899](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1899)) ([33b5671](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/33b5671caf5ec09240e164e82618efb15deebe81))
- unlock Chunk unit type ([afe9b1c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/afe9b1c0256eb9840a375f1d7574895a07ba0f4a))


## [1.1.3](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.2...v1.1.3) (2024-01-15)

### Features

- add block verification interval ([#1837](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1837)) ([0b9d6f2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0b9d6f2d0737b0713410143bfb134bcfe5bb485d))
- add docs folder ([#1753](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1753)) ([78c506e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/78c506e5c97440ed5ee9b8f7f2bc4119b23f6635))
- Introduce Average Reward Rate ([#1849](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1849)) ([e547a18](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e547a1862ec27de233434f181322b7bd984bc665))
- offline recovery ([#1836](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1836)) ([798163f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/798163f95f1ea96ce612e9d43d1ec7cf38c71b2e))
- Pool commission provider, compartmentalise forms of commission properties ([#1755](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1755)) ([8cc0517](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8cc0517e1e85099f51f43f17cf8fe227e8a68a5b))
- **refactor:** add stylistic eslint rules ([#1793](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1793)) ([461a438](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/461a438cbf05b7a104efea52857356733773121a))
- **refactor:** API to static class ([#1826](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1826)) ([252547b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/252547ba299c3d5ecff773da4da47a458bd27cae))
- **refactor:** enforce curly, braces as needed ([#1795](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1795)) ([4199fa1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4199fa1a16b39df8c47210ce4fdf9bafdb98997e))
- **refactor:** Notifications as `CustomEvent` emission ([#1775](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1775)) ([dbb3e06](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dbb3e06859f19f878b4afbd0d372c9b12a9ffc97))
- **refactor:** Pool members list to canvas ([#1796](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1796)) ([eb617f2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/eb617f274d6df26450502cfdef4bfcda5d657de4))
- **refactor:** Remove explicit `any` types project-wide ([#1773](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1773)) ([fd5a59e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fd5a59eb5933f3ab11fd48eba8015889a7cc5325))
- **refactor:** remove ref from `OtherAccounts` ([#1825](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1825)) ([8fc49e1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8fc49e180b0fcd836d8fabe6ac92cc84b6a67a0c))
- **refactor:** Remove remaining explicit `any` types, turn on `no-explicit-any` ([#1792](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1792)) ([5daa698](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5daa69827081a485d323cd51d24ab3d558954ec2))
- **refactor:** simplify average reward rate label ([#1850](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1850)) ([c568f3c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c568f3c32f98fc0924cf60a3f41445a3cfd0d77e))
- **refactor:** Split pool types, replace explicit any types ([#1774](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1774)) ([f921baf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f921baf5a08b3199cd6eff19ea3fb2d2a9897fc3))
- **refactor:** types to all `useState` hooks ([#1844](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1844)) ([69413b5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/69413b5cffb9202de918bbd763d9b8cc049509ef))
- **refactor:** use `html5-qrcode`, remove `react-qr-reader` ([#1802](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1802)) ([759a41e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/759a41ed0dda7814fbf72eaf5c625a93fc95af4b))
- **refactor:** Use Cloud `LedgerAccounts` context ([#1782](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1782)) ([9c59ebe](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9c59ebeaa7d83dfe45bd21ed7c0df552fab9f13a))
- **refactor:** useless fragments, linting tidy up ([#1768](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1768)) ([d9ecec5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d9ecec52807cbc62b071f2abc2e6c4f1b6b2d177))
- timeout multiplier ([#1838](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1838)) ([620ed02](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/620ed027f88874afd0246cba6425f971a522b4ba))
- upgrade from yarn classic to yarn modern (berry) ([#1752](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1752)) ([6f306cb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6f306cbd645ded670090fa16cd804a8cf069ea8b))
- use `navigator.onLine` to handle api connection ([#1827](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1827)) ([bfef735](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/bfef73520220d69841f33a4a001106b23490a103))
- **ux:** block number in network bar ([#1835](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1835)) ([0350b31](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0350b31234534c3c0a5d05ecd7d8db91dd218081))


### Bug Fixes

- Bond fixes ([#1816](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1816)) ([791ece3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/791ece366b7319a054f78a1d9b10f9891214c853))
- incorrect use of ?? operand ([d9e2418](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d9e2418e0c6ba28a80caea19b02ecadbcb38c61b))
- make odometer values copy-able ([#1834](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1834)) ([3cbb9d0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3cbb9d00992848a7eee7c7c118548336bee2cd47))
- max bond fixes ([b49fe42](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b49fe423074e8032984bb0fc53476d3e43838eda))
- proxies: state and network change fixes ([268a1dd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/268a1dd8d45e0ea5b751547b405e10c2cda15731))
- read only account import, local account import ([#1833](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1833)) ([af843f5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/af843f5d706f5123ea54a54b811b56d2f7cf8d24))
- ready after consts ([a7f0bc9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a7f0bc9dfd434bbcd653912a5897f7b6e2acd097))
- replace MAX_EXPOSURE_PAGE_SIZE ([8f44db1](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f44db1d69c91277b446ed1c9ccdbc231495ba85))
- **worker:** add worker format ([f45d6ed](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f45d6ed08fbf339b3e27ecc0a53a6246e2f55f8d))


## [1.1.2](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.1...v1.1.2) (2023-11-15)

### Features

- add MethodNotSupported error to ledger ([#1627](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1627)) ([c756f5d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c756f5da167279fc1fb3adbf9907bc7034a0904b))
- more info for inconsistent ledger versions ([#1640](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1640)) ([cb17371](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/cb17371b5713b52fd1c34ec0bb647f2171ae21b4))
- Nova first if in wallet ([f74f276](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f74f27626ea890796bbba1714ec92c7b08964948))
- Nova icon ([814977c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/814977ce01da31716ed3a95140e9b42b71f2a233))
- nova standlone if in wallet ([1192b8a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1192b8aa73af505c7e308a6f66833cc3f4de6453))
- pool context optimisations ([#1628](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1628)) ([ad4db96](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ad4db969875daf7994d57df1b4c572b92ae76b26))
- **refactor:** don't persist `system` external accounts, remove proxy `delegates` state ([#1639](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1639)) ([56314ae](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/56314ae8584f42a40067c7c91abba94d7570afaf))


### Bug Fixes

- add balanceTxFees ([05056fa](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/05056fafe870c5a0bb7e4426f002c392563ddce7))
- missing payout day ([#1618](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1618)) ([ffdac9c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ffdac9c517672acdbdf911635d41b135b43ef85e))
- modal scroll fixes ([#1607](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1607)) ([4d03b33](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4d03b33bcd1ce0edc962b61cb3415efdcebf7a29))
- system read only accounts fix ([29b8052](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/29b8052ee2e7605b967e2f684fbb316f824eabd5))
- use ledger square logo ([#1593](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1593)) ([badcac5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/badcac5c639855519d99f72f63d2efa1465e05eb))
- **ux:** NaN on whole value with format ([021f90b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/021f90b138cf109bfa69a8bcef9ac8bcf173f496))

## [1.1.1](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.1.0...v1.1.1) (2023-10-31)

### Bug Fixes

- Fixes an issue where extensions would not be discovered due to a hanging asynchronous function when Enkrypt, which injects its own window.ethereum object, was enabled.
- Misc theming fix.


## [1.1.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/v1.0.9...v1.1.0) (2023-10-30)

### Features

- Add newly supported proxy calls ([#1554](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1554)) ([4ff9717](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4ff9717c3dce4068f31ec0dcc34c128df7eb4f06))
- add sync state for eraRewardPoints fetch ([aae111c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/aae111c538f2091a1694a13e21b14d1bcef47e8f))
- add validator performance ranks & quartiles, quartiles in generation methods ([#1546](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1546)) ([2955e70](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2955e706927eaf4da8952790ac7a3d2ed63d79f4))
- Add validator pulse graph to list items ([#1530](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1530)) ([e41168b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e41168b93378f03a13c760af19a51af4d5a583e3))
- allow selection of RPC providers ([#1557](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1557)) ([c0553c2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c0553c2c9b466a37b9d55811dbce1b8fbb6dafd3))
- **ci:** Add Release Please CI, update `CONTRIBUTING` ([#1470](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1470)) ([6b7dc60](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6b7dc60cece70cfeb4190ac4dacc205112578288))
- **cleanup:** remove deprecated `Nominate` and `NominatePools` modals ([#1540](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1540)) ([56ed4c0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/56ed4c0056278f706010a0eabee7978c2bebd03c))
- **context:** `ExtensionAccounts` provider ([#1494](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1494)) ([e8f11e9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e8f11e92730dbb4b624b2ad6fa9fb5cf37732a1f))
- **help:** remove controller help items ([#1527](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1527)) ([743510f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/743510f30d87dc7d60d01bc5f530e856d416c6e2))
- Order nominations by nomination status. ([#1543](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1543)) ([0ab87f4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0ab87f46db16576cd9ee9a795dfb28f82b6391c9))
- Refactor for reusable `ExtensionAccountsProvider` context ([#1466](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1466)) ([13380bb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/13380bb5049fe8b55695d58e24a3928432b730d3))
- **refactor:** remove `NominateFromFavorites` modal ([#1528](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1528)) ([4bc62a3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4bc62a373e3c4129adb5b717b56333356efc6b26))
- **refactor:** Separate titles from lists, reformat filters, fixes ([#1539](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1539)) ([ae5f95e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ae5f95ed1036e7383ae59e2e6ff89833e5d6a179))
- **refactor:** use simple cloud react imports ([#1493](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1493)) ([839cc06](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/839cc06c0dc4655f5ce383ed4c72d95cb0a32f39))
- Replace icons to cloud, remove dead wallet connect option ([#1506](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1506)) ([7e3efd2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7e3efd2c8ec9864ca40ccc165c7ab5f76b581f94))
- store `eraRewardPoints` from recent eras ([#1529](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1529)) ([690ba51](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/690ba51e7b8cfc7285fbdb90748362d85e848460))
- **ux:** min non-zero bar segment width ([#1555](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1555)) ([9377776](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/9377776369fb6c63629c8622fd3ab9087ab70502))
- **ux:** Polkadot JS to developer tools category ([#1576](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1576)) ([5684c0a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5684c0aaf45426ca9839abbb9b845bb5fee175ec))
- **ux:** Pool rewards worker & pool performance graphs ([#1547](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1547)) ([be4a556](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/be4a5568fa7e46b33295f48ded3b7a2c81eec14c))


### Bug Fixes

- avoid negative free balance ([8fd61dd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8fd61dd4bc68c8a4fa5982839761066accba20aa))
- **ci:** fix earliest release commit ([d873517](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d8735175cdb2a3ff2baf45df388634973eb6ee33))
- **ci:** last-release-sha ([7c9cea5](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7c9cea5dc4d04f05b59e46a6b2e5544e8a6b3ab3))
- fix bug on favorite pools visit ([#1526](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1526)) ([2f8ea85](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2f8ea85f6c639cf18d8154e6b908ef483122781a))
- fix new era reward points processing ([214da8d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/214da8d5c05f723c42c739f700d2180318bcf60f))
- fixed lag in timeleft refreh in last hour ([7b703cf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7b703cfff83acd89a20b5075d0de6827cdfc22d8))
- miscellaneous fixes. ([#1538](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/1538)) ([24d0ca6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/24d0ca6ed4b5c0d081db941c3cae898468fecdcc))
- payee toggle fix on setup ([3fe3031](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3fe30315d18691be6e7be846b945eb84cf89b8cf))
