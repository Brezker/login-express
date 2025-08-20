import { Router } from "express";
import { getAllUsers } from '../services/userService';
import { AppDataSource } from "../configs/data-source";
import { UserEntity } from "../entities/userEntity";

const router = Router();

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
    const userRepo = AppDataSource.getRepository(UserEntity);

    const newUser = userRepo.create({ email, password, role });
    const savedUser = await userRepo.save(newUser);

    res.status(201).json(savedUser);
  } catch (error) {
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
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
});

export default router;
