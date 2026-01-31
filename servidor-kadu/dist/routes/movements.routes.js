"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const MovementsController_1 = require("../controllers/MovementsController");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const permission_middleware_1 = require("../middlewares/permission.middleware");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
// Criar movimentação
router.post("/", auth_middleware_1.authMiddleware, (0, permission_middleware_1.permissionMiddleware)([
    client_1.UserType.ADMIN,
    client_1.UserType.GERENTE,
    client_1.UserType.OPERADOR,
]), MovementsController_1.movementsController.create);
// Listar movimentações por produto
router.get("/product/:productId", auth_middleware_1.authMiddleware, MovementsController_1.movementsController.listByProduct);
exports.default = router;
