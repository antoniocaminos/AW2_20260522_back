/* area de importacion */
import { Router } from "express";
import { readFile, writeFile } from 'fs/promises';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { comparePassword } from '../services/encryptService.js';

dotenv.config();

/* area de declaracion */ 
const router = Router();
const clients = JSON.parse(await readFile('./data/clientes.json', 'utf-8'));

// Función para generar token JWT
export const generarToken = (usuario) => {
    const payload = {
        id: usuario.id,
        email: usuario.email,
        nombre: usuario.nombre
    };
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Función para verificar token JWT
export const verificarToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return null;
    }
};

/* VALIDAR CON BCRYPT - CON LOGS DETALLADOS */
export const validar = async (req, res, next) => {
    const clientMail = req.body.email;
    const clientPass = req.body.password;

    console.log('\n🔍 ===== INICIO VALIDACIÓN =====');
    console.log('📧 Email recibido:', clientMail);
    console.log('🔑 Password recibida:', clientPass);
    console.log('📏 Longitud password:', clientPass?.length);

    // 1. Buscar usuario por email
    console.log('🔎 Buscando usuario en la base de datos...');
    const user = clients.find(c => c.email === clientMail);
    
    if (!user) {
        console.log('❌ Usuario NO encontrado');
        return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    console.log('✅ Usuario encontrado:', user.email);
    console.log('📦 Hash almacenado en DB:', user.password);
    console.log('🔤 Tipo de hash:', typeof user.password);

    // 2. Comparar contraseña con bcrypt
    console.log('🔐 Comparando con bcrypt...');
    const isValid = await comparePassword(clientPass, user.password);
    console.log('📊 Resultado de comparación:', isValid);

    if (isValid) {
        console.log('✅ LOGIN EXITOSO con bcrypt');
        req.user = user;
        next();
    } else {
        console.log('❌ LOGIN FALLIDO - Contraseña incorrecta');
        console.log('===== FIN VALIDACIÓN =====\n');
        res.status(401).json({ message: 'Credenciales inválidas' });
    }
};

/* Ruta POST para validar credenciales */
router.post('/validar', validar, (req, res) => {
    const token = generarToken(req.user);
    res.json({
        message: 'Login exitoso',
        token: token,
        client: {
            id: req.user.id,
            nombre: req.user.nombre,
            email: req.user.email
        }
    });
});

export default router;