# 🚀 MyMultiWallet

> **La plataforma líder en gestión de múltiples wallets y transacciones financieras para LATAM**

[![Next.js](https://img.shields.io/badge/Next.js-15.4.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)

## 📋 Descripción

MyMultiWallet es una plataforma web moderna construida con Next.js que permite a usuarios y empresas en LATAM gestionar múltiples wallets, realizar seguimiento de transacciones, analizar datos financieros y configurar preferencias personalizadas. Inspirada en las mejores prácticas de plataformas líderes como [Ripio](https://www.ripio.com/), nuestra aplicación está diseñada con una arquitectura escalable y modular, siguiendo las mejores prácticas de desarrollo para el mercado latinoamericano.

## ✨ Características Principales

### 🔐 **Autenticación y Seguridad**
- Sistema de login y registro seguro con 2FA/MFA
- Gestión de sesiones de usuario
- Protección de rutas privadas
- Cumplimiento con regulaciones LATAM

### 💰 **Gestión de Wallets**
- Crear y gestionar múltiples wallets
- Soporte para criptomonedas populares (BTC, ETH, USDT, WLD)
- Balance en tiempo real con cotizaciones del mercado
- Historial completo de transacciones
- Integración con APIs de precios en tiempo real

### 📊 **Analytics y Reportes**
- Gráficos interactivos de rendimiento
- Análisis de gastos e ingresos por categorías
- Dashboard personalizable con widgets
- Exportación de reportes en múltiples formatos
- Comparativas entre wallets y monedas

### 🚀 **DeFi y Rendimientos**
- Conexión a protocolos DeFi
- Generación de rendimientos automáticos
- Staking y yield farming
- Gestión de stablecoins con rendimientos diarios

### 💳 **Pagos y Transacciones**
- Envío y recepción de criptomonedas
- Pagos P2P con datos en tiempo real
- Integración con sistemas de pago tradicionales
- Historial detallado de operaciones

### ⚙️ **Configuración y Personalización**
- Ajustes de perfil de usuario
- Preferencias de notificaciones
- Temas personalizables (claro/oscuro)
- Configuración de seguridad avanzada
- Soporte multiidioma (Español, Portugués, Inglés)

## 🛠️ Tecnologías Utilizadas

- **Frontend Framework**: [Next.js 15](https://nextjs.org/) con App Router
- **Lenguaje**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: Componentes personalizados + Radix UI
- **Estado**: Hooks de React (Zustand en desarrollo)
- **Charts**: Recharts para gráficos interactivos
- **Linting**: ESLint con configuración Next.js
- **APIs**: Integración con exchanges y servicios cripto

## 🚀 Instalación

### Prerrequisitos
- Node.js 18.0 o superior
- npm o yarn
- Conocimientos básicos de criptomonedas

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd practica
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env.local
   # Editar .env.local con tus configuraciones
   ```

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:4001
   ```

## 📁 Estructura del Proyecto

```
src/
├── app/                          # App Router de Next.js 15+
│   ├── (auth)/                  # Rutas de autenticación
│   │   ├── login/               # Página de login
│   │   └── register/            # Página de registro
│   ├── (dashboard)/             # Rutas del dashboard
│   │   ├── analytics/           # Página de analytics
│   │   ├── dashboard/           # Dashboard principal
│   │   ├── settings/            # Configuraciones
│   │   ├── trading/             # Trading P2P
│   │   ├── transactions/        # Transacciones
│   │   └── wallets/             # Gestión de wallets
│   └── (marketing)/             # Rutas de marketing
├── features/                     # Organización por características
│   ├── auth/                    # Autenticación y seguridad
│   ├── dashboard/               # Dashboard principal
│   ├── wallets/                 # Gestión de wallets
│   ├── transactions/            # Transacciones y pagos
│   ├── analytics/               # Analytics y reportes
│   ├── defi/                    # Integración DeFi
│   └── settings/                # Configuraciones
├── shared/                      # Recursos compartidos
│   ├── components/              # Componentes reutilizables
│   ├── hooks/                   # Custom hooks
│   ├── types/                   # Types de TypeScript
│   └── utils/                   # Utilidades
└── config/                      # Configuraciones del proyecto
```

## 🎯 Scripts Disponibles

- `npm run dev` - Ejecuta el servidor de desarrollo en el puerto 4001
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción en el puerto 4001
- `npm run lint` - Ejecuta el linter para verificar el código
- `npm run test` - Ejecuta las pruebas (en desarrollo)

## 🔧 Configuración

### Variables de Entorno
Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Configuración de la aplicación
NEXT_PUBLIC_APP_NAME=MyMultiWallet
NEXT_PUBLIC_APP_URL=http://localhost:4001

# APIs de criptomonedas
NEXT_PUBLIC_COINGECKO_API_URL=https://api.coingecko.com/api/v3
NEXT_PUBLIC_BINANCE_API_URL=https://api.binance.com/api/v3

# Configuración de la base de datos (futuro)
DATABASE_URL=your_database_url_here

# Configuración de autenticación (futuro)
JWT_SECRET=your_jwt_secret_here
NEXTAUTH_SECRET=your_nextauth_secret_here

# Servicios externos
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_key_here
NEXT_PUBLIC_INFURA_API_KEY=your_infura_key_here
```

## 📱 Características del Dashboard

### **Vista General**
- Resumen de balances de todas las wallets
- Gráficos de rendimiento en tiempo real
- Últimas transacciones con estado
- Notificaciones importantes y alertas
- Widget de cotizaciones principales

### **Gestión de Wallets**
- Crear nuevas wallets con múltiples monedas
- Editar información existente
- Ver historial completo de transacciones
- Configurar alertas de balance
- Backup y recuperación de wallets

### **Analytics Avanzados**
- Gráficos de gastos vs ingresos por período
- Análisis por categorías y monedas
- Tendencias temporales y predicciones
- Comparativas entre wallets
- Reportes exportables en PDF/Excel

### **Trading y DeFi**
- Interfaz de trading P2P
- Conexión a protocolos DeFi
- Gestión de staking y yield farming
- Integración con DEXs populares

## 🚧 Estado del Desarrollo

### ✅ **Completado**
- [x] Estructura del proyecto
- [x] Configuración de Next.js 15
- [x] Setup de TypeScript
- [x] Configuración de Tailwind CSS
- [x] Arquitectura de carpetas
- [x] Páginas base del dashboard
- [x] Sistema de rutas con grupos

### 🔄 **En Desarrollo**
- [ ] Componentes UI base
- [ ] Sistema de autenticación
- [ ] Dashboard principal
- [ ] Gestión de wallets
- [ ] Sistema de transacciones
- [ ] Integración con APIs de cripto

### 📋 **Próximas Funcionalidades**
- [ ] Backend con NestJS
- [ ] Base de datos PostgreSQL
- [ ] API REST completa
- [ ] Integración con exchanges (Binance, Coinbase)
- [ ] Soporte para NFTs y tokens ERC-20
- [ ] Aplicación móvil React Native
- [ ] Notificaciones push
- [ ] Wallet Web3 para dApps

## 🌍 **Enfoque LATAM**

Siguiendo el ejemplo de [Ripio](https://www.ripio.com/), nuestro proyecto está diseñado específicamente para el mercado latinoamericano:

- **Multiidioma**: Soporte completo para Español, Portugués e Inglés
- **Regulaciones**: Cumplimiento con normativas locales (CNV, BCRA, etc.)
- **Pagos**: Integración con sistemas de pago locales
- **Educación**: Contenido educativo sobre criptomonedas
- **Soporte**: Atención al cliente en idiomas locales

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### **Áreas de Contribución Prioritarias**
- Componentes UI para el dashboard
- Integración con APIs de criptomonedas
- Sistema de autenticación
- Gráficos y visualizaciones
- Tests y documentación

## 📝 Convenciones de Código

- **Naming**: PascalCase para componentes, camelCase para funciones
- **Imports**: Usar alias `@/*` para imports absolutos
- **Types**: Interfaces con prefijo `I` (ej: `IUser`)
- **Archivos**: kebab-case para nombres de archivos
- **Commits**: Usar mensajes descriptivos en español
- **Documentación**: Comentarios en español para el mercado LATAM

## 🐛 Reportar Bugs

Si encuentras algún bug, por favor:

1. Revisa si ya existe un issue similar
2. Crea un nuevo issue con:
   - Descripción detallada del problema
   - Pasos para reproducir
   - Comportamiento esperado vs actual
   - Información del sistema y navegador

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores

- **Tu Nombre** - *Desarrollo inicial* - [TuUsuario](https://github.com/TuUsuario)

## 🙏 Agradecimientos

- [Ripio](https://www.ripio.com/) por inspirar la visión del proyecto
- [Next.js](https://nextjs.org/) por el framework increíble
- [Tailwind CSS](https://tailwindcss.com/) por el sistema de diseño
- [Vercel](https://vercel.com/) por la plataforma de deployment
- Comunidad cripto de LATAM por el apoyo continuo

## 📞 Contacto

- **Email**: tu-email@ejemplo.com
- **GitHub**: [@TuUsuario](https://github.com/TuUsuario)
- **LinkedIn**: [Tu Perfil](https://linkedin.com/in/tuperfil)
- **Discord**: [Servidor de la Comunidad](https://discord.gg/tuservidor)

---

⭐ **Si este proyecto te gusta, ¡dale una estrella!**

> **"Impulsando a usuarios y empresas en LATAM a alcanzar la mayor adopción de criptomonedas del mundo."** - Inspirado en la misión de Ripio
#   c r y p t o - p r o y e c t - n e x t - j s  
 