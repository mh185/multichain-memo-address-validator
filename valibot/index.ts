import * as v from 'valibot';

export const EVM_ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;
export const SOLANA_ADDRESS_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
export const BITCOIN_ADDRESS_RE = /^(?:[13][a-km-zA-HJ-NP-Z1-9]{25,34}|bc1[ac-hj-np-z02-9]{11,71})$/;
export const XRP_ADDRESS_RE = /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/;
export const STELLAR_ADDRESS_RE = /^G[A-Z2-7]{55}$/;
export const TRON_ADDRESS_RE = /^T[1-9A-HJ-NP-Za-km-z]{33}$/;

export const MEMO_REQUIRED_CHAINS = new Set(['XRP', 'XLM', 'ATOM', 'TON', 'HBAR', 'EOS']);

export const EvmAddressSchema = v.pipe(
  v.string(),
  v.trim(),
  v.regex(EVM_ADDRESS_RE, 'Invalid EVM 0x address format')
);

export const SolanaAddressSchema = v.pipe(
  v.string(),
  v.trim(),
  v.regex(SOLANA_ADDRESS_RE, 'Invalid Solana Base58 address')
);

export const BitcoinAddressSchema = v.pipe(
  v.string(),
  v.trim(),
  v.regex(BITCOIN_ADDRESS_RE, 'Invalid Bitcoin legacy/SegWit address')
);

export const DestinationSchema = v.pipe(
  v.object({
    chain: v.string(),
    address: v.pipe(v.string(), v.trim(), v.minLength(10)),
    memo: v.optional(v.string()),
    isCustodialExchange: v.optional(v.boolean(), false),
  }),
  v.check(
    (input) => !input.isCustodialExchange || !MEMO_REQUIRED_CHAINS.has(input.chain.toUpperCase()) || Boolean(input.memo && input.memo.trim().length > 0),
    'Custodial transfers on XRP, XLM, ATOM, TON, HBAR, or EOS require a non-empty Memo / Destination Tag'
  )
);
