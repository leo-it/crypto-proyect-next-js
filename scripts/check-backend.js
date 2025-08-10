#!/usr/bin/env node

/**
 * Script para verificar la conectividad con el backend
 * Uso: node scripts/check-backend.js
 */

const https = require('https');
const http = require('http');
const { URL } = require('url');

// Colores para la consola
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

// Función para imprimir con colores
function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// Función para hacer request HTTP/HTTPS
function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === 'https:';
    const client = isHttps ? https : http;
    
    const requestOptions = {
      hostname: urlObj.hostname,
      port: urlObj.port || (isHttps ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: options.method || 'GET',
      headers: {
        'User-Agent': 'MyMultiWallet-Backend-Checker/1.0.0',
        ...options.headers,
      },
      timeout: options.timeout || 5000,
    };

    const req = client.request(requestOptions, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: data,
        });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    if (options.body) {
      req.write(options.body);
    }

    req.end();
  });
}

// Función para verificar endpoint
async function checkEndpoint(url, description, expectedStatus = 200) {
  try {
    log(`\n🔍 Verificando: ${description}`, 'blue');
    log(`   URL: ${url}`, 'cyan');
    
    const response = await makeRequest(url);
    
    if (response.statusCode === expectedStatus) {
      log(`   ✅ Status: ${response.statusCode}`, 'green');
      return true;
    } else {
      log(`   ⚠️  Status: ${response.statusCode} (esperado: ${expectedStatus})`, 'yellow');
      return false;
    }
  } catch (error) {
    log(`   ❌ Error: ${error.message}`, 'red');
    return false;
  }
}

// Función para verificar autenticación
async function checkAuth(baseUrl) {
  try {
    log(`\n🔐 Verificando autenticación...`, 'blue');
    
    // Intentar login con credenciales de prueba
    const loginData = {
      email: 'test@example.com',
      password: 'password123'
    };
    
    const response = await makeRequest(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData),
    });
    
    if (response.statusCode === 200) {
      log(`   ✅ Login exitoso`, 'green');
      try {
        const data = JSON.parse(response.data);
        if (data.token) {
          log(`   ✅ Token recibido`, 'green');
          return data.token;
        } else {
          log(`   ⚠️  No se recibió token`, 'yellow');
        }
      } catch (e) {
        log(`   ⚠️  Respuesta no es JSON válido`, 'yellow');
      }
    } else if (response.statusCode === 401) {
      log(`   ⚠️  Credenciales inválidas (esperado para usuario de prueba)`, 'yellow');
    } else {
      log(`   ⚠️  Status inesperado: ${response.statusCode}`, 'yellow');
    }
    
    return null;
  } catch (error) {
    log(`   ❌ Error en autenticación: ${error.message}`, 'red');
    return null;
  }
}

// Función principal
async function main() {
  log('\n🚀 MyMultiWallet - Verificador de Backend', 'bright');
  log('==========================================', 'bright');
  
  // Obtener URL del backend desde variables de entorno o usar default
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  
  log(`\n📋 Configuración:`, 'blue');
  log(`   Backend URL: ${backendUrl}`, 'cyan');
  log(`   Timeout: ${process.env.NEXT_PUBLIC_API_TIMEOUT || '10000'}ms`, 'cyan');
  
  // Verificar conectividad básica
  log(`\n🌐 Verificando conectividad básica...`, 'blue');
  
  const basicChecks = [
    { url: `${backendUrl}/health`, desc: 'Health Check', status: 200 },
    { url: `${backendUrl}/`, desc: 'Root Endpoint', status: 200 },
  ];
  
  let basicChecksPassed = 0;
  for (const check of basicChecks) {
    if (await checkEndpoint(check.url, check.desc, check.status)) {
      basicChecksPassed++;
    }
  }
  
  // Verificar endpoints de autenticación
  log(`\n🔑 Verificando endpoints de autenticación...`, 'blue');
  
  const authChecks = [
    { url: `${backendUrl}/auth/login`, desc: 'Login Endpoint', status: 405 }, // Method not allowed para GET
    { url: `${backendUrl}/auth/register`, desc: 'Register Endpoint', status: 405 },
  ];
  
  let authChecksPassed = 0;
  for (const check of authChecks) {
    if (await checkEndpoint(check.url, check.desc, check.status)) {
      authChecksPassed++;
    }
  }
  
  // Verificar autenticación
  const token = await checkAuth(backendUrl);
  
  // Verificar endpoints protegidos si tenemos token
  if (token) {
    log(`\n🔒 Verificando endpoints protegidos...`, 'blue');
    
    const protectedChecks = [
      { url: `${backendUrl}/wallets`, desc: 'Wallets Endpoint', status: 200 },
      { url: `${backendUrl}/transactions`, desc: 'Transactions Endpoint', status: 200 },
    ];
    
    let protectedChecksPassed = 0;
    for (const check of protectedChecks) {
      if (await checkEndpoint(check.url, check.desc, check.status)) {
        protectedChecksPassed++;
      }
    }
    
    log(`\n📊 Resumen de endpoints protegidos:`, 'blue');
    log(`   ✅ Pasaron: ${protectedChecksPassed}/${protectedChecks.length}`, 'green');
  }
  
  // Resumen final
  log(`\n📊 RESUMEN FINAL:`, 'bright');
  log(`   Conectividad básica: ${basicChecksPassed}/${basicChecks.length}`, basicChecksPassed === basicChecks.length ? 'green' : 'yellow');
  log(`   Endpoints de auth: ${authChecksPassed}/${authChecks.length}`, authChecksPassed === authChecks.length ? 'green' : 'yellow');
  log(`   Autenticación: ${token ? '✅ Funcional' : '⚠️  Parcial'}`, token ? 'green' : 'yellow');
  
  if (basicChecksPassed === basicChecks.length && authChecksPassed === authChecks.length) {
    log(`\n🎉 ¡Backend configurado correctamente!`, 'green');
    log(`   Puedes ejecutar: npm run dev`, 'cyan');
  } else {
    log(`\n⚠️  Hay problemas con la configuración del backend`, 'yellow');
    log(`   Revisa la documentación en BACKEND_SETUP.md`, 'cyan');
  }
  
  log(`\n📚 Para más información, consulta BACKEND_SETUP.md`, 'blue');
}

// Manejar errores no capturados
process.on('unhandledRejection', (reason, promise) => {
  log(`\n❌ Error no manejado:`, 'red');
  log(`   Promise: ${promise}`, 'red');
  log(`   Reason: ${reason}`, 'red');
  process.exit(1);
});

// Ejecutar script
if (require.main === module) {
  main().catch((error) => {
    log(`\n💥 Error fatal: ${error.message}`, 'red');
    process.exit(1);
  });
}

module.exports = { checkEndpoint, checkAuth }; 