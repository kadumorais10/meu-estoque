import { Request, Response } from "express";
import { notificationService } from "../services/NotificationService";

class NotificationsController {
  /**
   * Retorna todos os produtos com estoque baixo
   */
  async getLowStockProducts(req: Request, res: Response) {
    try {
      const products = await notificationService.getLowStockProducts();
      res.json(products);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * Retorna resumo de produtos com estoque baixo
   */
  async getLowStockSummary(req: Request, res: Response) {
    try {
      const summary = await notificationService.getLowStockSummary();
      res.json(summary);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  /**
   * Verifica estoque baixo de um produto específico
   */
  async checkProductStock(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await notificationService.checkLowStock(Number(id));
      res.json({ message: "Verificação de estoque realizada" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
}

export const notificationsController = new NotificationsController();
