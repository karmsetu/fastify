import type { FastifyInstance } from 'fastify';
import {
    forgotPassword,
    login,
    register,
    logout,
    resetPassword,
} from '../controllers/auth.controller';

export default async function (fastify: FastifyInstance) {
    fastify.post('/register', register);
    fastify.post('/login', login);
    fastify.post('/forgot-password', forgotPassword);
    fastify.post('/reset-password/:token', resetPassword);
    fastify.post('/logout', { preHandler: [fastify.authenticate] }, logout);
}
