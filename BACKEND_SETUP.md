# Configuración del Backend - MyMultiWallet

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Backend corriendo en `http://localhost:4000` (o la URL que configures)

## 🚀 Configuración Rápida

### 1. Crear archivo `.env.local`

Crea el archivo `.env.local` en la raíz del proyecto con el siguiente contenido:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_API_TIMEOUT=10000

# App Configuration
NEXT_PUBLIC_APP_NAME=MyMultiWallet
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_APP_ENVIRONMENT=development

# Features
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_TRADING=true
NEXT_PUBLIC_ENABLE_STAKING=true

# Authentication
NEXT_PUBLIC_AUTH_TOKEN_KEY=authToken
NEXT_PUBLIC_REFRESH_TOKEN_KEY=refreshToken
```

### 2. Verificar que el backend esté corriendo

```bash
# Verificar que el backend responda
curl http://localhost:4000/health
```

### 3. Instalar dependencias y ejecutar

```bash
npm install
npm run dev
```

## 🔧 Configuración Detallada

### Variables de Entorno

| Variable | Descripción | Valor por Defecto |
|----------|-------------|-------------------|
| `NEXT_PUBLIC_API_URL` | URL del backend | `http://localhost:4000` |
| `NEXT_PUBLIC_API_TIMEOUT` | Timeout de las peticiones (ms) | `10000` |
| `NEXT_PUBLIC_APP_NAME` | Nombre de la aplicación | `MyMultiWallet` |
| `NEXT_PUBLIC_APP_VERSION` | Versión de la aplicación | `1.0.0` |
| `NEXT_PUBLIC_APP_ENVIRONMENT` | Entorno de ejecución | `development` |

### Endpoints del Backend

La aplicación espera que el backend tenga los siguientes endpoints:

#### Autenticación
- `POST /auth/login` - Iniciar sesión
- `POST /auth/register` - Registrar usuario
- `POST /auth/logout` - Cerrar sesión
- `POST /auth/refresh` - Refrescar token
- `GET /auth/profile` - Obtener perfil del usuario
- `PUT /auth/profile` - Actualizar perfil
- `POST /auth/change-password` - Cambiar contraseña

#### Wallets
- `GET /wallets` - Listar wallets
- `POST /wallets` - Crear wallet
- `GET /wallets/:id` - Obtener wallet específica
- `PUT /wallets/:id` - Actualizar wallet
- `DELETE /wallets/:id` - Eliminar wallet
- `GET /wallets/:id/balance` - Obtener balance
- `GET /wallets/:id/transactions` - Obtener transacciones

#### Transacciones
- `GET /transactions` - Listar transacciones
- `POST /transactions` - Crear transacción
- `GET /transactions/:id` - Obtener transacción
- `PUT /transactions/:id` - Actualizar transacción
- `POST /transactions/:id/cancel` - Cancelar transacción
- `POST /transactions/:id/confirm` - Confirmar transacción

#### Analytics
- `GET /analytics/dashboard` - Datos del dashboard
- `GET /analytics/portfolio` - Datos del portfolio
- `GET /analytics/performance` - Datos de rendimiento
- `GET /analytics/charts` - Datos para gráficos
- `GET /analytics/reports` - Reportes

## 🔐 Autenticación

### Flujo de Autenticación

1. **Login**: Usuario envía credenciales → Backend valida → Retorna token JWT
2. **Requests**: Cliente incluye token en header `Authorization: Bearer <token>`
3. **Refresh**: Token expirado → Cliente solicita refresh → Nuevo token
4. **Logout**: Cliente envía logout → Backend invalida token

### Headers de Autenticación

```typescript
// Ejemplo de header de autorización
{
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Manejo de Errores

- **401 Unauthorized**: Token inválido o expirado
- **403 Forbidden**: Usuario no tiene permisos
- **404 Not Found**: Recurso no encontrado
- **422 Unprocessable Entity**: Datos de entrada inválidos
- **500 Internal Server Error**: Error del servidor

## 📊 Estructura de Datos

### Usuario
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Wallet
```typescript
interface Wallet {
  id: string;
  name: string;
  type: 'bitcoin' | 'ethereum' | 'usdt' | 'worldcoin';
  address: string;
  balance: number;
  currency: string;
  icon: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Transacción
```typescript
interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'swap' | 'stake';
  fromWalletId: string;
  toWalletId?: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  hash?: string;
  fee: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🧪 Testing

### Verificar Conexión

```bash
# Verificar que la API responda
curl -X GET http://localhost:4000/health

# Verificar autenticación (si tienes un usuario de prueba)
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Datos de Prueba

Si no tienes datos en el backend, puedes crear usuarios de prueba:

```json
{
  "name": "Usuario Prueba",
  "email": "test@example.com",
  "password": "password123"
}
```

## 🚨 Troubleshooting

### Problemas Comunes

1. **CORS Error**: Asegúrate de que el backend permita requests desde `http://localhost:3000`
2. **Connection Refused**: Verifica que el backend esté corriendo en el puerto correcto
3. **401 Unauthorized**: Verifica que el token se esté enviando correctamente
4. **500 Internal Server Error**: Revisa los logs del backend

### Logs de Debug

Para activar logs de debug, agrega en tu `.env.local`:

```bash
NEXT_PUBLIC_DEBUG=true
```

### Verificar Configuración

La aplicación valida automáticamente la configuración del backend. Revisa la consola del navegador para ver warnings o errores.

## 📚 Recursos Adicionales

- [Documentación de Next.js](https://nextjs.org/docs)
- [Zustand para manejo de estado](https://github.com/pmndrs/zustand)
- [React Query para cache y sincronización](https://tanstack.com/query)

## 🤝 Contribución

Si encuentras problemas o quieres mejorar la integración:

1. Revisa los issues existentes
2. Crea un nuevo issue con detalles del problema
3. Propón mejoras en un pull request

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración del backend. 