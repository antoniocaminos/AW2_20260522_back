// src/services/encryptService.js
import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;

/**
 * Encripta una contraseña
 * @param {string} password - Contraseña en texto plano
 * @returns {Promise<string>} - Contraseña encriptada (hash)
 */
export const encryptPassword = async (password) => {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    return await bcrypt.hash(password, salt);
};

/**
 * Compara una contraseña con su hash
 * @param {string} password - Contraseña en texto plano
 * @param {string} hash - Hash almacenado
 * @returns {Promise<boolean>} - true si coinciden
 */
export const comparePassword = async (password, hash) => {
    return await bcrypt.compare(password, hash);
};