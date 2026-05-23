import express from 'express';// Importamos Express para crear el servidor
import fs from 'fs/promises';// Importamos el módulo de filesystem para leer y escribir archivos
import dotenv from 'dotenv';// Importamos dotenv para manejar variables de entorno
import cors from 'cors';// Importamos cors para manejar las políticas de CORS
import { validar, generarToken, verificarToken } from './routes/clientes.routes.js';// Importamos las funciones de validación y manejo de JWT desde el archivo de rutas
/* zona de config .env */
dotenv.config();

const app = express();// Creamos una instancia de Express para poder llamar a sus métodos y configurar el servidor
const puertoENV = process.env.PORT || 3000; // Obtenemos el puerto desde las variables de entorno

// ========== ✅ CONFIGURACIÓN CORS CORREGIDA ==========
const allowedOrigins = [ // Agrega aquí los orígenes permitidos para tu frontend podemos agregar individualemte o permitir todos con '*'
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:4000'
];

/* const corsOptions = {// Función personalizada para validar el origen de la solicitud
    origin: function (origin, callback) {// Permitir solicitudes desde orígenes permitidos
        // Permitir peticiones sin origen (Postman, etc.)
        if (!origin) return callback(null, true);// Validar si el origen está en la lista de permitidos
        
        if (allowedOrigins.indexOf(origin) !== -1) {// Si el origen es permitido, permitir la solicitud el -1 indica que no se encontró el origen en la lista, por lo que se permite la solicitud
            callback(null, true);
        } else {
            console.log('❌ Origen bloqueado por CORS:', origin);// Si el origen no es permitido, bloquear la solicitud
            callback(new Error('Origen no permitido por CORS'));// Enviar un error indicando que el origen no está permitido
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],// declaramos que metodos http van a ser permitidos, en este caso solo el post para el login y get para obtener los clientes, pero podemos agregar mas si es necesario
    allowedHeaders: ['Content-Type', 'Authorization'], // Especificamos los encabezados permitidos, incluyendo Authorization para enviar el token JWT
    credentials: true,// Permitir el envío de cookies y encabezados de autenticación
    optionsSuccessStatus: 200//devolver 200 en lugar de 204 para las solicitudes OPTIONS, lo que puede ayudar a evitar problemas con algunos navegadores que no manejan correctamente los códigos de estado 204 en las respuestas a las solicitudes preflight de CORS
}; */
// ========== ✅ CONFIGURACIÓN CORS DEFINITIVA ==========
// Permite CUALQUIER puerto en localhost (5500, 3000, 4000, 55794, etc.)
const corsOptions = {
    origin: function (origin, callback) {
        // Permitir peticiones sin origen (Postman, apps móviles, etc.)
        if (!origin) {
            console.log('✅ CORS: Petición sin origen (Postman) permitida');
            return callback(null, true);
        }
        
        // ✅ Expresión regular para permitir cualquier localhost con cualquier puerto
        const localhostRegex = /^(http:\/\/)(localhost|127\.0\.0\.1):[0-9]+$/;
        
        if (localhostRegex.test(origin)) {
            console.log('✅ CORS: Origen permitido:', origin);
            callback(null, true);
        } else {
            console.log('❌ CORS: Origen bloqueado:', origin);
            callback(new Error('Origen no permitido por CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
};

//app.use(cors(corsOptions));
app.use(cors(corsOptions));//llamamos a express por medio de app y le decimos que use cors con las opciones que definimos anteriormente, esto habilita CORS en nuestro servidor con la configuración personalizada que hemos establecido para permitir solo los orígenes especificados y manejar adecuadamente las solicitudes preflight de CORS.

// ========== MIDDLEWARES ==========
app.use(express.json());// Middleware para parsear el cuerpo de las solicitudes como JSON, esto es necesario para poder acceder a los datos enviados en el cuerpo de las solicitudes POST, PUT, etc. a través de req.body

// ========== FUNCIONES CRUD ==========
const archivoClientes = './data/clientes.json';

const leerClientes = async () => {
    const data = await fs.readFile(archivoClientes, 'utf-8');
    return JSON.parse(data);
};

const guardarClientes = async (clientes) => {
    await fs.writeFile(archivoClientes, JSON.stringify(clientes, null, 2));
};

// ========== RUTAS PÚBLICAS ==========
app.get('/', (req, res) => {
    res.send('API funcionando - Backend Multi-Repo');
});

// Ruta de health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Servidor funcionando correctamente' });
});

// Login - Devuelve token JWT
app.post('/validar', validar, (req, res) => {
    const token = generarToken(req.user);
    
    res.json({
        success: true,
        message: 'Login exitoso',
        token: token,
        client: {
            id: req.user.id,
            nombre: req.user.nombre,
            email: req.user.email
        }
    });
});

// ========== MIDDLEWARE DE AUTENTICACIÓN ==========
const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token no proporcionado' });
    }
    
    const token = authHeader.split(' ')[1];
    const decoded = verificarToken(token);
    
    if (!decoded) {
        return res.status(401).json({ error: 'Token inválido o expirado' });
    }
    
    req.user = decoded;
    next();
};

