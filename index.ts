import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifyEnv from '@fastify/env';
import fastifySensible from '@fastify/sensible';

const fastify = Fastify({ logger: true });

// register cors
await fastify.register(cors, {
    // put your options here
});
await fastify.register(fastifyEnv, {
    dotenv: true,
    schema: {
        required: ['PORT', 'JWT_SECRET'],
        properties: {
            PORT: { type: 'string', default: 3000 },
            JWT_SECRET: { type: 'string', default: 'lagawelujablipistick' },
        },
    },
});
await fastify.register(fastifySensible);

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
