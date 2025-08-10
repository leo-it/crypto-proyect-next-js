// Configuración de variables de entorno para MyMultiWallet

export const env = {
  // API Configuration
  API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  API_TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000'),
  
  // App Configuration
  APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || 'MyMultiWallet',
  APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
  APP_ENVIRONMENT: process.env.NEXT_PUBLIC_APP_ENVIRONMENT || 'development',
  
  // Features
  ENABLE_ANALYTICS: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true',
  ENABLE_TRADING: process.env.NEXT_PUBLIC_ENABLE_TRADING === 'true',
  ENABLE_STAKING: process.env.NEXT_PUBLIC_ENABLE_STAKING === 'true',
  
  // Authentication
  AUTH_TOKEN_KEY: process.env.NEXT_PUBLIC_AUTH_TOKEN_KEY || 'authToken',
  REFRESH_TOKEN_KEY: process.env.NEXT_PUBLIC_REFRESH_TOKEN_KEY || 'refreshToken',
  
  // Development
  IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
  IS_PRODUCTION: process.env.NODE_ENV === 'production',
  IS_TEST: process.env.NODE_ENV === 'test',
} as const;

// Validación de variables de entorno requeridas
export const validateEnv = () => {
  const requiredVars = ['NEXT_PUBLIC_API_URL'];
  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.warn(`⚠️  Variables de entorno faltantes: ${missingVars.join(', ')}`);
    console.warn('Usando valores por defecto...');
  }
  
  return env;
};

// Configuración por defecto para desarrollo
export const getDefaultConfig = () => {
  if (env.IS_DEVELOPMENT) {
    return {
      ...env,
      API_URL: 'http://localhost:4000',
      ENABLE_ANALYTICS: true,
      ENABLE_TRADING: true,
      ENABLE_STAKING: true,
    };
  }
  
  return env;
};

export default env; 