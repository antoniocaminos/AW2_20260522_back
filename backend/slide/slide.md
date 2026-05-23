┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                    🚀 MULTI-REPO + JWT + CORS                   │
│                                                                 │
│              Cómo convertir un monorepo a multi-repo            │
│                 con autenticación JWT y CORS                    │
│                                                                 │
│                         📍 Clase práctica                       │
│                                                                 │
│                  🔐 Backend (puerto 3000)                       │
│                  🎨 Frontend (puerto 5500)                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    📦 MONOREPO (Antes)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   proyecto/                                                     │
│   ├── index.js          ← Express + frontend                   │
│   ├── public/           ← HTML, CSS, JS                        │
│   │   ├── index.html                                           │
│   │   ├── css/                                                 │
│   │   └── js/                                                  │
│   ├── routes/                                                  │
│   └── data/                                                    │
│                                                                 │
│   🔴 Todo en el MISMO puerto: http://localhost:3000            │
│   🔴 NO necesita CORS (mismo origen)                           │
│   🔴 El backend SIRVE el frontend                              │
│                                                                 │
│   ❌ Desventajas:                                               │
│   • No se pueden separar equipos                               │
│   • Un error en frontend afecta backend                        │
│   • Despliegue forzado (actualizar todo junto)                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    📦 MULTI-REPO (Ahora)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   📁 backend/                    📁 frontend/                   │
│   ├── index.js                   ├── index.html                 │
│   ├── routes/                    ├── css/                       │
│   ├── data/                      ├── js/                        │
│   └── package.json               └── pages/                     │
│                                                                 │
│   🟢 Backend: http://localhost:3000                             │
│   🟢 Frontend: http://localhost:5500                            │
│   🟢 Diferentes PUERTOS → ORÍGENES DIFERENTES                   │
│                                                                 │
│   ✅ Ventajas:                                                  │
│   • Equipos separados pueden trabajar                          │
│   • Tecnologías diferentes (React, Vue, Angular)               │
│   • Despliegue independiente                                    │
│   • Escalabilidad                                               │
│                                                                 │
│   ⚠️ NECESITA CORS para comunicarse                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    🔒 ¿QUÉ ES CORS?                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   CORS = Cross-Origin Resource Sharing                          │
│   (Compartir recursos entre diferentes orígenes)                │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   Frontend          ──quiero hablar──▶     Backend      │   │
│   │   localhost:5500                       localhost:3000   │   │
│   │                                                         │   │
│   │              🚫 El navegador BLOQUEA                     │   │
│   │              porque son diferentes                       │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   🔑 CORS es un MECANISMO DE SEGURIDAD del navegador            │
│   🔑 El BACKEND debe "permitir" explícitamente al frontend      │
│                                                                 │
│   🎤 Analogía: El portero del edificio                         │
│   • Mismo edificio = mismo origen → pasa libre                 │
│   • Edificio diferente = otro origen → necesita permiso         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    🔄 CORS EN ACCIÓN                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   📞 PETICIÓN NORMAL (sin CORS configurado)                     │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Frontend (5500) → fetch("http://localhost:3000/validar")│   │
│   │                          ↓                               │   │
│   │ Navegador: "¡NO! No está permitido ese origen"          │   │
│   │                          ↓                               │   │
│   │ Error: CORS policy blocked                               │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   📞 PETICIÓN CON CORS (configurado)                            │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ 1. Frontend (5500) → pide datos al backend              │   │
│   │ 2. Navegador pregunta: "¿Permites a 5500?"              │   │
│   │ 3. Backend responde: "Sí, está en mi lista blanca"      │   │
│   │ 4. Navegador deja pasar la petición                     │   │
│   │ 5. ¡Datos recibidos! ✅                                 │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   📝 Código en backend:                                         │
│   app.use(cors({ origin: 'http://localhost:5500' }));          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    🎯 REGLA DEL MISMO ORIGEN                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ¿Qué es un ORIGEN? = protocolo + dominio + puerto            │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  http://localhost:3000                                   │   │
│   │  └──┘ └───────┘ └─┘                                     │   │
│   │  https Dominio    Puerto                                 │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ⚠️ COMPARACIÓN DE ORÍGENES:                                   │
│                                                                 │
│   http://localhost:3000  vs  http://localhost:5500             │
│   ✅ mismo protocolo     ✅ mismo dominio    ❌ diferente puerto│
│   → ¡SON ORÍGENES DIFERENTES! → BLOQUEADO ❌                    │
│                                                                 │
│   http://localhost:3000  vs  https://localhost:3000            │
│   ❌ diferente protocolo → ORÍGENES DIFERENTES ❌                │
│                                                                 │
│   http://localhost:3000  vs  http://127.0.0.1:3000             │
│   ❌ diferente dominio → ORÍGENES DIFERENTES ❌                  │
│                                                                 │
│   http://localhost:3000  vs  http://localhost:3000             │
│   ✅ TODO IGUAL → MISMO ORIGEN ✅                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    🔐 ¿QUÉ ES JWT?                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   JWT = JSON Web Token                                          │
│   (Un pase digital para autenticación)                          │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9                 │   │
│   │   .                                                     │   │
│   │   eyJpZCI6MSwibm9tYnJlIjoiQWRtaW4iLCJlbWFpbCI6ImFkbWlu │   │
│   │   .                                                     │   │
│   │   SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c           │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   📦 ESTRUCTURA DEL TOKEN:                                      │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ PARTE 1: HEADER    → Tipo de token y algoritmo         │   │
│   │ PARTE 2: PAYLOAD   → Los datos del usuario (ID, email)  │   │
│   │ PARTE 3: SIGNATURE → Firma que VERIFICA que es válido   │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   🎤 Analogía: Es como un PASE VIP de un concierto              │
│   • Tiene tus datos (nombre, ID)                                │
│   • Tiene fecha de expiración                                   │
│   • Tiene una firma que lo hace auténtico                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    🔄 FLUJO DE JWT                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌──────────┐                        ┌──────────┐              │
│   │ FRONTEND │                        │ BACKEND  │              │
│   │  5500    │                        │  3000    │              │
│   └─────┬────┘                        └─────┬────┘              │
│         │                                   │                   │
│         │ 1. Envía email + contraseña       │                   │
│         │ ─────────────────────────────────▶│                   │
│         │                                   │                   │
│         │                                   │ 2. Verifica       │
│         │                                   │ credenciales      │
│         │                                   │                   │
│         │                                   │ 3. Genera TOKEN   │
│         │                                   │ jwt.sign()        │
│         │                                   │                   │
│         │ 4. Recibe TOKEN                   │                   │
│         │ ◀─────────────────────────────────│                   │
│         │                                   │                   │
│         │ 5. Guarda token en                │                   │
│         │    localStorage                   │                   │
│         │                                   │                   │
│         │ 6. Pide datos protegidos          │                   │
│         │    + token en HEADER              │                   │
│         │ ─────────────────────────────────▶│                   │
│         │                                   │                   │
│         │                                   │ 7. Verifica token │
│         │                                   │ jwt.verify()      │
│         │                                   │                   │
│         │ 8. Recibe datos ✅                │                   │
│         │ ◀─────────────────────────────────│                   │
│         │                                   │                   │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    📝 JWT EN CÓDIGO                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   🔐 GENERAR TOKEN (cuando el usuario loguea)                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │  import jwt from 'jsonwebtoken';                       │   │
│   │                                                         │   │
│   │  export const generarToken = (usuario) => {            │   │
│   │      return jwt.sign(                                  │   │
│   │          { id: usuario.id, email: usuario.email },    │   │
│   │          process.env.JWT_SECRET,   ← clave secreta     │   │
│   │          { expiresIn: '7d' }       ← dura 7 días       │   │
│   │      );                                                 │   │
│   │  };                                                     │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ✅ VERIFICAR TOKEN (en cada petición protegida)               │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │  export const verificarToken = (token) => {            │   │
│   │      try {                                              │   │
│   │          return jwt.verify(token, SECRET);             │   │
│   │      } catch (error) {                                 │   │
│   │          return null;  ← token inválido o expirado     │   │
│   │      }                                                  │   │
│   │  };                                                     │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ⚠️ El SECRETO debe estar en .env y NO subirse a GitHub       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    🛡️ MIDDLEWARE DE AUTENTICACIÓN               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ¿Qué es un MIDDLEWARE?                                        │
│   "Una función que se ejecuta ANTES de llegar al controlador"   │
│                                                                 │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │   Petición → MIDDLEWARE → Controlador → Respuesta       │   │
│   │              (verifica)    (devuelve datos)             │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   📝 CÓDIGO DEL MIDDLEWARE:                                     │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │  const requireAuth = (req, res, next) => {             │   │
│   │      const token = req.headers.authorization;          │   │
│   │                                                         │   │
│   │      if (!token) {                                      │   │
│   │          return res.status(401).json(                  │   │
│   │              { error: 'No autorizado' }                │   │
│   │          );                                             │   │
│   │      }                                                  │   │
│   │                                                         │   │
│   │      const decoded = verificarToken(token);            │   │
│   │      if (!decoded) return res.status(401);             │   │
│   │                                                         │   │
│   │      req.user = decoded;  ← guarda usuario             │   │
│   │      next();              ← continúa al controlador    │   │
│   │  };                                                     │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   📍 Se aplica a rutas PROTEGIDAS:                              │
│   app.get('/clientes', requireAuth, controlador);               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    💾 FRONTEND Y EL TOKEN                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   📥 GUARDAR TOKEN (después de login exitoso)                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │  const response = await fetch('/validar', {...});      │   │
│   │  const data = await response.json();                   │   │
│   │                                                         │   │
│   │  // Guardar en localStorage                            │   │
│   │  localStorage.setItem('auth_token', data.token);       │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   📤 USAR TOKEN (en peticiones protegidas)                      │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                                                         │   │
│   │  const token = localStorage.getItem('auth_token');     │   │
│   │                                                         │   │
│   │  const response = await fetch('/clientes', {           │   │
│   │      headers: {                                         │   │
│   │          'Authorization': `Bearer ${token}`            │   │
│   │      }                                                  │   │
│   │  });                                                    │   │
│   │                                                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   🗑️ ELIMINAR TOKEN (logout)                                    │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  localStorage.removeItem('auth_token');                 │   │
│   │  window.location.href = '/';                           │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    📁 ARCHIVOS MODIFICADOS                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   📦 BACKEND (proyecto-backend/)                                │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  📄 index.js                                             │   │
│   │     • Agregado CORS                                      │   │
│   │     • Agregado middleware requireAuth                    │   │
│   │     • Rutas protegidas con JWT                           │   │
│   │                                                          │   │
│   │  📄 routes/clientes.routes.js                           │   │
│   │     • Agregado generarToken()                            │   │
│   │     • Agregado verificarToken()                          │   │
│   │                                                          │   │
│   │  📄 .env                                                 │   │
│   │     • PORT=3000                                          │   │
│   │     • JWT_SECRET=mi-clave-secreta                        │   │
│   │     • FRONTEND_URL=http://localhost:5500                 │   │
│   │     • NODE_ENV=development                               │   │
│   │                                                          │   │
│   │  📄 package.json                                         │   │
│   │     • cors                                               │   │
│   │     • jsonwebtoken                                       │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   📦 FRONTEND (proyecto-frontend/)                              │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  📄 js/login.js                                          │   │
│   │     • Envía credenciales al backend                      │   │
│   │     • Guarda token en localStorage                       │   │
│   │                                                          │   │
│   │  📄 js/dashboard.js                                      │   │
│   │     • Recupera token                                     │   │
│   │     • Lo envía en headers Authorization                  │   │
│   │                                                          │   │
│   │  📄 pages/dashboard.html                                 │   │
│   │     • Panel protegido                                    │   │
│   │     • Sidebar con navegación                             │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    ⚖️ COMPARATIVA                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────────────┬─────────────────────────────────┐    │
│   │     MONOREPO        │          MULTI-REPO             │    │
│   ├─────────────────────┼─────────────────────────────────┤    │
│   │                     │                                 │    │
│   │ Un solo repositorio │ Dos repositorios separados      │    │
│   │                     │                                 │    │
│   │ Un solo puerto      │ Backend: 3000                   │    │
│   │ (3000)              │ Frontend: 5500                  │    │
│   │                     │                                 │    │
│   │ NO necesita CORS    │ NECESITA CORS sí o sí           │    │
│   │                     │                                 │    │
│   │ Backend SIRVE       │ Frontend y backend              │    │
│   │ el frontend         │ se comunican por API            │    │
│   │                     │                                 │    │
│   │ Despliegue junto    │ Despliegue independiente        │    │
│   │                     │                                 │    │
│   │ Tecnología única    │ Tecnologías diferentes          │    │
│   │ (Express)           │ (React, Vue, Angular + Express) │    │
│   │                     │                                 │    │
│   │ Ideal para:         │ Ideal para:                     │    │
│   │ proyectos pequeños  │ proyectos grandes, equipos      │    │
│   │ o aprendizaje       │ separados, escalabilidad        │    │
│   │                     │                                 │    │
│   └─────────────────────┴─────────────────────────────────┘    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    🔄 FLUJO COMPLETO                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────┐                              ┌─────────────┐  │
│   │  USUARIO    │                              │  BACKEND    │  │
│   │  FRONTEND   │                              │  PORT 3000  │  │
│   │  PORT 5500  │                              │             │  │
│   └──────┬──────┘                              └──────┬──────┘  │
│          │                                              │        │
│          │ 1. POST /validar                            │        │
│          │    {email, password}                        │        │
│          │ ──────────────────────────────────────────▶ │        │
│          │                                              │        │
│          │                             2. Verifica en   │        │
│          │                             clientes.json    │        │
│          │                                              │        │
│          │ 3. {token, usuario}                         │        │
│          │ ◀────────────────────────────────────────── │        │
│          │                                              │        │
│          │ 4. Guarda token en localStorage             │        │
│          │                                              │        │
│          │ 5. GET /clientes                            │        │
│          │    Authorization: Bearer {token}            │        │
│          │ ──────────────────────────────────────────▶ │        │
│          │                                              │        │
│          │                             6. Verifica      │        │
│          │                             token con JWT    │        │
│          │                                              │        │
│          │ 7. [{clientes}]                             │        │
│          │ ◀────────────────────────────────────────── │        │
│          │                                              │        │
│          │ 8. Muestra tabla de clientes                │        │
│          │                                              │        │
│          │ 9. Usuario hace clic en Cerrar Sesión       │        │
│          │                                              │        │
│          │ 10. Elimina token y redirige al login       │        │
│          │                                              │        │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    ⚠️ ERRORES COMUNES                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ❌ ERROR 1: CORS policy blocked                               │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Solución: Verificar que el backend tenga CORS configurado│   │
│   │ y que la URL del frontend esté en la lista blanca        │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ❌ ERROR 2: 401 Unauthorized                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Solución: El token expiró o es inválido.                 │   │
│   │ Redirigir al login para obtener uno nuevo                │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ❌ ERROR 3: Failed to fetch / ERR_CONNECTION_REFUSED          │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Solución: El backend no está corriendo.                 │   │
│   │ Ejecutar: npm run dev en la carpeta backend             │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ❌ ERROR 4: localhost vs 127.0.0.1                            │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Solución: Para CORS son orígenes diferentes.            │   │
│   │ Usar SIEMPRE el mismo en frontend y backend             │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   ❌ ERROR 5: Token no enviado correctamente                    │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │ Solución: El header debe ser:                           │   │
│   │ Authorization: Bearer eyJhbGciOiJ...                    │   │
│   │ (con espacio después de Bearer)                         │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    💻 COMANDOS ÚTILES                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   🔧 BACKEND                                                    │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  cd backend                                              │   │
│   │  npm install        # Instalar dependencias             │   │
│   │  npm run dev        # Iniciar servidor (con nodemon)    │   │
│   │  npm start          # Iniciar servidor (node normal)    │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   🎨 FRONTEND                                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  cd frontend                                             │   │
│   │  npx live-server --port=5500   # Servir frontend        │   │
│   │  python -m http.server 5500    # Alternativa con Python │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│   🧪 PRUEBAS RÁPIDAS                                            │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  # Verificar que backend corre                          │   │
│   │  curl http://localhost:3000/api/health                  │   │
│   │                                                         │   │
│   │  # Probar login                                         │   │
│   │  curl -X POST http://localhost:3000/validar \           │   │
│   │    -H "Content-Type: application/json" \                │   │
│   │    -d '{"email":"admin@ejemplo.com","password":"123456"}'│   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    📌 RESUMEN FINAL                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   🎯 MULTI-REPO = Backend y Frontend en repositorios separados  │
│                                                                 │
│   🔒 CORS = Mecanismo de seguridad que permite comunicación     │
│            entre diferentes orígenes (puertos, dominios)        │
│                                                                 │
│   🔐 JWT = Pase digital que autentica al usuario                │
│           Contiene: ID + Email + Nombre + Expiración            │
│                                                                 │
│   📦 localStorage = Donde el frontend guarda el token           │
│                                                                 │
│   🛡️ Middleware = Función que protege rutas, verifica token     │
│                                                                 │
│   📍 FLUJO:                                                     │
│       Login → Token → localStorage → Headers → Verificar → Datos│
│                                                                 │
│   ✅ VENTAJAS:                                                  │
│       • Separación de responsabilidades                         │
│       • Despliegue independiente                                │
│       • Escalabilidad                                           │
│       • Equipos separados                                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                    📚 RECURSOS ADICIONALES                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   📖 DOCUMENTACIÓN OFICIAL                                      │
│   • JWT: https://jwt.io                                         │
│   • CORS: https://developer.mozilla.org/es/docs/Web/HTTP/CORS   │
│   • Express: https://expressjs.com/es/                          │
│                                                                 │
│   🛠️ HERRAMIENTAS ÚTILES                                        │
│   • jwt.io - Decodificar tokens JWT                             │
│   • Postman - Probar APIs                                       │
│   • Live Server - Servir frontend local                         │
│                                                                 │
│   💻 CÓDIGO COMPLETO                                            │
│   • Backend:     repo de la clase                               │                                          
│   • Frontend:     repó de la clase                              │
│                                                                 │
│   📹 VIDEOS RECOMENDADOS                                        │
│   • "Qué es JWT" - YouTube                                     │   
│   https://www.youtube.com/watch?v=P8i2ily6tyE                     
│   • "CORS explicado fácil" - YouTube                           │
│   https://www.youtube.com/watch?v=NiapDp6dT8w                                       │
│                                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
