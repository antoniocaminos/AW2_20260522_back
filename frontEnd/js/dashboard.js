// ========== CONFIGURACIÓN ==========
const API_URL = 'http://localhost:3000';

// ========== MANEJO DE TOKEN ==========
const TokenManager = {
    get() {
        const token = localStorage.getItem('auth_token');
        
        if (token) {
            console.log('%c🔑 TOKEN ENCONTRADO EN DASHBOARD', 'color: purple; font-weight: bold;');
            console.log('Token:', token.substring(0, 50) + '...');
        } else {
            console.log('%c⚠️ NO HAY TOKEN - Redirigiendo a login', 'color: orange; font-weight: bold;');
        }
        
        return token;
    },
    remove() {
        localStorage.removeItem('auth_token');
        console.log('%c🗑️ TOKEN ELIMINADO (logout)', 'color: red; font-weight: bold;');
    },
    has() {
        return this.get() !== null;
    },
    decode() {
        const token = this.get();
        if (!token) return null;
        
        try {
            const payload = token.split('.')[1];
            const decoded = JSON.parse(atob(payload));
            
            console.log('%c👤 USUARIO DECODIFICADO DEL TOKEN:', 'color: green; font-weight: bold;');
            console.table(decoded);
            
            // Verificar expiración
            const expiracion = new Date(decoded.exp * 1000);
            console.log('📅 El token expira el:', expiracion.toLocaleString());
            
            if (Date.now() >= decoded.exp * 1000) {
                console.log('%c⚠️ ¡ATENCIÓN! El token ya expiró', 'color: red; font-weight: bold;');
            } else {
                const horasRestantes = (decoded.exp * 1000 - Date.now()) / (1000 * 60 * 60);
                console.log(`✅ Token válido por ${horasRestantes.toFixed(1)} horas más`);
            }
            
            return decoded;
        } catch (error) {
            console.error('Error decodificando token:', error);
            return null;
        }
    }
};

// ========== VERIFICAR AUTENTICACIÓN ==========
function checkAuth() {
    console.log('%c🔍 VERIFICANDO AUTENTICACIÓN', 'color: blue; font-weight: bold;');
    
    if (!TokenManager.has()) {
        console.log('%c❌ No autenticado - Redirigiendo a login', 'color: red; font-weight: bold;');
        window.location.href = '../index.html';
        return false;
    }
    
    const user = TokenManager.decode();
    if (user) {
        console.log('%c✅ Usuario autenticado:', 'color: green; font-weight: bold;');
        console.log(`   • ID: ${user.id}`);
        console.log(`   • Nombre: ${user.nombre}`);
        console.log(`   • Email: ${user.email}`);
    }
    
    return true;
}

