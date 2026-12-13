import bcrypt from 'bcryptjs';

export const medirFuerzaPassword = (password) => {
    let puntos = 0;
    if (password.length >= 8) puntos++;
    if (/[A-Z]/.test(password)) puntos++;
    if (/[0-9]/.test(password)) puntos++;
    if (/[^A-Za-z0-9]/.test(password)) puntos++;

    if (puntos <= 2) return 'Debil';
    if (puntos === 3) return 'Intermedio';
    return 'Fuerte';
};

export const encriptarPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
};

export const compararPassword = async (passwordIngresada, passwordEncriptada) => {
    return await bcrypt.compare(passwordIngresada, passwordEncriptada);
};