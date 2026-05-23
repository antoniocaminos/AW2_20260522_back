// ========== CONFIGURACIÓN ==========
const API_URL = 'http://localhost:3000';// URL base de la API

// ========== MANEJO DE TOKEN ==========
const TokenManager = { // Objeto para manejar el token
    set(token) {// el set guarda el token
        localStorage.setItem('auth_token', token);// guarda el token en el localStorage como haciamos en AW1
        /* SOLO DEMOSTRATIVO 👇 CON FINES DIDACTICOS */
        // ✅ NUEVO: Mostrar en consola cuando se guarda el token
        console.log('%c🔐 TOKEN GUARDADO EN LOCALSTORAGE', 'color: green; font-weight: bold;');//le ponemos onda al log
        console.log('Token:', token);///le ponemos onda al log
        
        // ✅ NUEVO: Decodificar y mostrar el contenido del token
        const decoded = this.decode();//si el token se guarda correctamente, lo decodificamos para mostrar su contenido en la consola, esto es solo con fines didácticos para entender qué información contiene el token JWT que recibimos del backend después del login exitoso en el .env
        if (decoded) {//si decode es true es decir que el token se pudo decodificar👌🏼
            console.log('%c📦 DATOS DEL TOKEN (decodificado):', 'color: blue; font-weight: bold;');
            console.table(decoded);
            console.log('Expira el:', new Date(decoded.exp * 1000).toLocaleString());
        }
    },
    
    get() {//no es el metodo get es para obtener el token del localStorage
        const token = localStorage.getItem('auth_token');//obtenemos el token del localStorage
        
        // ✅ NUEVO: Mostrar en consola cuando se recupera el token
        if (token) {//si el token existe, mostramos un log indicando que se ha recuperado correctamente, esto es útil para verificar que el token se está almacenando y recuperando correctamente durante el proceso de login y en las sesiones posteriores en el dashboard
            console.log('%c🔑 TOKEN RECUPERADO DE LOCALSTORAGE', 'color: purple; font-weight: bold;');//mas onda
            console.log('Token:', token.substring(0, 50) + '...');//substring para no mostrar el token completo en la consola por seguridad, pero indicamos que se ha recuperado correctamente
        }
        
        return token;//devolvemos el token
    },
    
    remove() {// el metodo remove es para eliminar el token del localStorage, esto se puede usar en un logout o cuando el token expira para limpiar la sesión del usuario
        localStorage.removeItem('auth_token');// al igual que remove(), lo que hace es eliminar el token del localStorage con el token por parametro
        
        // ✅ NUEVO: Mostrar en consola cuando se elimina el token
        console.log('%c🗑️ TOKEN ELIMINADO DE LOCALSTORAGE', 'color: red; font-weight: bold;');
    },
    
    has() {// el metodo has es para verificar si el token existe en el localStorage
        return this.get() !== null;//devuelve true si el token existe en el localStorage
    },
    
    decode() {// el metodo decode es para decodificar el token
        const token = this.get();//obtenemos el token del localStorage
        if (!token) return null;//si el token no existe, devolvemos null
        
        try {
            const payload = token.split('.')[1];
            const decoded = JSON.parse(atob(payload));
            
            // ✅ NUEVO: Mostrar en consola la decodificación
            console.log('%c🔓 TOKEN DECODIFICADO:', 'color: cyan; font-weight: bold;');
            console.group('Detalles del Token');
            console.log('Header:', JSON.parse(atob(token.split('.')[0])));
            console.log('Payload:', decoded);
            console.log('Firma:', token.split('.')[2].substring(0, 20) + '...');
            console.groupEnd();
            
            return decoded;
        } catch (error) {
            console.error('Error decodificando token:', error);
            return null;
        }
    }
};

// ========== DOM ELEMENTS ==========
const loginForm = document.getElementById('loginForm');//trae del frontend el formulario de login por su id para poder agregarle un event listener y manejar el submit del formulario, esto es necesario para ejecutar la función de login cuando el usuario envíe sus credenciales
const emailInput = document.getElementById('email');//idem arriba pero para el input del email, esto es necesario para validar el campo y obtener su valor al momento de hacer el login
const passwordInput = document.getElementById('password');//idem arriba pero para el input del password
const loginBtn = document.getElementById('loginBtn');//idem arriba pero para el boton de login
const btnText = document.getElementById('btnText');//idem arriba pero para el texto del boton
const btnSpinner = document.getElementById('btnSpinner');//idem arriba pero para el spinner del boton, esto es necesario para mostrar un indicador de carga mientras se procesa el login, se puede poner un setTimeout para simular la carga y mostrar el spinner por unos segundos

// ✅ NUEVO: Mostrar estado inicial en consola
console.log('%c🚀 APLICACIÓN INICIADA', 'color: purple; font-size: 16px; font-weight: bold;');
console.log('📡 Backend URL:', API_URL);
console.log('🔍 Verificando sesión existente...');

