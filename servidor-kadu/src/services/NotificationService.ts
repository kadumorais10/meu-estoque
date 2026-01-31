import { prisma } from "../prisma/client";

interface LowStockProduct {
  id: number;
  name: string;
  sku: string;
  quantity: number;
  min_quantity: number;
  deficit: number;
}

class NotificationService {
  /**
   * Verifica se um produto específico está com estoque baixo
   */
  async checkLowStock(productId: number): Promise<void> {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return;
    }

    if (product.quantity <= product.min_quantity) {
      this.notifyLowStock({
        id: product.id,
        name: product.name,
        sku: product.sku,
        quantity: product.quantity,
        min_quantity: product.min_quantity,
        deficit: product.min_quantity - product.quantity,
      });
    }
  }

  /**
   * Retorna todos os produtos com estoque baixo
   */
  async getLowStockProducts(): Promise<LowStockProduct[]> {
    const products = await prisma.product.findMany({
      where: {
        quantity: {
          lte: prisma.product.fields.min_quantity,
        },
      },
      orderBy: {
        quantity: "asc",
      },
    });

    return products.map((product) => ({
      id: product.id,
      name: product.name,
      sku: product.sku,
      quantity: product.quantity,
      min_quantity: product.min_quantity,
      deficit: product.min_quantity - product.quantity,
    }));
  }

  /**
   * Envia notificação de estoque baixo
   * Por enquanto apenas loga no console, mas pode ser estendido para email, SMS, etc.
   */
  private notifyLowStock(product: LowStockProduct): void {
    const timestamp = new Date().toISOString();
    
    console.log("\n" + "=".repeat(60));
    console.log("⚠️  ALERTA DE ESTOQUE BAIXO");
    console.log("=".repeat(60));
    console.log(`Timestamp: ${timestamp}`);
    console.log(`Produto: ${product.name} (SKU: ${product.sku})`);
    console.log(`Quantidade atual: ${product.quantity}`);
    console.log(`Quantidade mínima: ${product.min_quantity}`);
    console.log(`Déficit: ${product.deficit} unidade(s)`);
    console.log("=".repeat(60) + "\n");

    // Aqui você pode adicionar outras formas de notificação:
    // - Enviar email
    // - Enviar SMS
    // - Enviar notificação push
    // - Salvar em banco de dados de notificações
    // - Integrar com sistemas de terceiros (Slack, Discord, etc.)
  }

  /**
   * Verifica todos os produtos e retorna estatísticas de estoque baixo
   */
  async getLowStockSummary() {
    const lowStockProducts = await this.getLowStockProducts();
    
    const critical = lowStockProducts.filter(p => p.quantity === 0);
    const warning = lowStockProducts.filter(p => p.quantity > 0 && p.quantity <= p.min_quantity);

    return {
      total: lowStockProducts.length,
      critical: critical.length,
      warning: warning.length,
      products: lowStockProducts,
    };
  }
}

export const notificationService = new NotificationService();
