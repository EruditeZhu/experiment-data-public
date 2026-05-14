/**
 * Domestic Financing Event Type Definitions
 */

/** Financing event class */
export class FinancingEvent {
  constructor(
    public readonly id: number,
    public readonly projectName: string,
    public readonly industry: string,
    public readonly subField: string,
    public readonly business: string,
    public readonly region: string,
    public readonly round: string,
    public readonly date: string,
    public readonly amount: string,
    public readonly investors: string,
    public readonly description: string,
    public readonly fa?: string,
  ) {}

  getAmountNumeric(): number {
    if (this.amount === "未披露") return 0;
    const match = this.amount.match(/([\d.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  getAmountUnit(): string {
    if (this.amount === "未披露") return "未知";
    if (this.amount.includes("亿")) return "亿人民币";
    if (this.amount.includes("万")) return "万人民币";
    return "人民币";
  }

  isEarlyStage(): boolean {
    const early = ["天使轮", "种子轮", "Pre-A轮", "A轮", "A+轮"];
    return early.some(r => this.round.includes(r));
  }

  getInvestorList(): string[] {
    return this.investors.split(",").map(s => s.trim()).filter(Boolean);
  }
}

/** Financing summary statistics */
export class FinancingSummary {
  constructor(public readonly events: FinancingEvent[]) {}

  byIndustry(): Record<string, number> {
    const result: Record<string, number> = {};
    for (const e of this.events) {
      result[e.industry] = (result[e.industry] || 0) + 1;
    }
    return result;
  }

  byRegion(): Record<string, number> {
    const result: Record<string, number> = {};
    for (const e of this.events) {
      const province = e.region.split("-")[0];
      result[province] = (result[province] || 0) + 1;
    }
    return result;
  }

  byRound(): Record<string, number> {
    const result: Record<string, number> = {};
    for (const e of this.events) {
      result[e.round] = (result[e.round] || 0) + 1;
    }
    return result;
  }

  earlyStageRatio(): number {
    if (this.events.length === 0) return 0;
    const early = this.events.filter(e => e.isEarlyStage()).length;
    return early / this.events.length;
  }
}
