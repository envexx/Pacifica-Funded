import nacl from 'tweetnacl';
import bs58 from 'bs58';

export function sortKeysRecursively(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(sortKeysRecursively);
  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj as object)
      .sort()
      .reduce((acc, key) => {
        (acc as Record<string, unknown>)[key] = sortKeysRecursively(
          (obj as Record<string, unknown>)[key]
        );
        return acc;
      }, {} as object);
  }
  return obj;
}

export function signPayload(
  payload: Record<string, unknown>,
  privateKeyBase58: string,
  walletAddress: string
): Record<string, unknown> {
  const sorted = sortKeysRecursively(payload) as Record<string, unknown>;
  const message = JSON.stringify(sorted);
  const privateKeyBytes = bs58.decode(privateKeyBase58);
  const messageBytes = new TextEncoder().encode(message);
  const signatureBytes = nacl.sign.detached(messageBytes, privateKeyBytes);
  const signature = bs58.encode(signatureBytes);

  const { type: _type, data, ...topLevel } = payload;
  const dataFields = (data as Record<string, unknown>) ?? {};

  return {
    account: walletAddress,
    agent_wallet: null,
    signature,
    ...topLevel,
    ...dataFields,
  };
}

export function builderCodeApprovalPayload(builderCode: string) {
  return {
    timestamp: Date.now(),
    expiry_window: 5000,
    type: 'approve_builder_code',
    data: { builder_code: builderCode, max_fee_rate: '0.001' },
  };
}

export function marketOrderPayload(params: {
  symbol: string;
  amount: string;
  side: 'bid' | 'ask';
  slippage_percent?: string;
  reduce_only?: boolean;
}) {
  return {
    timestamp: Date.now(),
    expiry_window: 30000,
    type: 'create_market_order',
    data: {
      symbol: params.symbol,
      amount: params.amount,
      side: params.side,
      slippage_percent: params.slippage_percent ?? '0.5',
      reduce_only: params.reduce_only ?? false,
      client_order_id: crypto.randomUUID(),
      builder_code: process.env.NEXT_PUBLIC_BUILDER_CODE!,
    },
  };
}

export function limitOrderPayload(params: {
  symbol: string;
  amount: string;
  side: 'bid' | 'ask';
  tick_level: number;
  tif?: 'gtc' | 'ioc' | 'fok';
  reduce_only?: boolean;
}) {
  return {
    timestamp: Date.now(),
    expiry_window: 30000,
    type: 'create_order',
    data: {
      symbol: params.symbol,
      amount: params.amount,
      side: params.side,
      tick_level: params.tick_level,
      tif: params.tif ?? 'gtc',
      reduce_only: params.reduce_only ?? false,
      client_order_id: crypto.randomUUID(),
      builder_code: process.env.NEXT_PUBLIC_BUILDER_CODE!,
    },
  };
}

export function cancelOrderPayload(orderId: number) {
  return {
    timestamp: Date.now(),
    expiry_window: 30000,
    type: 'cancel_order',
    data: { order_id: orderId },
  };
}
