# AllSwap Multichain Address Validator — Valibot Schemas

Pre-flight [Valibot](https://valibot.dev/) validation schemas for cryptocurrency wallet addresses and mandatory custodial Memo / Destination Tag enforcement across EVM, Solana, Bitcoin, XRP, Stellar, Cosmos, TON, Hedera, and EOS.

- Live Address Validator: https://allswap.io/tools/address-validator
- AllSwap Cross-Chain Router: https://allswap.io/
- Documentation: https://allswap.io/docs
- X / Twitter: https://x.com/allswapio

## Usage

```ts
import * as v from 'valibot';
import { DestinationSchema } from './index';

const parsed = v.parse(DestinationSchema, {
  chain: 'XRP',
  address: 'rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh',
  memo: '104928173',
  isCustodialExchange: true,
});
```
