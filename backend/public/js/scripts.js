// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    
    // Obtener elementos del DOM
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.getElementById('loginBtn');
    const btnText = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');
    
    // Mostrar loading
    function showLoading() {
        btnText.classList.add('d-none');
        btnSpinner.classList.remove('d-none');
        loginBtn.disabled = true;
    }
    
    // Ocultar loading
    function hideLoading() {
        btnText.classList.remove('d-none');
        btnSpinner.classList.add('d-none');
        loginBtn.disabled = false;
    }
    
    // Validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Limpiar validaciones
    function clearValidation() {
        emailInput.classList.remove('is-invalid');
        passwordInput.classList.remove('is-invalid');
    }
    
    // Validar formulario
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
    
    // Credenciales de prueba click
    document.querySelectorAll('.credential-card').forEach(card => {
        card.addEventListener('click', () => {
            const email = card.querySelector('.text-primary').textContent;
            emailInput.value = email;
            passwordInput.value = 'contraseña';
            passwordInput.focus();
        });
    });
    
    // Manejar el envío del formulario
    loginForm.addEventListener('submit', async (event) => {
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
        
        const loginData = {
            email: emailInput.value.trim(),
            password: passwordInput.value.trim()
        };
        
        console.log('📤 Enviando datos al backend:', loginData);
        
        try {
            // ✅ OPCIÓN 1: Usar URL completa al puerto 4000
            const url = 'http://localhost:3000/validar';
            console.log('🌐 Conectando a:', url);
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(loginData)
            });
            
            console.log('📡 Status de respuesta:', response.status);
            console.log('📡 Response OK?', response.ok);
            
            // Verificar si hay contenido
            const responseText = await response.text();
            console.log('📦 Respuesta cruda:', responseText);
            
            if (!responseText) {
                throw new Error('El servidor no respondió con datos');
            }
            
            let data;
            try {
                data = JSON.parse(responseText);
            } catch (e) {
                console.error('Error al parsear JSON:', e);
                throw new Error('La respuesta del servidor no es válida');
            }
            
            if (response.ok && data.message === 'Login exitoso') {
                // Login exitoso
                await Swal.fire({
                    icon: 'success',
                    title: '¡Bienvenido!',
                    text: `Hola ${data.client.nombre || data.client.email}`,
                    confirmButtonColor: '#667eea',
                    timer: 2000,
                    timerProgressBar: true,
                    showConfirmButton: false
                });
                
                // Guardar información del usuario
                sessionStorage.setItem('user', JSON.stringify(data.client));
                
                // Redirigir al dashboard
                setTimeout(() => {
                    window.location.href = 'http://localhost:3000/pages/dashboard.html';
                }, 2000);
                
            } else {
                // Login fallido
                await Swal.fire({
                    icon: 'error',
                    title: 'Credenciales inválidas',
                    text: data.message || 'Email o contraseña incorrectos',
                    confirmButtonColor: '#667eea'
                });
                
                passwordInput.value = '';
                passwordInput.focus();
            }
            
        } catch (error) {
            console.error('❌ Error detallado:', error);
            await Swal.fire({
                icon: 'error',
                title: 'Error de conexión',
                text: `No se pudo conectar con el servidor en http://localhost:4000\n\nAsegúrate de que el backend esté corriendo.\n\nError: ${error.message}`,
                confirmButtonColor: '#667eea'
            });
        } finally {
            hideLoading();
        }
    });
    
    // Limpiar validación al escribir
    emailInput.addEventListener('input', () => {
        emailInput.classList.remove('is-invalid');
    });
    
    passwordInput.addEventListener('input', () => {
        passwordInput.classList.remove('is-invalid');
    });
});