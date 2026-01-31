"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductsController_1 = require("../controllers/ProductsController");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const permission_middleware_1 = require("../middlewares/permission.middleware");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
// Criar produto
router.post("/", auth_middleware_1.authMiddleware, (0, permission_middleware_1.permissionMiddleware)([client_1.UserType.ADMIN, client_1.UserType.GERENTE]), ProductsController_1.productController.create);
// Listar todos
router.get("/", auth_middleware_1.authMiddleware, ProductsController_1.productController.getAll);
// Buscar por id
router.get("/:id", auth_middleware_1.authMiddleware, ProductsController_1.productController.getById);
// Atualizar
router.put("/:id", auth_middleware_1.authMiddleware, (0, permission_middleware_1.permissionMiddleware)([client_1.UserType.ADMIN, client_1.UserType.GERENTE]), ProductsController_1.productController.update);
// Deletar
router.delete("/:id", auth_middleware_1.authMiddleware, (0, permission_middleware_1.permissionMiddleware)([client_1.UserType.ADMIN]), ProductsController_1.productController.delete);
exports.default = router;
