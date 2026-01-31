"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.movementsService = void 0;
const client_1 = require("../prisma/client");
const NotificationService_1 = require("./NotificationService");
class MovementsService {
    async create(productId, type, quantity, reason) {
        const product = await client_1.prisma.product.findUnique({
            where: { id: productId },
        });
        if (!product)
            throw new Error("Produto não encontrado.");
        if (quantity < 0)
            throw new Error("Quantidade inválida.");
        const previousQuantity = product.quantity;
        let newQuantity = previousQuantity;
        switch (type) {
            case "IN":
                if (quantity <= 0) {
                    throw new Error("Quantidade deve ser maior que zero.");
                }
                newQuantity = previousQuantity + quantity;
                break;
            case "OUT":
            case "LOSS":
                if (quantity <= 0) {
                    throw new Error("Quantidade deve ser maior que zero.");
                }
                if (previousQuantity < quantity) {
                    throw new Error("Estoque insuficiente.");
                }
                newQuantity = previousQuantity - quantity;
                break;
            case "ADJUST":
                // quantity é o valor FINAL do estoque
                newQuantity = quantity;
                break;
            default:
                throw new Error("Tipo de movimentação inválido.");
        }
        // Atualiza estoque
        await client_1.prisma.product.update({
            where: { id: productId },
            data: { quantity: newQuantity },
        });
        // Registra movimentação
        const movement = await client_1.prisma.stockMovement.create({
            data: {
                product_id: productId,
                type,
                quantity,
                previous_quantity: previousQuantity,
                new_quantity: newQuantity,
                reason,
            },
        });
        // Verifica se o estoque está baixo e notifica
        await NotificationService_1.notificationService.checkLowStock(productId);
        return movement;
    }
    async listByProduct(productId) {
        return client_1.prisma.stockMovement.findMany({
            where: { product_id: productId },
            orderBy: { created_at: "desc" },
        });
    }
}
exports.movementsService = new MovementsService();
