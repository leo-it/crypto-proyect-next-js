// Configuración del proyecto MyMultiWallet
export const APP_CONFIG = {
  name: 'MyMultiWallet',
  version: '1.0.0',
  description: 'Dashboard de Finanzas y Crypto en un solo lugar',
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
    timeout: 10000,
  },
  features: {
    auth: true,
    dashboard: true,
    wallets: true,
    transactions: true,
    analytics: true,
    settings: true,
  },
} as const;

// Tipos de wallets soportados
export const WALLET_TYPES = {
  BANK: 'bank',
  CRYPTO: 'crypto',
  INVESTMENT: 'investment',
  NFT: 'nft',
} as const;

// Estados de transacciones
export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
} as const; 