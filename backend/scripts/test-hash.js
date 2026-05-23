// test-hash.js (crea este archivo temporal en la raíz del backend)
import bcrypt from 'bcryptjs';

const password = 'contraseña';
const hash = '$2a$10$L9qo8uLOickgx2ZMRZoMy.Mr7vHqQ8xM9tKqXqXqXqXqXqXqXq'; // El que tienes en tu JSON

const isValid = await bcrypt.compare(password, hash);
console.log('¿La contraseña "contraseña" coincide con el hash?', isValid);

// Generar un nuevo hash para verificar
const salt = await bcrypt.genSalt(10);
const newHash = await bcrypt.hash(password, salt);
console.log('Nuevo hash para "contraseña":', newHash);