// ========== FUNCIONES UI ==========
function showLoading() {
    btnText.classList.add('d-none');
    btnSpinner.classList.remove('d-none');
    loginBtn.disabled = true;
}

function hideLoading() {
    btnText.classList.remove('d-none');
    btnSpinner.classList.add('d-none');
    loginBtn.disabled = false;
}

function clearValidation() {
    emailInput.classList.remove('is-invalid');
    passwordInput.classList.remove('is-invalid');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateForm() {
    let isValid = true;
    clearValidation();
    
    if (!emailInput.value.trim()) {
        emailInput.classList.add('is-invalid');
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        emailInput.classList.add('is-invalid');
        isValid = false;
    }
    
    if (!passwordInput.value.trim()) {
        passwordInput.classList.add('is-invalid');
        isValid = false;
    }
    
    return isValid;
}

// ========== LOGIN ==========
async function handleLogin(event) {//esta es la función que se ejecuta cuando el usuario envía el formulario de login evitando el comportamiento por defecto del submit
    event.preventDefault();
    
    if (!validateForm()) {
        Swal.fire({
            icon: 'warning',
            title: 'Campos incompletos',
            text: 'Por favor, completa todos los campos correctamente.',
            confirmButtonColor: '#667eea'
        });
        return;
    }
    
    showLoading();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // ✅ NUEVO: Mostrar intento de login en consola
    console.log('%c📤 INTENTANDO LOGIN', 'color: blue; font-weight: bold;');
    console.log('Email:', email);
    console.log('Password:', '•'.repeat(password.length));
    
    try {
        const response = await fetch(`${API_URL}/validar`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        console.log('📡 Respuesta del servidor:', response.status, response.statusText);
        
        const data = await response.json();
        
        if (response.ok && data.token) {
            // ✅ NUEVO: Mostrar éxito en consola
            console.log('%c✅ LOGIN EXITOSO', 'color: green; font-weight: bold; font-size: 14px;');
            console.log('Usuario autenticado:', data.client);
            
            // Guardar token (esto ya tiene sus propios logs)
            TokenManager.set(data.token);
            
            // ✅ NUEVO: Mostrar en consola dónde está guardado
            console.log('%c📍 DATOS GUARDADOS EN:', 'color: orange; font-weight: bold;');
            console.log('   → localStorage key: "auth_token"');
            console.log('   → Abre la pestaña Application → Local Storage → http://localhost:5500');
            
            await Swal.fire({
                icon: 'success',
                title: '¡Bienvenido!',
                text: `Hola ${data.client.nombre}`,
                timer: 1500,
                showConfirmButton: false
            });
            
            window.location.href = 'pages/dashboard.html';
        } else {
            // ✅ NUEVO: Mostrar error en consola
            console.log('%c❌ LOGIN FALLIDO', 'color: red; font-weight: bold;');
            console.log('Motivo:', data.message || 'Credenciales inválidas');
            
            await Swal.fire({
                icon: 'error',
                title: 'Error',
                text: data.message || 'Credenciales inválidas',
                confirmButtonColor: '#667eea'
            });
            passwordInput.value = '';
            passwordInput.focus();
        }
    } catch (error) {
        console.error('%c❌ ERROR DE CONEXIÓN:', 'color: red; font-weight: bold;', error);
        await Swal.fire({
            icon: 'error',
            title: 'Error de conexión',
            html: `No se pudo conectar con el backend.<br><br>
                   Verifica que esté corriendo en: <strong>${API_URL}</strong><br><br>
                   <small>Error: ${error.message}</small>`,
            confirmButtonColor: '#667eea'
        });
    } finally {
        hideLoading();
    }
}

// ========== LIMPIAR VALIDACIÓN ==========
emailInput.addEventListener('input', () => {
    emailInput.classList.remove('is-invalid');
});

passwordInput.addEventListener('input', () => {
    passwordInput.classList.remove('is-invalid');
});

// ========== VERIFICAR SESIÓN EXISTENTE ==========
if (TokenManager.has() && window.location.pathname === '/') {
    console.log('%c🔄 SESIÓN EXISTENTE DETECTADA', 'color: orange; font-weight: bold;');
    const user = TokenManager.decode();
    if (user) {
        console.log('Usuario logueado:', user);
        console.log('Redirigiendo al dashboard...');
    }
    window.location.href = 'pages/dashboard.html';
}

// ========== EVENT LISTENER ==========
loginForm.addEventListener('submit', handleLogin);

// ✅ NUEVO: Mostrar ayuda en consola al cargar la página
console.log('%c💡 CONSEJO:', 'color: teal; font-weight: bold; font-size: 12px;');
console.log('Para ver el token después del login:');
console.log('1. Abre las herramientas de desarrollador (F12)');
console.log('2. Ve a la pestaña "Application"');
console.log('3. En el panel izquierdo, despliega "Local Storage"');
console.log('4. Selecciona "http://localhost:5500"');
console.log('5. Busca la clave "auth_token"');
console.log('');
console.log('🎨 También puedes ver los logs detallados en esta consola');