// modelos/usuarioModelo.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/bd.js';

export const Usuario = sequelize.define('usuarios', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    password: { type: DataTypes.STRING(255), allowNull: false },
    rol: { type: DataTypes.ENUM('admin', 'user'), defaultValue: 'user' },
    intentos_fallidos: { type: DataTypes.INTEGER, defaultValue: 0 },
    bloqueado_hasta: { type: DataTypes.DATE, allowNull: true },
    estado: { type: DataTypes.BOOLEAN, defaultValue: true },
    // 👇 NUEVOS CAMPOS
    reset_token: { type: DataTypes.STRING(255), allowNull: true },
    reset_token_expira: { type: DataTypes.DATE, allowNull: true }
}, { tableName: 'usuarios' });