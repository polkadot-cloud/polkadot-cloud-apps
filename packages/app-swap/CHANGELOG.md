# Changelog

## Unreleased

- Always use enabled Polkadot Cloud RPCs for Hub and People, overriding saved connection settings.
- Add DOT, USDC and USDT bridging between Polkadot Asset Hub and Hydration, with XCM preflight, fee estimates, wallet signing, and destination balance monitoring.
- Allow DOT bridging in both directions between Polkadot People and Hydration using ParaSpell 14.5.1.
- Upgrade to Connect Ledger 2.0.0, using Ledger's Device Management Kit for hardware wallet support.

## [0.4.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-swap-v0.3.0...app-swap-v0.4.0) (2027-01-02)


### Features

* `app-swap` People chain support in Send & Bridge  ([#3905](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3905)) ([f7c3a04](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f7c3a047764deb310b5ef5c65e7d1480ae65b6de))
* Add liquidity reserves UI ([#4009](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4009)) ([ce4d6a6](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/ce4d6a6c891802443411eb0dbb9db1f329c8dd27))
* Add Liquidity section to `app-swap` ([#3976](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3976)) ([f8dd578](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f8dd57841cc686ef756d81408e3841e34da3ca86))
* bump dedot to `1.4.1`, remove patches ([#4038](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4038)) ([c5d725e](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c5d725e6979776627a3ef95d1dc3897f0e01f48d))
* enable two-way DOT bridging between Polkadot People and Hydration ([#3917](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3917)) ([d4f4714](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/d4f47143163447f9e735ebc3b3f2939d39c7dc6a))
* **refactor:** Refresh og images & meta generation ([#4008](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/4008)) ([63ad246](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/63ad246d2d5be3b376f5c127995ec38840b281d0))
* **ux:** Explore Polkadot Cloud modal  ([#3902](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3902)) ([b8a65dc](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/b8a65dc3da24c1e3754c88b737e6217a6d92e433))

## [0.3.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-swap-v0.2.0...app-swap-v0.3.0) (2026-10-28)

### Features

- add shared account balances modal ([#3885](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3885)) ([c49bde8](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c49bde8535f55f45ca2e000cc30e3beef2a12ad9))
- Add standalone `app-validators` package ([#3745](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3745)) ([deed964](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/deed964b872a849bd83375c87b8be80fdfe5434a))
- Add swap page to `app-swap` with swap tx submission ([#3883](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3883)) ([c9ef113](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/c9ef113c8d800ce65a6ac50db4cbd5ca7be025bc))
- Connect flow edge case fixes ([#3840](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3840)) ([4a137c9](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/4a137c96ae27d1a40de24c41ae952f2fef7524d4))
- prepare swap interface and shared transaction hooks ([#3887](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3887)) ([62ad126](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/62ad126fd87f50d423375fb96f4731760ca647a1))
- **refactor:** Bump and refresh connect packages, handle ledger errors ([#3841](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3841)) ([2231631](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2231631c101bac7801b93d02c214e4d8e1bab767))
- **refactor:** Remove legacy extensions ([#3765](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3765)) ([f87da39](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/f87da3998a957ae06fb030ac711cefb674b22500))
- **refactor:** Rremove w3ux dependencies ([#3832](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3832)) ([a868b21](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/a868b21083b94de8a2a2410b428c28177978c362))
- Support cloud rpc auth token ([#3817](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3817)) ([1590005](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/15900052faac815912e3a51fe3f79968b040bb16))
- Swap UI enhancements ([#3886](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3886)) ([2a6cbcf](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/2a6cbcf3241e4a88f98ac928262843f83284438a))
- **ux:** Header menu link revision, links to footer ([#3789](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3789)) ([5fdf0de](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/5fdf0de01ee3150eb6e7e0f9316c4fca949b18cf))

## [0.2.0](https://github.com/polkadot-cloud/polkadot-cloud-apps/compare/app-swap-v0.1.0...app-swap-v0.2.0) (2026-08-09)

### Features

- Add simple analytics vite plugin to apps, rm `SAEnabled` flag ([#3715](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3715)) ([86e44d4](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/86e44d47d34ed245a0121daf7bcf619e7acf1ccd))
- **refactor:** Rename stablecoins -&gt; swap app ([#3701](https://github.com/polkadot-cloud/polkadot-cloud-apps/issues/3701)) ([8f2bf87](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/8f2bf87830d832a179d6cacff747d5b0892d51fb))
- swap SendForm switch accounts on duplicate ([5208588](https://github.com/polkadot-cloud/polkadot-cloud-apps/commit/52085888afac58e0c836ab91891cb4f446c8aa79))
