"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productController = void 0;
const ProductsService_1 = require("../services/ProductsService");
class ProductController {
    async create(req, res) {
        try {
            const { name, sku, description, price, quantity, min_quantity } = req.body;
            const product = await ProductsService_1.productService.createProduct(name, sku, description, Number(price), Number(quantity), Number(min_quantity));
            res.status(201).json(product);
        }
        catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
    async getAll(req, res) {
        const products = await ProductsService_1.productService.getAllProducts();
        res.json(products);
    }
    async getById(req, res) {
        try {
            const { id } = req.params;
            const product = await ProductsService_1.productService.getProductById(Number(id));
            res.json(product);
        }
        catch (err) {
            res.status(404).json({ error: err.message });
        }
    }
    async update(req, res) {
        try {
            const { id } = req.params;
            const { name, description, price, quantity, min_quantity, } = req.body;
            const product = await ProductsService_1.productService.updateProduct(Number(id), { name,
                description,
                price: price !== undefined ? Number(price) : undefined,
                quantity: quantity !== undefined ? Number(quantity) : undefined,
                min_quantity: min_quantity !== undefined ? Number(min_quantity) : undefined, });
            res.json(product);
        }
        catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
    async delete(req, res) {
        try {
            const { id } = req.params;
            const result = await ProductsService_1.productService.deleteProduct(Number(id));
            res.json(result);
        }
        catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
}
exports.productController = new ProductController();
