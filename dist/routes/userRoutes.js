"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userService_1 = require("../services/userService");
const data_source_1 = require("../configs/data-source");
const userEntity_1 = require("../entities/userEntity");
const router = (0, express_1.Router)();
/**
 * @openapi
 * /api/user/create:
 *   post:
 *     summary: Crea un usuario en BD
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Creación exitosa
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.post('/create', async (req, res) => {
    try {
        const { email, password, role } = req.body;
        const userRepo = data_source_1.AppDataSource.getRepository(userEntity_1.UserEntity);
        const newUser = userRepo.create({ email, password, role });
        const savedUser = await userRepo.save(newUser);
        res.status(201).json(savedUser);
    }
    catch (error) {
        console.error('Error al crear usuario:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});
/**
 * @openapi
 * /api/user/all:
 *   get:
 *     summary: Obtiene todos los usuarios
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   email:
 *                     type: string
 *                   role:
 *                     type: array
 *                     items:
 *                       type: string
 */
router.get('/all', async (req, res) => {
    try {
        const users = await (0, userService_1.getAllUsers)();
        res.json(users);
    }
    catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});
exports.default = router;
