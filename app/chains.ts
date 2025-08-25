import { Chain } from 'wagmi'

export const shardeumUnstablenet: Chain = {
  id: 8080,
  name: 'Shardeum Unstablenet',
  network: 'shardeum-unstablenet',
  nativeCurrency: {
    decimals: 18,
    name: 'Shardeum',
    symbol: 'SHM',
  },
  rpcUrls: {
    default: { http: ['https://api-unstable.shardeum.org'] },
    public: { http: ['https://api-unstable.shardeum.org'] },
  },
  blockExplorers: {
    default: { name: 'Shardeum Explorer', url: 'https://explorer-unstable.shardeum.org/' },
  },
  testnet: true,
} 