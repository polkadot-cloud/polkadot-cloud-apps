# Changelog

## [1.8.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.7.0...consts-v1.8.0) (2027-01-02)


### Features

* `app-swap` People chain support in Send & Bridge  ([#3905](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3905)) ([f7c3a04](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f7c3a047764deb310b5ef5c65e7d1480ae65b6de))
* bump dedot to `1.4.1`, remove patches ([#4038](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4038)) ([c5d725e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5d725e6979776627a3ef95d1dc3897f0e01f48d))
* enable two-way DOT bridging between Polkadot People and Hydration ([#3917](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3917)) ([d4f4714](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d4f47143163447f9e735ebc3b3f2939d39c7dc6a))

## [1.7.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.6.0...consts-v1.7.0) (2026-10-28)

### Features

- Add `CLOUD` validator fetch method, cloud validator ([#3793](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3793)) ([af6ee05](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/af6ee056f2d616247879ef2511d8ea62c26d17ba))
- Add beta Cloud Signer support ([#3838](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3838)) ([f2c452e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f2c452eb92dfffb6c3f444a451b5a141016bc8d7))
- Add Polkadot Cloud RPC, use in production ([#3747](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3747)) ([8bdeab8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8bdeab85379fba0a8be3ff3d9746a4ce55887f5e))
- Add standalone `app-validators` package ([#3745](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3745)) ([deed964](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/deed964b872a849bd83375c87b8be80fdfe5434a))
- Add swap page to `app-swap` with swap tx submission ([#3883](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3883)) ([c9ef113](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9ef113c8d800ce65a6ac50db4cbd5ca7be025bc))
- Connect flow edge case fixes ([#3840](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3840)) ([4a137c9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4a137c96ae27d1a40de24c41ae952f2fef7524d4))
- init `app-nominate` ([#3763](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3763)) ([897545b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/897545b5a09ab3a5975a15817c02853267b0e7c8))
- prepare swap interface and shared transaction hooks ([#3887](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3887)) ([62ad126](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62ad126fd87f50d423375fb96f4731760ca647a1))
- **refactor:** Bump and refresh connect packages, handle ledger errors ([#3841](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3841)) ([2231631](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2231631c101bac7801b93d02c214e4d8e1bab767))
- **refactor:** Rremove w3ux dependencies ([#3832](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3832)) ([a868b21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a868b21083b94de8a2a2410b428c28177978c362))
- Remove RPC health check ([#3750](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3750)) ([128e3da](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/128e3dacd2738f659ab8e600bb0da216136398e5))
- Support cloud rpc auth token ([#3817](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3817)) ([1590005](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/15900052faac815912e3a51fe3f79968b040bb16))
- support dotUSD in asset send ([#3884](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3884)) ([a6ac3f7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a6ac3f7e056a4d8ab4966bdabcd2f552313a1ae3))
- **ux:** Add nomination retainment warnings ([#3760](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3760)) ([31c978e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/31c978e865d8db367cd1b409640db007c1816a4f))
- Validator reward projection enhancements ([#3854](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3854)) ([fc2084d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/fc2084dd739933a06f878674e174f88c77a75940))


### Bug Fixes

- use Polkadot Cloud RPC for statemint ([#3749](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3749)) ([af7cd2e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/af7cd2e74f9a4f391ca9988b2c9bbf712fd8af2c))


### Reverts

- Polkadot Cloud RPC production override ([#3748](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3748)) ([b4408c6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b4408c6d964b774f9509264e8eb3650f506b36bb))

## [1.6.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.5.0...consts-v1.6.0) (2026-08-09)

### Features

- Add `app-stablecoins` skeleton [1] ([#3683](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3683)) ([d32024f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d32024fc531ddefa17bfaa797e362bd70ad7835b))
- Add simple analytics vite plugin to apps, rm `SAEnabled` flag ([#3715](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3715)) ([86e44d4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/86e44d47d34ed245a0121daf7bcf619e7acf1ccd))
- **locale:** Add Turkish (Türkçe) language support ([#3514](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3514)) ([b433484](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b4334844513bc595601736b8a9d0f27fef77f016))
- **locales:** add French (fr) language support ([#3593](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3593)) ([21de8e4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/21de8e494bbf6aa954455b9db1971ab22da29cec))
- **locales:** add Japanese (ja) language support ([#3595](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3595)) ([4c45305](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4c453058e740711de29d7fc7dd760a16f842205e))
- **locales:** add Russian (ru) language support ([#3594](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3594)) ([299b4ca](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/299b4cab28f24ca9636e85fb4bc167b065587d54))
- Prepare shared stablecoin support ([#3696](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3696)) ([5f8605f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5f8605f2e90cdaed82a5d03a1dae03fabba66c9d))
- **refactor:** Amend consts config, abstract rpc endpoints ([#3648](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3648)) ([bc812fb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/bc812fbfa655b72e026d7913a83cda6bf9af17cb))
- **refactor:** init `app-staking` ([#3614](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3614)) ([b2bc71e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b2bc71e96eae2a99f15e815654c3dba88da6a830))
- **refactor:** Rename stablecoins -&gt; swap app ([#3701](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3701)) ([8f2bf87](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f2bf87830d832a179d6cacff747d5b0892d51fb))
- **refactor:** Sunset Westend support ([#3733](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3733)) ([830362c](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/830362cacf610858d27a8d8f3e3dd3161345a37b))
- Support DOT transfers in `SendForm` ([#3700](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3700)) ([27a71ea](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/27a71ea0ccbccc8f1b1be95a7bf6e88395da84c4))
- Validator Retainment UI - Phase 1 ([#3732](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3732)) ([dd6d864](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/dd6d86471113e0faaac021cc4ddc6e799f2fc23c))

## [1.5.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.4.0...consts-v1.5.0) (2026-05-26)

### Features

- add DeServe RPC provider for Polkadot Asset Hub ([#3391](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3391)) ([14de3a4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/14de3a4336e95d8080786cc75730465992e6b70d))
- Add Paseo testnet support ([#3237](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3237)) ([6f8254b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6f8254b514fba0cd582c33bb33615640b4407170))
- improved pool & validator sharing functionality ([#3290](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3290)) ([16ce3e9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/16ce3e9d0efc2a0c690f5d321673967917d6fe69))
- Ledger Flex & Stax device support ([#3248](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3248)) ([75918a9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/75918a938a4711b95bc442a1271899257d624c07))
- Pool shares chart ([#3498](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3498)) ([e70ace2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e70ace2ec9265571e11397bd2378237ff37a5df5))
- **refactor:** Abstract proxy account support ([#3449](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3449)) ([abef2fb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/abef2fbc238ed41682e29bd96bfa30fdade56bdc))
- **refactor:** Deprecate direct wallet connect support ([#3211](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3211)) ([071cd78](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/071cd78c41d19fd5a2a57123b45837400e9eccfc))
- **refactor:** Platform URLs to consts ([#3196](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3196)) ([29e3a17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/29e3a179ca3a7d86006598d9f57251b8fa7b49b8))
- **refactor:** Stop connecting to relay api on app bootstrap ([#3198](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3198)) ([3d6a52b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3d6a52b5108242d3dda788fd7f483f1e05daff8b))
- **ui:** Add pool shares to PayoutBar graphs ([#3484](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3484)) ([1410f36](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1410f3605cee592b1bc779e5137cbe5f3c7f0f33))
- **ux:** Halving step graph adjustments ([#3254](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3254)) ([ece5018](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ece5018fa2c825e10b6255e767dbe2a62be7cd3e))
- **ux:** Implement `NominateBuffer` for nominator recommendation ([#3197](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3197)) ([77b57d0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/77b57d0c9c17216f3ad3f37dc918f9ea55d52c18))
- **ux:** Overview revisions ([#3217](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3217)) ([6aa82ef](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6aa82ef8f0f329ce416f0deb8dbcba3490e68038))

## [1.4.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.3.0...consts-v1.4.0) (2026-01-12)

### Features

- Add OnFinality RPC Provider ([3c93aa2](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/3c93aa2b9efc5129565f2f3cbc6a0ee8ff38f5a2))
- Force disable plugins per network, disable Staking API on Kusama, Westend ([#3026](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3026)) ([00ae973](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/00ae9737fa0d759ebafe0599590ed25fb7fe9c32))
- get/set local `activeSection` ([#2978](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2978)) ([0f9412d](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0f9412de1a18f8e26a9845242c4bc789871d62a8))
- Init `event-tracking` package ([#2987](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2987)) ([98150d8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/98150d89f12406e00ee0c17d7136f74276edd8a5))
- nav section from url & hook ([1ed6860](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1ed6860ccbc0445fde9116817a58a9d5667bba51))
- **refactor:** linting with `@biomejs/biome` ([#2933](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2933)) ([b95da17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b95da17d4fa0d60cfdc3cd44a0de537cae461bf5))
- **refactor:** Migrate `framer-motion` -&gt; `motion` ([#3062](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3062)) ([e6ebb39](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e6ebb397387c796df5644ad60d358a070b8790d9))
- **refactor:** Remove fast unstake support ([#3135](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3135)) ([1b17230](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1b17230a5cb691219aef94a04280f5b9a6d98463))
- remember last active page per category in advanced mode ([#3126](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3126)) ([e030907](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e03090714f431ab09f517c2daf609bfad0d352f7))
- Replace subscan pool member query with staking api ([#3149](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3149)) ([0a3d8f9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0a3d8f92555073982aef3d64860eae124b12aae7))
- Simple mode pool joining + pool joining amendments ([#3066](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3066)) ([86b36d3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/86b36d3d290082fa0abc4abf5ce9d941fc4dbabb))
- Support multiple Dedot providers for automatic RPC failover ([#3113](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3113)) ([7063c2a](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7063c2a2f5e7106ec2bdf31e553c33f25b13d8a1))
- Use `@dedot/chain-types`, unify singular smoldot instance ([#3073](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3073)) ([89185a6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/89185a6bf331986df09ca17485883ecc80f67dc8))
- **ux:** Header and side menu revisions, new advanced mode menu design ([#2962](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2962)) ([41611be](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/41611be616300cbaa93bf6da1adf9e4a096fe97f))
- **ux:** Help tooltip, resources to docs ([#3087](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3087)) ([0a66b31](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/0a66b31427fc50e9a8eed4f1d3414ed4b6eab4ec))

## [1.3.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.2.0...consts-v1.3.0) (2025-06-17)

### Features

- Add `rpc-config` package with scheduled updates ([#2706](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2706)) ([a27b300](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a27b30049d0db72ec23a057dd2686585fa1045f3))
- Add AssetHub chains to `dedot-api` default services ([#2701](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2701)) ([6e1ba02](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6e1ba02edb8689c609a9b3af35820f081ce67be0))
- Disable Westend in production - Prep for AssetHub Migration ([#2702](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2702)) ([349d1e0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/349d1e030fedc48df3c6df5396bcb12af098fd77))
- Implement RPC health check on network connect ([#2822](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2822)) ([6891521](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/689152198ab00deb7a7e1a11866a83c048636f76))
- Init `global-bus`, refactor assets, consts, network data. Network to global bus ([#2640](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2640)) ([00d7ca4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/00d7ca4d765777ca59ce055484c23fc138bdb935))
- Init Dedot API support, expand `global-bus`, `dedot-api` packages, remove Polkadot API ([#2656](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2656)) ([024eff3](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/024eff3a8c006ed842af42b9d86f97f1e7481da2))
- Init simple mode, advanced mode toggle ([#2742](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2742)) ([2d5274b](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2d5274b243b95407821de6587ebd6e71d34b2d39))
- **locales:** Add multi-currency support for staking rewards & balances ([#2563](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2563)) ([c25e64f](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c25e64f0b35beb555641a1a6f018b63bb3cf32db))
- Migrate Westend api to asset hub ([#2749](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2749)) ([e48a1cd](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/e48a1cdb9ff5b6c62d06feeabccb3f82185b9f8c))
- Pool and Nominator Setups Revision, One-Click Setup ([#2729](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2729)) ([92750f0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/92750f08c99626fbcc19dbf58aad4c6656588ec0))
- **refactor:** Global bus external accounts, use `activeAddress` ([#2642](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2642)) ([f2e0842](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f2e084261201dfe67ac8ca613940f8e1b7fd1bd9))
- **refactor:** Migrate from yarn to pnpm ([#2628](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2628)) ([7efe25e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/7efe25e7e98895ad89a69c3e55a2688e088f82a5))
- **refactor:** Move active proxy logic to `global-bus`, `dedot-api` ([#2786](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2786)) ([40a6bdb](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/40a6bdbfb623d6ad4d17f4ca9457f9c39f0b35ed))
- **refactor:** Notifications to global bus ([#2797](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2797)) ([6a833ca](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6a833cae656451c269d6f293dcfaf4238aa19f58))
- **refactor:** Optimise tsconfigs ([#2781](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2781)) ([00245a0](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/00245a01717d82f7b0e33c384a7e9cf2fb5a728f))
- **refactor:** Use `@substrate/connect-known-chains` for light client chain specs ([#2643](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2643)) ([1638c17](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/1638c17188c9d1ae4f70df2015f384c81ea80b18))
- **ux:** Simplified header UI, new Account, Settings popovers ([#2573](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2573)) ([d384b83](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d384b83409e6941187da2fd910a96b803644fcdc))
- Various fixes for solo chain support ([#2778](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2778)) ([d27fc66](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d27fc66b09ab4d5bd6edd875ec4f1db9fd195ccc))

## [1.2.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.1.0...consts-v1.2.0) (2025-02-24)

### Features

- Rename dapp to Polkadot Cloud Staking ([#2550](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2550)) ([4e36712](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4e3671232bb0e7ffcbf73348c1a2af883277146f))
- **ux:** Shrink maximised side menu ([#2541](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2541)) ([2708b07](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2708b07a3c1889b20d042d7bceb61c57ec73580e))

## [1.1.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/consts-v1.0.0...consts-v1.1.0) (2025-01-16)

### Features

- **fix:** Fix prettier organize imports, lint. ([#2340](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2340)) ([441caf7](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/441caf7069b7d9a59116c05a88e82748e7b31388))
- init `ui-structure`, `consts`, `styles` packages, migrate Structure kit ([#2330](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2330)) ([6d15f49](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/6d15f49460315940ec7a2502a2dca238f72c401f))
- **refactor:** Remove semi ([#2356](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2356)) ([4c10b19](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4c10b192612f557128b3eb23af68a24a993f41e7))
- Support options refresh with Discord and Mail ([#2331](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/2331)) ([0700594](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/07005940dc45a1921d530e18c5c49efd0f4c4d61))
