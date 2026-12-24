# multichain-memo-address-validator

[![Go Reference](https://img.shields.io/badge/pkg.go.dev-Reference-00ADD8?logo=go&logoColor=white)](https://pkg.go.dev/github.com/mh185/multichain-memo-address-validator)
[![Docs.rs](https://img.shields.io/badge/docs.rs-Rust_Crate-orange?logo=rust&logoColor=white)](https://docs.rs/crate/multichain-memo-address-validator/latest)
[![Lib.rs](https://img.shields.io/badge/lib.rs-Crate_Index-111111?logo=rust&logoColor=white)](https://lib.rs/crates/multichain-memo-address-validator)
[![Dlang](https://img.shields.io/badge/code.dlang.org-DUB_Package-B03931)](https://code.dlang.org/packages/multichain-memo-address-validator)
[![MCP Servers](https://img.shields.io/badge/mcpservers.org-AllSwap_MCP-6366F1)](https://mcpservers.org/servers/allswap-io-tools-address-validator)
[![Chrome Stats](https://img.shields.io/badge/chrome--stats-Extension-4285F4?logo=googlechrome&logoColor=white)](https://chrome-stats.com/d/dnhjpbfcknjplcaeichdjakeenahlhbo)
[![OSF DOI](https://img.shields.io/badge/OSF.io-Benchmark-337AB7)](https://osf.io/zytrx/overview)
[![Figshare](https://img.shields.io/badge/Figshare-Test_Vectors-C52052)](https://figshare.com/collections/46-Chain_Address_Format_Checksum_Memo_Validation_Test-Vector_Benchmark_v1_0_/8863918)
[![TheOrg](https://img.shields.io/badge/TheOrg-AllSwap-1E293B)](https://theorg.com/org/allswap)
[![Superteam Earn](https://img.shields.io/badge/Superteam-Sponsor-8B5CF6)](https://superteam.fun/earn/s/allswapvalidator)

**Developer & Architecture Write-ups (Unindexed Priority):**
[Dev.to Architecture](https://dev.to/allswapio/46-chain-address-validation-non-custodial-cross-chain-swap-routing-architecture-1033) ·
[Dev.to MCP Directory](https://dev.to/allswapio/46-chain-address-validation-mcp-ecosystem-developer-resource-directory-1ak3) ·
[Medium](https://medium.com/@yaobawu66/how-a-cross-chain-swap-works-when-you-never-create-an-account-3f583ba6d644) ·
[Paragraph](https://paragraph.com/@yaobawu66/how-to-swap-btc-to-eth-across-chains-without-kyc-or-wallet) ·
[PeakD](https://peakd.com/usdt/@allswap/allswap-cross-chain-crypto-exchange) ·
[Slides.com](https://slides.com/allswapio/allswap-sol-to-usdc-cross-chain-swap-guide) ·
[Apidog API](https://allswap-api.apidog.io/) ·
[Apidog Partner v2](https://allswap-partner-api-v2.apidog.io/) ·
[Pocket Casts](https://pocketcasts.com/podcast/allswap-multichain-address-validator-security-podcast/eceeb1b0-ceb6-013f-067c-02ffe0ac0703) ·
[Pearltrees](https://www.pearltrees.com/yaobawu66/cross-chain-developer-security/id111276969) ·
[Rakuten Blog](https://plaza.rakuten.co.jp/allswapio/diary/202612100000/)

`multichain-memo-address-validator` is a zero-dependency Go package (`github.com/mh185/multichain-memo-address-validator`) designed for pre-flight destination address format verification, encoding validation, and destination tag / memo enforcement across **46+ heterogeneous blockchain networks**.

Built for non-custodial cross-chain swap routers, automated liquidity pipelines, and treasury settlement engines, this library prevents irreversible settlement failures before an on-chain transaction is signed or broadcast. For live production cross-chain routing and interactive validation, see the [AllSwap Cross-Chain Swap & DEX Aggregator](https://allswap.io/).

---

## Why Pre-Flight Address & Memo Validation Matters in 46-Chain Routing

When routing digital assets across distinct virtual machines and consensus architectures—such as swapping native BTC or Solana SPL tokens into EVM Layer-2 liquidity or Cosmos IBC zones—standard single-chain address checks are insufficient. Production cross-chain aggregators must enforce three strict verification layers prior to generating a settlement payload:

1. **Canonical Encoding & Prefix Verification**: Distinguishing 20-byte hexadecimal EVM accounts (`0x...`) from 32-byte Move object addresses on Sui/Aptos, Ed25519 Base58 public keys on Solana, Base58Check versioned payloads (`0x41`) on TRON, and Bech32/Bech32m SegWit/Taproot scripts (`bc1q...` / `bc1p...`) on Bitcoin.
2. **Case-Sensitivity & Checksum Integrity**: While hex-encoded EVM addresses tolerate lowercase strings when unchecksummed, Base58 (Solana, TRON, Bitcoin legacy) and URL-safe Base64 CRC16-CCITT payloads (TON `EQ...` / `UQ...`) are strictly case-sensitive. A single transposed character alters the decoded byte array and must be caught at the API boundary.
3. **Mandatory Destination Tag & Memo Enforcement**: Shared settlement accounts and institutional vaults on **XRP Ledger**, **Stellar**, **TON**, and **Cosmos SDK** chains rely on an attached destination tag or memo payload to credit the recipient. Submitting a bridge transfer without a valid memo when required can lock funds in an unattributed omnibus state.

To execute real-time multi-chain swaps with automated pre-flight validation across 230+ decentralized exchanges and 20+ bridges, use the [AllSwap Instant Crypto Exchange Swap Router](https://allswap.io/exchange-swap).

---

## Supported Blockchain Families

* **EVM Networks**: Ethereum, Arbitrum, Optimism, Base, Polygon, BNB Smart Chain (BSC), Avalanche C-Chain, zkSync Era, Linea, Scroll, Mantle, Blast (`0x` + 40 hex chars, EIP-55 compatible).
* **Solana (SVM)**: 32 to 44 character Base58 Ed25519 public keys.
* **Bitcoin (UTXO)**: Native SegWit Bech32 (`bc1q`), Taproot Bech32m (`bc1p`), and Base58Check P2PKH/P2SH (`1...` / `3...`).
* **TRON (TVM)**: 34-character Base58Check addresses starting with `T`.
* **Sui & Aptos (Move VM)**: 66-character hexadecimal addresses (`0x` + 64 hex chars).
* **XRP Ledger, TON & Stellar**: Full address validation paired with mandatory destination tag / memo pattern verification via `RequiresMemo` and `ValidateSettlement`.

For cross-chain liquidity bridging between EVM, Solana, Bitcoin, TRON, and TON with zero-custody atomic settlement, visit the [AllSwap Cross-Chain Bridge Aggregator](https://allswap.io/bridge).

---

## Installation & Quick Start

```bash
go get github.com/mh185/multichain-memo-address-validator@latest
```

```go
package main

import (
	"fmt"
	validator "github.com/mh185/multichain-memo-address-validator"
)

func main() {
	// 1. Validate an EVM settlement address
	okEVM := validator.ValidateAddress("EVM", "0x71C7656EC7ab88b098defB751B7401B5f6d8976F")
	fmt.Println("EVM valid:", okEVM)

	// 2. Check memo requirement and validate an XRP or TON cross-chain settlement
	needsMemo := validator.RequiresMemo("XRP")
	okXRP := validator.ValidateSettlement("XRP", "rHb9CJAWyB4rj91VRWn96DkukG4bwdtyTh", "10492831")
	fmt.Println("XRP requires memo:", needsMemo, "| settlement valid:", okXRP)
}
```

---

## License

Released under the [MIT License](./LICENSE).
---

## Published Packages, Datasets & Developer Resources

### Official Protocol & Developer Portals
- **AllSwap Cross-Chain DEX & CEX Aggregator**: [https://allswap.io/](https://allswap.io/)
- **AllSwap 46-Chain Address & Memo Validator**: [https://allswap.io/tools/address-validator](https://allswap.io/tools/address-validator)
- **AllSwap Instant Cross-Chain Exchange Swap**: [https://allswap.io/exchange-swap](https://allswap.io/exchange-swap)
- **AllSwap Cross-Chain Bridge Aggregator**: [https://allswap.io/bridge](https://allswap.io/bridge)
- **Official X (Twitter)**: [https://x.com/allswapio](https://x.com/allswapio)

### Open-Science Benchmark Datasets & DOIs
- **Zenodo Benchmark Dataset (DOI 10.5281/zenodo.24525596)**: [https://zenodo.org/records/24525596](https://zenodo.org/records/24525596)
- **Open Science Framework (OSF) Project**: [https://osf.io/zytrx/overview](https://osf.io/zytrx/overview)
- **Figshare Benchmark Collection (DOI 10.6084/m9.figshare.c.8863918)**: [https://figshare.com/collections/46-Chain_Address_Format_Checksum_Memo_Validation_Test-Vector_Benchmark_v1_0_/8863918](https://figshare.com/collections/46-Chain_Address_Format_Checksum_Memo_Validation_Test-Vector_Benchmark_v1_0_/8863918)
- **Mendeley Data (Elsevier) Dataset**: [https://data.mendeley.com/preview/r2xds86dtz](https://data.mendeley.com/preview/r2xds86dtz)

### Package Registries & Multi-Language SDKs
- **Go Package Registry (`pkg.go.dev`)**: [https://pkg.go.dev/github.com/mh185/multichain-memo-address-validator](https://pkg.go.dev/github.com/mh185/multichain-memo-address-validator)
- **RubyGems (`allswap_address_validator`)**: https://rubygems.org/gems/allswap_address_validator
- **Firefox Add-ons Theme (`allswap-cross-chain-defi-dark`)**: https://addons.mozilla.org/en-US/firefox/addon/allswap-cross-chain-defi-dark/


- **StackShare Tool & Architecture Discussion (`AllSwap`)**: https://stackshare.io/allswap/discussions
- **Podcast Addict Directory**: [AllSwap Multichain Address Validator & Security Podcast on Podcast Addict](https://podcastaddict.com/podcast/allswap-multichain-address-validator-security-podcast/7407797)
- **Spreaker Podcast (`spreaker.com`)**: [AllSwap Multichain Address Validator & Security Podcast](https://www.spreaker.com/podcast/allswap-multichain-address-validator-security-podcast--7630388)
- **Vim Online Script (`vim.org`)**: [allswap_address_validator.vim (script_id=6228)](https://www.vim.org/scripts/script.php?script_id=6228)


- **Notist Technical Presentation (noti.st)**: [Pre-Flight Security Across 46 Blockchains](https://noti.st/mh185/KDrkvt/pre-flight-security-across-46-blockchains-multi-chain-address-checksum-memo-validation)
- **AllSwap MCP & Address Validator Docs (Docusaurus)**: [https://mh185.github.io/allswap-mcp-docs/](https://mh185.github.io/allswap-mcp-docs/)
- **C++17 Header-Only Library (Bazel / vcpkg)**: [https://github.com/mh185/allswap-address-validator-cpp](https://github.com/mh185/allswap-address-validator-cpp)
- **OCaml Zero-Dependency Library (OPAM)**: [https://github.com/mh185/allswap-address-validator-ocaml](https://github.com/mh185/allswap-address-validator-ocaml)
- **Valibot Schema Integration**: [valibot/README.md](https://github.com/mh185/multichain-memo-address-validator/tree/main/valibot)


- **Yii2 PHP Extension (`yiiframework.com`)**: [yii2-allswap-address-validator](https://www.yiiframework.com/extension/yii2-allswap-address-validator) ([GitHub](https://github.com/mh185/yii2-allswap-address-validator))
- **Joomla 4/5/6 Security Module (`mod_allswap_validator`)**: [https://github.com/mh185/joomla-allswap-address-validator](https://github.com/mh185/joomla-allswap-address-validator)




## Ecosystem Mirrors, Guides & Developer Resources (Tier-2 Index Hub)

Reference mirrors, interactive guides, package registries, and community resources covering AllSwap's 46+ blockchain address/memo validator (`https://allswap.io/tools/address-validator`), OpenAPI 3.1 spec, and `@allswapio/mcp-server` (`https://allswap.io/docs/mcp`):

### Documentation, Status & Static Mirrors
- [15h0ew.webmepage.com](https://15h0ew.webmepage.com/allswap-crosschain-swap-guide)
- [allswap-guide.framer.website](https://allswap-guide.framer.website/)
- [allswap-route-guide.lovable.app](https://allswap-route-guide.lovable.app/)
- [allswap-sol-usdc.carrd.co](https://allswap-sol-usdc.carrd.co/)
- [allswap-tron-usdt-guide.netlify.app](https://allswap-tron-usdt-guide.netlify.app/)
- [allswapio.neocities.org](https://allswapio.neocities.org/)
- [hackmd.io](https://hackmd.io/@allswap/rJ1PObi6Ml)
- [allswap-partner-api-v2.apidog.io](https://allswap-partner-api-v2.apidog.io)
- [allswap-3.gitbook.io](https://allswap-3.gitbook.io/allswap-docs/)
- [allswapio.tawk.help](https://allswapio.tawk.help/article/46-chain-address-validation-memotag-faq-how-to-avoid-lost-cross-chain-swaps)
- [allswap.webflow.io](https://allswap.webflow.io/)
- [allswap-mcp-docs-752b88.gitlab.io](https://allswap-mcp-docs-752b88.gitlab.io/)
- [allswap.instatus.com](https://allswap.instatus.com/)
- [allswap.8b.io](https://allswap.8b.io/)
- [allswap.nicepage.io](https://allswap.nicepage.io/)
- [buildwithfern.com](https://buildwithfern.com/agent-score/company/allswap-io-docs-openapi-json)

### Technical Guides & Security Articles
- [allswap-bridge.blogspot.com](https://allswap-bridge.blogspot.com/2026/11/how-to-swap-sol-to-usdc-on-allswap.html)
- [allswapio.substack.com](https://allswapio.substack.com/p/the-2026-cross-chain-stablecoin-playbook)
- [hive.blog](https://hive.blog/@allswap/)
- [odysee.com](https://odysee.com/allswap-no-kyc-cross-chain-crypto-swaps:f0bf1ee32a)
- [patreon.com](https://www.patreon.com/allswapio/posts/allswap-cross-46-176230185)
- [velog.io](https://velog.io/@yaobawu66/about)
- [viblo.asia](https://viblo.asia/p/building-agent-safe-cross-chain-workflows-with-atallswapiomcp-server-openapi-31-and-46-chain-address-validation-ZjJYWOQzVOE)
- [zybuluo.com](https://zybuluo.com/note/2673250)
- [posteezy.com](https://posteezy.com/allswap-cross-chain-routing-across-46-blockchains-multi-chain-address-validation-and-mcp)
- [allswap.tistory.com](https://allswap.tistory.com/1)
- [app.santiment.net](https://app.santiment.net/insights/read/multi-chain-address-amp-memo-validation-across-46-blockchains-eliminating-cross-chain-routing-failures-11394)
- [maily.so](https://maily.so/allswap/posts/g1o409glzve)
- [devdojo.com](https://devdojo.com/user/yaobawu66)
- [overclockers.ru](https://overclockers.ru/blog/yaobawu66/show/269353/Proverka-kriptoadresov-i-Memo-v-46-blokchejnah-pered-krosschejn-obmenom)

### Package Registries, AI/MCP Skills & Dev Directories
- [yarnpkg.com](https://yarnpkg.com/package?name=allswap-crosschain-validator)
- [npmx.dev](https://npmx.dev/package/allswap-crosschain-validator)
- [hub.docker.com](https://hub.docker.com/r/yaobawu/allswap-mcp-server)
- [codeberg.org](https://codeberg.org/allswapio/multichain-memo-address-validator)
- [launchpad.net](https://launchpad.net/multichain-memo-address-validator)
- [clawhub.ai](https://clawhub.ai/mh185/skills/multichain-memo-address-validator)
- [rapidapi.com](https://rapidapi.com/%E5%8F%AD%E4%BC%8D%E5%B9%BA/api/allswap-partner-api-v2)
- [artifacthub.io](https://artifacthub.io/packages/opa/allswap-address-validator/multichain-memo-address-validator)
- [deepwiki.com](https://deepwiki.com/mh185/multichain-memo-address-validator)
- [openhub.net](https://openhub.net/p/multichain-memo-address-validator)
- [npmmirror.com](https://npmmirror.com/package/allswap-crosschain-validator)
- [codesandbox.io](https://codesandbox.io/p/sandbox/github/mh185/multichain-memo-address-validator)
- [jitpack.io](https://jitpack.io/#mh185/multichain-memo-address-validator)
- [npmtrends.com](https://www.npmtrends.com/allswap-crosschain-validator)
- [dorahacks.io](https://dorahacks.io/build/51944)
- [skillhub.360.com](https://skillhub.360.com/skills/mh185/multichain-memo-address-validator)
- [saashub.com](https://www.saashub.com/allswap-address-validator)
- [uneed.best](https://www.uneed.best/tool/allswap-address-validator)
- [superteam.fun](https://superteam.fun/earn/s/allswapvalidator)
- [vim.org](https://www.vim.org/scripts/script.php?script_id=6228)
- [swarms.world](https://swarms.world/agent/fd34e08f-7588-40f2-8eb3-c4939bb8291c)
- [app.unpkg.com](https://app.unpkg.com/@allswapio/mcp-server@1.0.2)
- [futuramo.com](https://futuramo.com/submissions/6064c3af-28fd-4c52-9c78-bf8ab7716c7f)
- [code.antopie.org](https://code.antopie.org/yaobawu66/multichain-memo-address-validator)
- [datascienceportfol.io](https://www.datascienceportfol.io/yaobawu66/projects/0)

### Community Profiles, Curated Boards & Podcasts
- [bit.ly](https://bit.ly/m/allswapio)
- [bsky.app](https://bsky.app/profile/yaobawu66.bsky.social/post/3n26ky4k7gf2t)
- [dune.com](https://dune.com/allswapio)
- [himalayas.app](https://himalayas.app/companies/allswap)
- [lessons.drawspace.com](https://lessons.drawspace.com/profile/434475/allswapio)
- [linktr.ee](https://linktr.ee/yaobawu66)
- [mastodon.social](https://mastodon.social/@allswapio/117641275255005637)
- [podchaser.com](https://www.podchaser.com/users/yaobawu66)
- [tunein.com](https://tunein.com/radio/AllSwap-Multichain-Address-Validator--Security-Podcast-p4876538/)
- [e27.co](https://e27.co/startups/allswap/)
- [papaly.com](https://papaly.com/yaobawu66/bMsqE/Web3-Cross-Chain-Dev-Security)
- [brand.page](https://brand.page/allswap)
- [b.hatena.ne.jp](https://b.hatena.ne.jp/yaobawu66/)
- [mez.ink](https://mez.ink/allswap)
- [joy.link](https://joy.link/allswap)
- [testimonial.to](https://testimonial.to/allswap)
- [linkcentre.com](https://www.linkcentre.com/profile/yaobawu66/)
- [hipolink.net](https://hipolink.net/allswap)
- [creww.me](https://creww.me/ja/startup/allswap)
- [linkgoods.com](https://linkgoods.com/allswap)
- [taikai.network](https://taikai.network/en/yaobawu66)
- [caldeiraodebolsa.jornaldenegocios.pt](https://caldeiraodebolsa.jornaldenegocios.pt/memberlist.php?mode=viewprofile&u=214774)
- [fabble.cc](https://fabble.cc/yaobawu66/allswap)
- [testimonial.to](https://testimonial.to/allswap/all)
