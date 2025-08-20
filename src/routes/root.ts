import { Router } from 'express';

const router = Router();

/**
 * @openapi
 * /api/root:
 *   get:
 *     summary: Retorna un saludo
 *     responses:
 *       200:
 *         description: Saludo exitoso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.get('/root', (req, res) => {
  res.json({ message: '¡Hola desde la API!' });
});

export default router;
