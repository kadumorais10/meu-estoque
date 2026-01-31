import { Router } from "express";
import { notificationsController } from "../controllers/NotificationsController";

const router = Router();

// GET /notifications/low-stock - Lista produtos com estoque baixo
router.get("/low-stock", notificationsController.getLowStockProducts);

// GET /notifications/summary - Resumo de estoque baixo
router.get("/summary", notificationsController.getLowStockSummary);

// GET /notifications/check/:id - Verifica estoque de um produto específico
router.get("/check/:id", notificationsController.checkProductStock);

export default router;
