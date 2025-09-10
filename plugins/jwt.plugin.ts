// plugins/auth.ts
import fastifyPlugin from 'fastify-plugin';
import type { FastifyReply, FastifyRequest } from 'fastify';
import fastifyJwt from '@fastify/jwt';

export default fastifyPlugin(async function (fastify, opts) {
    // Register JWT plugin
    fastify.register(fastifyJwt, {
        secret: process.env.JWT_SECRET || 'your-fallback-secret-key',
    });

    // Wait for the plugin to be ready
    await fastify.ready();

    // Check if authenticate decorator already exists
    if (!fastify.hasDecorator('authenticate')) {
        fastify.decorate(
            'authenticate',
            async function (request: FastifyRequest, reply: FastifyReply) {
                try {
                    await request.jwtVerify();
                } catch (err) {
                    reply.status(401).send({
                        error: 'Unauthorized',
                        message: 'Invalid or missing token',
                    });
                }
            }
        );
    }
});
declare module 'fastify' {
    interface FastifyInstance {
        authenticate: (
            request: FastifyRequest,
            reply: FastifyReply
        ) => Promise<void>;
    }
}
