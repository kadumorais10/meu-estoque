"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.movementsController = void 0;
const MovementsService_1 = require("../services/MovementsService");
class MovementsController {
    async create(req, res) {
        try {
            const { productId, type, quantity, reason } = req.body;
            const movement = await MovementsService_1.movementsService.create(Number(productId), type, Number(quantity), reason);
            res.status(201).json(movement);
        }
        catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
    async listByProduct(req, res) {
        try {
            const { productId } = req.params;
            const movements = await MovementsService_1.movementsService.listByProduct(Number(productId));
            res.json(movements);
        }
        catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
}
exports.movementsController = new MovementsController();
