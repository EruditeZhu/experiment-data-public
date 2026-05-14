/**
 * Research Methodology Framework Type Definitions
 * Covers BCG Matrix, SWOT, Five Views Three Decisions, and 200+ methodologies
 */

export type MethodologyUsageType =
  | "定量/综合分析框架模型"
  | "定性分析框架模型"
  | "思维原则/决策流程"
  | "定量/综合分析框架"
  | "定性分析框架";

export type PublisherType =
  | "知名研究机构/咨询公司"
  | "学术界/商学院"
  | "知名企业"
  | "学术界"
  | "政府相关单位"
  | "非营利性机构";

/** Methodology framework base class */
export class Methodology {
  constructor(
    public readonly name: string,
    public readonly publisher: string,
    public readonly publisherType: PublisherType,
    public readonly applicableFields: string[],
    public readonly description: string,
    public readonly usage: string,
    public readonly reference?: string,
  ) {}

  getSummary(): string {
    const desc = this.description.length > 100
      ? this.description.substring(0, 100) + "..."
      : this.description;
    return `${this.name} (${this.publisher}): ${desc}`;
  }

  isApplicableTo(field: string): boolean {
    return this.applicableFields.some(f => f.includes(field));
  }

  isQuantitative(): boolean {
    return this.usage.includes("定量");
  }

  isStrategic(): boolean {
    return this.applicableFields.some(f => f.includes("战略管理"));
  }
}

export type BCGProductType = "star" | "cashcow" | "question" | "dog";

export interface BCGPosition {
  name: string;
  marketGrowth: "high" | "low";
  relativeShare: "high" | "low";
  productType: BCGProductType;
}

/** BCG Matrix analysis class */
export class BCGMatrix {
  constructor(public readonly name: string = "BCG矩阵") {}

  classify(growth: number, share: number): BCGProductType {
    if (growth >= 0.1 && share >= 1.0) return "star";
    if (growth < 0.1 && share >= 1.0) return "cashcow";
    if (growth >= 0.1 && share < 1.0) return "question";
    return "dog";
  }

  getStrategy(type: BCGProductType): string {
    const strategies: Record<BCGProductType, string> = {
      star: "加大投资，扩大市场份额，保持行业领导地位",
      cashcow: "维持现状，控制成本，产生现金流支持明星和问题业务",
      question: "选择性投资，有潜力者转为明星，无潜力者果断退出",
      dog: "缩减投资或退出，将资源转移到更有前景的业务",
    };
    return strategies[type];
  }
}

export type SWOTQuadrant = "strengths" | "weaknesses" | "opportunities" | "threats";

/** SWOT Analysis Matrix */
export class SWOTMatrix {
  strengths: string[] = [];
  weaknesses: string[] = [];
  opportunities: string[] = [];
  threats: string[] = [];

  constructor(public readonly name: string = "SWOT矩阵") {}

  addStrength(s: string): void { this.strengths.push(s); }
  addWeakness(w: string): void { this.weaknesses.push(w); }
  addOpportunity(o: string): void { this.opportunities.push(o); }
  addThreat(t: string): void { this.threats.push(t); }

  getSOStrategy(): string[] {
    return this.strengths.flatMap(s =>
      this.opportunities.map(o => `利用"${s}"把握"${o}"`)
    );
  }

  getWTStrategy(): string[] {
    return this.weaknesses.flatMap(w =>
      this.threats.map(t => `规避"${w}"与"${t}"的双重风险`)
    );
  }
}

export type FiveViewsDimension = "industry" | "market" | "competitor" | "self" | "opportunity";
export type ThreeDeterminations = "strategicControlPoint" | "target" | "strategy";

/** Five Views Three Decisions Framework */
export class FiveViewsThreeDeterminations {
  industry: string = "";
  market: string = "";
  competitor: string = "";
  self: string = "";
  opportunity: string = "";
  strategicControlPoint: string = "";
  target: string = "";
  strategy: string = "";

  constructor(public readonly name: string = "五看三定") {}

  getFiveViewsSummary(): Record<FiveViewsDimension, string> {
    return {
      industry: this.industry,
      market: this.market,
      competitor: this.competitor,
      self: this.self,
      opportunity: this.opportunity,
    };
  }

  getThreeDeterminationsSummary(): Record<ThreeDeterminations, string> {
    return {
      strategicControlPoint: this.strategicControlPoint,
      target: this.target,
      strategy: this.strategy,
    };
  }
}
