// scripts/generate-hashes.js
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

const generateHash = async (password) => {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const hash = await bcrypt.hash(password, salt);
    console.log(`Contraseña: "${password}" → Hash: ${hash}`);
    return hash;
};

// Generar hashes para las contraseñas que usas
const passwords = ['123456', 'contraseña'];

console.log('🔐 Generando hashes para bcrypt...\n');
for (const pass of passwords) {
    await generateHash(pass);
}
console.log('\n✅ Copia estos hashes a tu archivo clientes.json');