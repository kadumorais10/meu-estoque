"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productService = void 0;
const client_1 = require("../prisma/client");
class ProductService {
    async createProduct(name, sku, description, price, quantity, min_quantity) {
        const exists = await client_1.prisma.product.findUnique({ where: { sku } });
        if (exists)
            throw new Error("SKU já cadastrado.");
        return client_1.prisma.product.create({
            data: {
                name,
                sku,
                description,
                price,
                quantity,
                min_quantity,
            },
        });
    }
    async getAllProducts() {
        return client_1.prisma.product.findMany();
    }
    async getProductById(id) {
        const product = await client_1.prisma.product.findUnique({ where: { id } });
        if (!product)
            throw new Error("Produto não encontrado.");
        return product;
    }
    async updateProduct(id, data) {
        return client_1.prisma.product.update({
            where: { id },
            data,
        });
    }
    async deleteProduct(id) {
        await client_1.prisma.product.delete({ where: { id } });
        return { message: "Produto deletado com sucesso." };
    }
}
exports.productService = new ProductService();
