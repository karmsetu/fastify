import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifyEnv from '@fastify/env';
import fastifySensible from '@fastify/sensible';
import mongodbPlugin from './plugins/mongodb.plugin';
import fastifyJwt from '@fastify/jwt';
import jwtPlugin from './plugins/jwt.plugin';
import authRoute from './routes/auth.route';

const fastify = Fastify({ logger: true });

// register cors
fastify.register(cors, {
    // put your options here
});
fastify.register(fastifyEnv, {
    dotenv: true,
    schema: {
        required: ['PORT', 'JWT_SECRET'],
        properties: {
            PORT: { type: 'string', default: 3000 },
            JWT_SECRET: { type: 'string', default: 'lagawelujablipistick' },
        },
    },
});
fastify.register(fastifySensible);
fastify.register(mongodbPlugin);
fastify.register(jwtPlugin);

fastify.register(fastifyJwt, { secret: process.env.JWT_SECRET! });

fastify.register(authRoute, { prefix: '/api/auth' });

fastify.get('/test-db', (req, res) => {
    try {
        const mongoose = fastify.mongoose;
        const connectionState = mongoose.connection.readyState;

        let status = '';
        switch (connectionState) {
            case 0:
                status = 'disconnected';
                break;
            case 1:
                status = 'connected';
                break;
            case 2:
                status = 'connecting';
                break;
            case 3:
                status = 'disconnecting';
                break;

            default:
                status = 'unknown';
                break;
        }
        res.send({ database: status });
    } catch (error) {
        fastify.log.error(error);
        res.status(500).send({ error: 'failed to cehck database' });
        process.exit(1);
    }
});
fastify.get('/', function (request, reply) {
    reply.send({ hello: 'world' });
});

// Run the server!

const port = Number(process.env.PORT) || 3000;
const start = async () => {
    try {
        fastify.listen({ port });
        fastify.log.info(`Server is running at http://localhost:${port}`);
    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
};

start();
