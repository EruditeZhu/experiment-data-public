/**
 * Taobao Bluetooth Speaker Product Type Definitions
 */

/** Bluetooth speaker product */
export class BluetoothSpeaker {
  constructor(
    public readonly title: string,
    public readonly price: number,
    public readonly monthlySales: number,
    public readonly keyword: string,
    public readonly location: string,
    public readonly estimatedRevenue: number,
  ) {}

  getPriceRange(): "入门" | "中端" | "高端" | "旗舰" {
    if (this.price < 200) return "入门";
    if (this.price < 1000) return "中端";
    if (this.price < 5000) return "高端";
    return "旗舰";
  }

  getSalesLevel(): "爆款" | "热销" | "常规" | "冷门" {
    if (this.monthlySales >= 2000) return "爆款";
    if (this.monthlySales >= 500) return "热销";
    if (this.monthlySales >= 100) return "常规";
    return "冷门";
  }
}

/** Product analysis */
export class ProductAnalysis {
  constructor(public readonly products: BluetoothSpeaker[]) {}

  byPriceRange(): Record<string, number> {
    const result: Record<string, number> = {};
    for (const p of this.products) {
      const range = p.getPriceRange();
      result[range] = (result[range] || 0) + 1;
    }
    return result;
  }

  priceMedian(): number {
    const prices = [...this.products].map(p => p.price).sort((a, b) => a - b);
    const mid = Math.floor(prices.length / 2);
    return prices.length % 2 ? prices[mid] : (prices[mid - 1] + prices[mid]) / 2;
  }

  topBySales(n: number = 10): BluetoothSpeaker[] {
    return [...this.products]
      .sort((a, b) => b.monthlySales - a.monthlySales)
      .slice(0, n);
  }
}
