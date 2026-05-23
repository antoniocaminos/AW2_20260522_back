✅ CHECKLIST MULTI-REPO: BACKEND + FRONTEND CON JWT
📦 FASE 1: PREPARACIÓN DEL BACKEND
☐ 1.1 Configuración inicial
Crear carpeta backend

Ejecutar npm init -y

Agregar "type": "module" en package.json

Instalar dependencias: express cors dotenv jsonwebtoken bcryptjs

Instalar dev dependencia: nodemon

☐ 1.2 Variables de entorno (.env)
Crear archivo .env

Agregar PORT=3000

Agregar JWT_SECRET=tu-clave-secreta-aqui

Agregar FRONTEND_URL=http://localhost:5500

Agregar NODE_ENV=development

Agregar .env a .gitignore

☐ 1.3 Estructura de carpetas
Crear src/controllers/

Crear src/routes/

Crear src/middleware/

Crear src/services/

Crear data/ (para archivos JSON)

☐ 1.4 Archivos del backend
Crear index.js (servidor principal)

Configurar express.json() middleware

Configurar CORS (permitir frontend)

Importar y usar las rutas

☐ 1.5 Servicios
Crear src/services/jwtService.js (generar/verificar token)

Crear src/services/fileService.js (leer/escribir JSON)

☐ 1.6 Middlewares
Crear src/middleware/authMiddleware.js (verificar token)

Exportar función autenticar

☐ 1.7 Controladores
Crear src/controllers/authController.js (login)

Crear src/controllers/usuariosController.js (CRUD)

☐ 1.8 Rutas
Crear src/routes/authRoutes.js (login público)

Crear src/routes/usuariosRoutes.js (rutas protegidas)

☐ 1.9 Datos
Crear data/usuarios.json con al menos un usuario

Las contraseñas deben estar encriptadas con bcrypt

☐ 1.10 Scripts
Agregar "dev": "nodemon index.js" en package.json

Agregar "start": "node index.js"

🎨 FASE 2: PREPARACIÓN DEL FRONTEND
☐ 2.1 Estructura
Crear carpeta frontend

Crear index.html

Crear css/styles.css

Crear js/login.js

Crear pages/dashboard.html

Crear js/dashboard.js

☐ 2.2 Página de Login (index.html)
Formulario con email y password

Incluir Bootstrap (CDN)

Incluir SweetAlert2 (CDN)

Conectar js/login.js

☐ 2.3 Lógica de Login (js/login.js)
Configurar API_URL (apuntando al backend)

Función para enviar credenciales

Guardar token en localStorage

Redirigir a dashboard.html si éxito

Mostrar error con SweetAlert si falla

Agregar logs en consola para debugging

☐ 2.4 Dashboard (pages/dashboard.html)
Sidebar con opciones (Clientes, Perfil, Logout)

Área de contenido dinámico

Conectar js/dashboard.js

☐ 2.5 Lógica del Dashboard (js/dashboard.js)
Verificar token en localStorage

Si no hay token, redirigir a login

Función para obtener clientes (con token en header)

Función para mostrar perfil

Función para logout (eliminar token)

Mostrar logs en consola

🔗 FASE 3: CONFIGURACIÓN DE COMUNICACIÓN
☐ 3.1 CORS en Backend
Importar cors

Configurar orígenes permitidos

Métodos permitidos: GET, POST, PUT, DELETE

Headers permitidos: Content-Type, Authorization

Aplicar app.use(cors(corsOptions))

☐ 3.2 Verificar puertos
Backend corriendo en puerto 3000 (o el elegido)

Frontend corriendo en puerto 5500 (Live Server)

Probar que la comunicación funciona

🧪 FASE 4: PRUEBAS
☐ 4.1 Prueba de conexión
Iniciar backend: npm run dev

Iniciar frontend: Live Server en puerto 5500

Abrir http://localhost:5500

☐ 4.2 Prueba de login
Usar credenciales correctas

Verificar token en localStorage (F12 → Application)

Verificar redirección a dashboard

☐ 4.3 Prueba de rutas protegidas
Ver que se cargan los clientes

Ver que el token se envía en headers (Network tab)

☐ 4.4 Prueba de logout
Clic en cerrar sesión

Verificar que token se elimina

Verificar redirección a login

📁 FASE 5: CONTROL DE VERSIONES (Git)
☐ 5.1 Backend
git init

Crear .gitignore (incluir node_modules, .env)

git add .

git commit

Crear repositorio en GitHub

git remote add origin

git push

☐ 5.2 Frontend
git init

Crear .gitignore (incluir node_modules)

git add .

git commit

Crear repositorio en GitHub

git remote add origin

git push

🚨 FASE 6: VERIFICACIÓN DE ERRORES COMUNES
☐ 6.1 Errores de CORS
Verificar que frontend usa http://localhost:5500 (no 127.0.0.1)

Verificar que backend tiene el origen permitido

☐ 6.2 Errores de token
Verificar que JWT_SECRET está en .env

Verificar que el token se envía como Bearer {token}

Verificar que el token no expiró

☐ 6.3 Errores de conexión
Verificar que backend está corriendo

Verificar que API_URL apunta al puerto correcto