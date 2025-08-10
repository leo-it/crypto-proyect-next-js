// Configuración del backend para MyMultiWallet

import { env } from './env';

export const backendConfig = {
  // URLs base
  baseURL: env.API_URL,
  timeout: env.API_TIMEOUT,
  
  // Endpoints de autenticación
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    profile: '/auth/profile',
    changePassword: '/auth/change-password',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },
  
  // Endpoints de wallets
  wallets: {
    list: '/wallets',
    create: '/wallets',
    get: (id: string) => `/wallets/${id}`,
    update: (id: string) => `/wallets/${id}`,
    delete: (id: string) => `/wallets/${id}`,
    balance: (id: string) => `/wallets/${id}/balance`,
    transactions: (id: string) => `/wallets/${id}/transactions`,
  },
  
  // Endpoints de transacciones
  transactions: {
    list: '/transactions',
    create: '/transactions',
    get: (id: string) => `/transactions/${id}`,
    update: (id: string) => `/transactions/${id}`,
    cancel: (id: string) => `/transactions/${id}/cancel`,
    confirm: (id: string) => `/transactions/${id}/confirm`,
  },
  
  // Endpoints de analytics
  analytics: {
    dashboard: '/analytics/dashboard',
    portfolio: '/analytics/portfolio',
    performance: '/analytics/performance',
    charts: '/analytics/charts',
    reports: '/analytics/reports',
  },
  
  // Endpoints de trading (futuro)
  trading: {
    markets: '/trading/markets',
    orders: '/trading/orders',
    positions: '/trading/positions',
    history: '/trading/history',
  },
  
  // Endpoints de staking (futuro)
  staking: {
    pools: '/staking/pools',
    positions: '/staking/positions',
    rewards: '/staking/rewards',
    history: '/staking/history',
  },
  
  // Headers por defecto
  defaultHeaders: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': `${env.APP_NAME}/${env.APP_VERSION}`,
  },
  
  // Configuración de reintentos
  retry: {
    maxRetries: 3,
    retryDelay: 1000,
    retryStatusCodes: [408, 429, 500, 502, 503, 504],
  },
  
  // Configuración de caché
  cache: {
    enabled: true,
    ttl: 5 * 60 * 1000, // 5 minutos
    maxSize: 100,
  },
} as const;

// Tipos para la configuración
export type BackendEndpoint = string;
export type BackendConfig = typeof backendConfig;

// Función para construir URLs completas
export const buildURL = (endpoint: string): string => {
  return `${backendConfig.baseURL}${endpoint}`;
};

// Función para validar la configuración del backend
export const validateBackendConfig = (): boolean => {
  try {
    const url = new URL(backendConfig.baseURL);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    console.error('❌ URL del backend inválida:', backendConfig.baseURL);
    return false;
  }
};

export default backendConfig; 