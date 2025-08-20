"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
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
exports.default = router;
