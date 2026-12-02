
- **Superteam Earn Sponsor Profile**: [AllSwap Address Validator on Superteam Earn](https://superteam.fun/earn/s/allswapvalidator)# multichain-memo-address-validator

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