// ========== RUTAS PROTEGIDAS ==========
app.get('/clientes', requireAuth, async (req, res) => {
    try {
        const clientes = await leerClientes();
        const clientesSeguros = clientes.map(({ password, ...resto }) => resto);
        res.json(clientesSeguros);
    } catch (error) {
        res.status(500).json({ error: 'Error al leer los datos.' });
    }
});

app.post('/clientes', requireAuth, async (req, res) => {
    try {
        const clientes = await leerClientes();
        const nuevoCliente = req.body;

        if (!nuevoCliente.nombre) {
            return res.status(400).json({ error: "Falta el campo 'nombre'" });
        }
        
        nuevoCliente.id = clientes.length > 0 ? clientes.at(-1).id + 1 : 1;
        clientes.push(nuevoCliente);
        await guardarClientes(clientes);

        const { password, ...clienteSeguro } = nuevoCliente;
        res.status(201).json(clienteSeguro);
    } catch (error) {
        res.status(500).json({ error: 'Error al guardar el cliente.' });
    }
});

app.put('/clientes/:id', requireAuth, async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        if (isNaN(id)) {
            return res.status(400).json({ error: "El ID debe ser un número válido" });
        }
        
        const clientes = await leerClientes();
        const index = clientes.findIndex(c => c.id === id);
        
        if (index === -1) {
            return res.status(404).json({ error: `Cliente con ID ${id} no encontrado` });
        }
        
        const datosActualizados = req.body;
        
        if (datosActualizados.id && datosActualizados.id !== id) {
            return res.status(400).json({ error: "No está permitido cambiar el ID del cliente" });
        }
        
        if (datosActualizados.nombre && datosActualizados.nombre.trim() === '') {
            return res.status(400).json({ error: "El nombre no puede estar vacío" });
        }
        
        const clienteActualizado = { ...clientes[index], ...datosActualizados };
        clientes[index] = clienteActualizado;
        await guardarClientes(clientes);
        
        const { password, ...clienteSeguro } = clienteActualizado;
        res.status(200).json({
            mensaje: "Cliente actualizado exitosamente",
            cliente: clienteSeguro
        });
        
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar el cliente.' });
    }
});

app.delete('/clientes/:id', requireAuth, async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        let clientes = await leerClientes();
        const index = clientes.findIndex(c => c.id === id);
        
        if (index !== -1) {
            const eliminado = clientes.splice(index, 1);
            await guardarClientes(clientes);
            const { password, ...eliminadoSeguro } = eliminado[0];
            res.json(eliminadoSeguro);
        } else {
            res.status(404).json({ mensaje: "Cliente no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el cliente.' });
    }
});

// ========== INICIAR SERVIDOR ==========
app.listen(puertoENV, () => {
    console.log(`✅ Backend corriendo en http://localhost:${puertoENV}`);
    console.log(`🔒 CORS habilitado para: ${allowedOrigins.join(', ')}`);
    console.log(`🔐 JWT activado para autenticación`);
});