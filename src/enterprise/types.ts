/**
 * Enterprise Overview Type Definitions
 */

/** Enterprise basic information */
export class Enterprise {
  constructor(
    public readonly name: string,
    public readonly companyType: string,
    public readonly registeredCapital: string,
    public readonly province: string,
    public readonly establishedDate: string,
  ) {}

  getEstablishedYear(): number {
    const match = this.establishedDate.match(/(\d{4})/);
    return match ? parseInt(match[1]) : 0;
  }

  isGuangdong(): boolean {
    return this.province === "广东";
  }

  getAge(): number {
    const year = this.getEstablishedYear();
    return year > 0 ? new Date().getFullYear() - year : 0;
  }
}

/** Enterprise analysis */
export class EnterpriseAnalysis {
  constructor(public readonly enterprises: Enterprise[]) {}

  byProvince(): Record<string, number> {
    const result: Record<string, number> = {};
    for (const e of this.enterprises) {
      result[e.province] = (result[e.province] || 0) + 1;
    }
    return result;
  }
}
