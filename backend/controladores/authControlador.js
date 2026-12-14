import { Usuario } from '../modelos/usuarioModelo.js';
import { Log } from '../modelos/logModelo.js';
import { medirFuerzaPassword, encriptarPassword, compararPassword } from '../utils/passwordUtils.js';
import jwt from 'jsonwebtoken';
import svgCaptcha from 'svg-captcha';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import crypto from 'crypto';
import { Op } from 'sequelize';

dotenv.config();

export const obtenerCaptcha = (req, res) => {
    const captcha = svgCaptcha.create();
    req.session.captcha = captcha.text; 
    res.status(200).type('svg').send(captcha.data);
};

export const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        const fuerza = medirFuerzaPassword(password);
        
        if (fuerza === 'Debil') {
            return res.status(400).json({ error: 'Contraseña débil. Usa mayúsculas, números y símbolos.' });
        }

        const existe = await Usuario.findOne({ where: { email } });
        if (existe) return res.status(400).json({ error: 'El correo ya está registrado' });

        const passwordEncriptada = await encriptarPassword(password);
        const nuevoUsuario = await Usuario.create({ nombre, email, password: passwordEncriptada, rol: 'admin' });

        res.status(201).json({ mensaje: 'Usuario registrado exitosamente', usuario: nuevoUsuario.email });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const loginUsuario = async (req, res) => {
    try {
        const { email, password, captchaTexto } = req.body;

        if (!captchaTexto || captchaTexto !== req.session.captcha) {
            return res.status(400).json({ error: 'CAPTCHA incorrecto' });
        }

        const usuario = await Usuario.findOne({ where: { email, estado: true } });
        if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

        if (usuario.bloqueado_hasta && usuario.bloqueado_hasta > new Date()) {
            return res.status(403).json({ error: `Cuenta bloqueada. Intente después de las ${usuario.bloqueado_hasta.toLocaleTimeString()}` });
        }

        const passwordCorrecta = await compararPassword(password, usuario.password);
        
        if (!passwordCorrecta) {
            usuario.intentos_fallidos += 1;
            
            if (usuario.intentos_fallidos >= 3) {
                usuario.bloqueado_hasta = new Date(Date.now() + 5 * 60000); // 5 minutos
                await usuario.save();
                await Log.create({ usuario_id: usuario.id, ip: req.ip, evento: 'BLOQUEO', browser: req.headers['user-agent'] });
                return res.status(403).json({ error: 'Límite de intentos alcanzado. Cuenta bloqueada por 5 minutos.' });
            }
            
            await usuario.save();
            await Log.create({ usuario_id: usuario.id, ip: req.ip, evento: 'FALLO_LOGIN', browser: req.headers['user-agent'] });
            return res.status(401).json({ error: `Contraseña incorrecta. Intentos restantes: ${3 - usuario.intentos_fallidos}` });
        }

        usuario.intentos_fallidos = 0;
        usuario.bloqueado_hasta = null;
        await usuario.save();

        const token = jwt.sign({ id: usuario.id, rol: usuario.rol }, process.env.JWT_SECRET, { expiresIn: '2h' });
        await Log.create({ usuario_id: usuario.id, ip: req.ip, evento: 'INGRESO', browser: req.headers['user-agent'] });

        res.status(200).json({ mensaje: 'Login exitoso', token, rol: usuario.rol });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 👇 NUEVA FUNCIÓN DE LOGOUT
export const logoutUsuario = async (req, res) => {
    try {
        const usuario_id = req.usuario.id;

        await Log.create({
            usuario_id: usuario_id,
            ip: req.ip,
            evento: 'SALIDA',
            browser: req.headers['user-agent']
        });

        res.status(200).json({ mensaje: 'Sesión cerrada y registrada en logs' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const olvidePassword = async (req, res) => {
    try {
        const { email } = req.body;
        const usuario = await Usuario.findOne({ where: { email } });

        if (!usuario) return res.status(404).json({ error: 'El correo no está registrado' });

        const token = crypto.randomBytes(20).toString('hex');
        usuario.reset_token = token;
        usuario.reset_token_expira = new Date(Date.now() + 3600000); 
        await usuario.save();

        const testAccount = await nodemailer.createTestAccount();
        const transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: { user: testAccount.user, pass: testAccount.pass }
        });

        const enlace = `https://vargasabraham.vercel.app/reset-password?token=${token}`;

        const info = await transporter.sendMail({
            from: '"SGV Soporte" <soporte@sgv.com>',
            to: usuario.email,
            subject: 'Recuperación de Contraseña - SGV',
            html: `
                <h3>Hola ${usuario.nombre}</h3>
                <p>Has solicitado restablecer tu contraseña.</p>
                <p>Haz clic en el siguiente enlace (válido por 1 hora):</p>
                <a href="${enlace}">Restablecer mi contraseña</a>
            `
        });

        console.log('=========================================');
        console.log('📧 CORREO GENERADO. Enlace de recuperación:');
        console.log(enlace);
        console.log('Ver correo simulado en:', nodemailer.getTestMessageUrl(info));
        console.log('=========================================');

        res.status(200).json({ mensaje: 'Correo enviado. Revisa la consola del backend para el enlace.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const resetPassword = async (req, res) => {
    try {
        const { token, nuevaPassword } = req.body;

        const usuario = await Usuario.findOne({ 
            where: { 
                reset_token: token,
                reset_token_expira: { [Op.gt]: new Date() } 
            } 
        });

        if (!usuario) return res.status(400).json({ error: 'Token inválido o expirado' });

        const fuerza = medirFuerzaPassword(nuevaPassword);
        if (fuerza === 'Debil') return res.status(400).json({ error: 'La nueva contraseña es muy débil.' });

        usuario.password = await encriptarPassword(nuevaPassword);
        usuario.reset_token = null;
        usuario.reset_token_expira = null;
        await usuario.save();

        res.status(200).json({ mensaje: 'Contraseña actualizada exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};