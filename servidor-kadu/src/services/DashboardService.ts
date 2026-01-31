import { prisma } from "../prisma/client";

class DashboardService {
  async summary() {
    const totalProducts = await prisma.product.count();

    // Busca produtos onde quantity <= min_quantity
    const products = await prisma.product.findMany({
      select: {
        quantity: true,
        min_quantity: true,
      },
    });

    const lowStock = products.filter(
      (p) => p.quantity <= p.min_quantity
    ).length;

    const totalItems = await prisma.product.aggregate({
      _sum: {
        quantity: true,
      },
    });

    return {
      totalProducts,
      lowStock,
      totalItems: totalItems._sum.quantity ?? 0,
    };
  }
}

export const dashboardService = new DashboardService();