// ========== CARGAR CLIENTES ==========
async function cargarClientes() {
    if (!checkAuth()) return;
    
    const token = TokenManager.get();
    const contenido = document.getElementById('contenido');
    
    console.log('%c📡 SOLICITANDO CLIENTES AL BACKEND', 'color: blue; font-weight: bold;');
    console.log('URL:', `${API_URL}/clientes`);
    console.log('Header Authorization:', `Bearer ${token.substring(0, 30)}...`);
    
    contenido.innerHTML = `
        <div class="text-center py-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
            <p class="mt-2">Cargando clientes...</p>
        </div>
    `;
    
    try {
        const response = await fetch(`${API_URL}/clientes`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('📡 Respuesta del servidor:', response.status, response.statusText);
        
        if (response.status === 401) {
            console.log('%c❌ TOKEN INVÁLIDO O EXPIRADO - Redirigiendo a login', 'color: red; font-weight: bold;');
            TokenManager.remove();
            window.location.href = '../index.html';
            return;
        }
        
        const clientes = await response.json();
        console.log(`%c✅ Recibidos ${clientes.length} clientes`, 'color: green; font-weight: bold;');
        
        // Crear HTML de estadísticas
        const statsHtml = `
            <div class="row mb-4">
                <div class="col-md-4 mb-3">
                    <div class="stat-card">
                        <i class="fas fa-users"></i>
                        <h3>${clientes.length || 0}</h3>
                        <p>Total Clientes</p>
                    </div>
                </div>
                <div class="col-md-4 mb-3">
                    <div class="stat-card">
                        <i class="fas fa-user-plus"></i>
                        <h3>+${Math.floor(Math.random() * 10)}</h3>
                        <p>Este mes</p>
                    </div>
                </div>
                <div class="col-md-4 mb-3">
                    <div class="stat-card">
                        <i class="fas fa-chart-line"></i>
                        <h3>+${Math.floor(Math.random() * 30)}%</h3>
                        <p>Crecimiento</p>
                    </div>
                </div>
            </div>
        `;
        
        let tableHtml = `
            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-list me-2"></i>Lista de Clientes</h5>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
        `;
        
        if (clientes && clientes.length > 0) {
            clientes.forEach(cliente => {
                tableHtml += `
                    <tr>
                        <td>${cliente.id}</td>
                        <td>
                            <i class="fas fa-user-circle me-2 text-primary"></i>
                            ${cliente.nombre || 'Sin nombre'}
                         </td>
                        <td>
                            <i class="fas fa-envelope me-2 text-muted"></i>
                            ${cliente.email}
                         </td>
                        <td>
                            <button class="btn btn-sm btn-info" onclick="verDetalle(${cliente.id})">
                                <i class="fas fa-eye"></i> Ver
                            </button>
                         </td>
                     </tr>
                `;
            });
        } else {
            tableHtml += '<tr><td colspan="4" class="text-center">No hay clientes registrados</td></tr>';
        }
        
        tableHtml += `
                            </tbody>
                         </table>
                    </div>
                </div>
            </div>
        `;
        
        contenido.innerHTML = statsHtml + tableHtml;
        
    } catch (error) {
        console.error('%c❌ ERROR AL CARGAR CLIENTES:', 'color: red; font-weight: bold;', error);
        contenido.innerHTML = `
            <div class="alert alert-danger">
                <i class="fas fa-exclamation-triangle me-2"></i>
                Error al cargar los clientes: ${error.message}<br>
                Verifica que el backend esté corriendo en ${API_URL}
            </div>
        `;
    }
}

// ========== VER DETALLE ==========
function verDetalle(id) {
    console.log(`%c🔍 Ver detalle del cliente ID: ${id}`, 'color: cyan;');
    Swal.fire({
        title: 'Detalle del Cliente',
        html: `Mostrando información del cliente con ID: <strong>${id}</strong>`,
        icon: 'info',
        confirmButtonColor: '#667eea'
    });
}

// ========== CARGAR PERFIL ==========
function cargarMiPerfil() {
    if (!checkAuth()) return;
    
    const user = TokenManager.decode();
    const contenido = document.getElementById('contenido');
    
    console.log('%c👤 CARGANDO PERFIL DE USUARIO', 'color: purple; font-weight: bold;');
    
    if (!user) {
        console.log('%c❌ Error: No se pudo decodificar el usuario', 'color: red;');
        contenido.innerHTML = '<div class="alert alert-danger">Error al cargar perfil</div>';
        return;
    }
    
    console.log('Datos del perfil:', user);
    
    contenido.innerHTML = `
        <div class="card">
            <div class="card-header">
                <h5 class="mb-0"><i class="fas fa-user me-2"></i>Mi Perfil</h5>
            </div>
            <div class="card-body">
                <div class="row">
                    <div class="col-md-4 text-center">
                        <i class="fas fa-user-circle fa-5x text-primary mb-3"></i>
                        <h4>${user.nombre || 'Usuario'}</h4>
                        <p class="text-muted">${user.email || ''}</p>
                    </div>
                    <div class="col-md-8">
                        <table class="table">
                            <tr><th width="30%">ID:</th><td>${user.id || 'N/A'}</td></tr>
                            <tr><th>Nombre:</th><td>${user.nombre || 'N/A'}</td></tr>
                            <tr><th>Email:</th><td>${user.email || 'N/A'}</td></tr>
                            <tr><th>Tipo:</th><td><span class="badge bg-success">Usuario Autenticado</span></td></tr>
                            <tr><th>Expiración:</th><td>${new Date(user.exp * 1000).toLocaleString()}</td></tr>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ========== CERRAR SESIÓN ==========
function logout() {
    console.log('%c🚪 CERRANDO SESIÓN', 'color: orange; font-weight: bold;');
    
    Swal.fire({
        title: '¿Cerrar sesión?',
        text: '¿Estás seguro de que deseas salir?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, salir',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            console.log('Eliminando token y redirigiendo...');
            TokenManager.remove();
            window.location.href = '../index.html';
        } else {
            console.log('Logout cancelado');
        }
    });
}

// ========== INICIALIZAR ==========
function init() {
    console.log('%c🚀 DASHBOARD INICIADO', 'color: green; font-size: 14px; font-weight: bold;');
    console.log('%c💡 TIPS:', 'color: teal; font-weight: bold;');
    console.log('• Abre Application > Local Storage para ver el token');
    console.log('• El token se envía automáticamente en cada petición');
    console.log('• Si el token expira, serás redirigido al login');
    console.log('');
    
    if (!checkAuth()) return;
    
    const user = TokenManager.decode();
    const userNameElement = document.getElementById('userName');
    if (userNameElement && user) {
        userNameElement.textContent = user.nombre || user.email || 'Usuario';
        console.log(`👋 Bienvenido, ${userNameElement.textContent}`);
    }
    
    cargarClientes();
}

// Exponer funciones globalmente
window.cargarClientes = cargarClientes;
window.cargarMiPerfil = cargarMiPerfil;
window.logout = logout;
window.verDetalle = verDetalle;

// Mostrar ayuda en consola
console.log('%c📖 VER TOKEN EN APPLICATION TAB:', 'color: purple; font-weight: bold; font-size: 12px;');
console.log('1. Presiona F12 para abrir DevTools');
console.log('2. Ve a la pestaña "Application"');
console.log('3. En el menú izquierdo, despliega "Local Storage"');
console.log('4. Selecciona "http://localhost:5500"');
console.log('5. Busca la clave "auth_token"');
console.log('6. El valor es tu token JWT');
console.log('');

init();