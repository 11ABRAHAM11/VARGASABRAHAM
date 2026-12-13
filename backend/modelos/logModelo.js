import { DataTypes } from 'sequelize';
import { sequelize } from '../config/bd.js';

export const Log = sequelize.define('logs_acceso', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    usuario_id: { type: DataTypes.INTEGER, allowNull: false },
    ip: { type: DataTypes.STRING(50), allowNull: false },
    evento: { type: DataTypes.ENUM('INGRESO', 'SALIDA', 'FALLO_LOGIN', 'BLOQUEO'), allowNull: false },
    browser: { type: DataTypes.STRING(255) }
}, { timestamps: false, tableName: 'logs_acceso' });