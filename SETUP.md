# 🚀 Configuración de MyMultiWallet

## 📋 Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto con el siguiente contenido:

```bash
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:4000

# Environment
NODE_ENV=development

# App Configuration
NEXT_PUBLIC_APP_NAME=MyMultiWallet
NEXT_PUBLIC_APP_VERSION=1.0.0
```

## 🏗️ Estructura de Carpetas Implementada

```
src/
├── services/           # Servicios para conectar con el backend
│   ├── api/           # Cliente HTTP base
│   ├── auth/          # Servicio de autenticación
│   ├── wallets/       # Servicio de wallets
│   ├── transactions/  # Servicio de transacciones
│   └── analytics/     # Servicio de analytics
├── shared/
│   ├── stores/        # Stores globales con Zustand
│   │   ├── authStore.ts
│   │   ├── walletStore.ts
│   │   └── transactionStore.ts
│   └── hooks/         # Hooks personalizados
│       └── useFormValidation.ts
└── config/
    └── env.ts         # Configuración centralizada
```

## 📦 Dependencias Instaladas

### Manejo de Formularios
- **React Hook Form**: Para manejo eficiente de formularios
- **Zod**: Para validación de esquemas

### Estado Global
- **Zustand**: Para manejo de estado global con persistencia

### Gráficos y UI
- **Recharts**: Para gráficos y visualizaciones
- **Lucide React**: Para iconos modernos

## 🔧 Servicios Implementados

### 1. Cliente API (`src/services/api/client.ts`)
- Cliente HTTP base con interceptores
- Manejo automático de tokens de autenticación
- Métodos GET, POST, PUT, DELETE, PATCH

### 2. Servicio de Autenticación (`src/services/auth/authService.ts`)
- Login/Logout
- Registro de usuarios
- Refresh de tokens
- Gestión de perfiles

### 3. Servicio de Wallets (`src/services/wallets/walletService.ts`)
- CRUD de wallets
- Consulta de balances
- Historial de transacciones

### 4. Servicio de Transacciones (`src/services/transactions/transactionService.ts`)
- CRUD de transacciones
- Filtros avanzados
- Estado de transacciones

### 5. Servicio de Analytics (`src/services/analytics/analyticsService.ts`)
- Estadísticas del dashboard
- Rendimiento del portafolio
- Historial de precios
- Datos de mercado

## 🗃️ Stores Globales

### 1. Auth Store (`src/shared/stores/authStore.ts`)
- Estado de autenticación
- Información del usuario
- Persistencia en localStorage

### 2. Wallet Store (`src/shared/stores/walletStore.ts`)
- Lista de wallets
- Wallet seleccionada
- Estado de carga y errores

### 3. Transaction Store (`src/shared/stores/transactionStore.ts`)
- Lista de transacciones
- Transacción seleccionada
- Estado de carga y errores

## 🎯 Hooks de Formularios

### 1. `useLoginForm()`
- Validación de email y contraseña
- Esquema Zod integrado

### 2. `useRegisterForm()`
- Validación completa de registro
- Confirmación de contraseña
- Términos y condiciones

### 3. `useWalletForm()`
- Validación de datos de wallet
- Tipos de criptomonedas soportados

### 4. `useTransactionForm()`
- Validación de transacciones
- Campos obligatorios y opcionales

## 🚀 Uso de los Servicios

### Ejemplo de Login
```typescript
import { authService } from '@/services';
import { useAuthStore } from '@/shared/stores';

const { login } = useAuthStore();

const handleLogin = async (credentials: LoginCredentials) => {
  try {
    const response = await authService.login(credentials);
    login(response.user);
  } catch (error) {
    console.error('Error de login:', error);
  }
};
```

### Ejemplo de Crear Wallet
```typescript
import { walletService } from '@/services';
import { useWalletStore } from '@/shared/stores';

const { addWallet } = useWalletStore();

const handleCreateWallet = async (walletData: CreateWalletData) => {
  try {
    const newWallet = await walletService.createWallet(walletData);
    addWallet(newWallet);
  } catch (error) {
    console.error('Error al crear wallet:', error);
  }
};
```

## 🔒 Seguridad

- Tokens JWT almacenados en localStorage
- Headers de autorización automáticos
- Refresh automático de tokens
- Manejo de errores de autenticación

## 📱 Características del Frontend

- ✅ Sistema de autenticación completo
- ✅ Gestión de wallets
- ✅ Historial de transacciones
- ✅ Analytics y gráficos
- ✅ Formularios validados
- ✅ Estado global persistente
- ✅ Diseño responsive
- ✅ Navegación intuitiva

## 🎨 Próximos Pasos

1. **Implementar el backend** en el puerto 4000
2. **Conectar los servicios** con la API real
3. **Agregar más validaciones** según necesidades
4. **Implementar tests** unitarios y de integración
5. **Optimizar el rendimiento** con lazy loading
6. **Agregar PWA** capabilities

---

¡Tu frontend está listo para conectar con el backend! 🎉 