/**
 * Sports Industry Policy Type Definitions
 */

/** Sports policy class */
export class SportsPolicy {
  constructor(
    public readonly name: string,
    public readonly publishDate: string,
    public readonly issuer: string,
    public readonly keywords: string[],
    public readonly keyPoints: string,
    public readonly link: string,
  ) {}

  getKeywordList(): string[] {
    return this.keywords.map(k => k.trim()).filter(Boolean);
  }

  hasKeyword(keyword: string): boolean {
    return this.getKeywordList().some(k => k.includes(keyword));
  }

  isDigitalRelated(): boolean {
    const terms = ["数字化", "智能", "大数据", "5G", "上云", "智慧"];
    return terms.some(t => this.hasKeyword(t));
  }

  isFitnessRelated(): boolean {
    return this.hasKeyword("全民健身");
  }
}

/** Policy keyword analysis */
export class PolicyKeywordAnalysis {
  constructor(public readonly policies: SportsPolicy[]) {}

  getAllKeywords(): string[] {
    const set = new Set<string>();
    for (const p of this.policies) {
      for (const k of p.getKeywordList()) {
        set.add(k);
      }
    }
    return Array.from(set).sort();
  }

  keywordFrequency(): Array<{ keyword: string; count: number }> {
    const freq: Record<string, number> = {};
    for (const p of this.policies) {
      for (const k of p.getKeywordList()) {
        freq[k] = (freq[k] || 0) + 1;
      }
    }
    return Object.entries(freq)
      .map(([keyword, count]) => ({ keyword, count }))
      .sort((a, b) => b.count - a.count);
  }

  byIssuer(): Record<string, SportsPolicy[]> {
    const result: Record<string, SportsPolicy[]> = {};
    for (const p of this.policies) {
      if (!result[p.issuer]) result[p.issuer] = [];
      result[p.issuer].push(p);
    }
    return result;
  }
}
