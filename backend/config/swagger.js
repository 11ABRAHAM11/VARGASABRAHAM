// config/swagger.js
import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API del Sistema de Guardarropa Virtual (SGV)',
            version: '1.0.0',
            description: 'Documentación oficial del backend para la gestión de prendas y usuarios.',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor Local de Desarrollo',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                }
            }
        }
    },
    // Forzamos las rutas absolutas a los archivos exactos para que Windows no falle
    apis: [
        path.resolve(__dirname, '../rutas/authRutas.js'),
        path.resolve(__dirname, '../rutas/prendaRutas.js')
    ], 
};

export const swaggerSpec = swaggerJSDoc(options);