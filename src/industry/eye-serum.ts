import type { IndustryReport } from "./types.js";

/**
 * Eye Serum (眼部精华) Industry Research Report
 * Source: 实验性材料/非结构化/眼部精华.md
 */

export const EYE_SERUM_INDUSTRY: IndustryReport = {
  name: "眼部精华",
  definition: "眼部精华是一种专门针对眼部肌肤研发的护肤品，通常呈凝胶状或液体状，质地清爽且容易吸收。以高浓度活性成分为主，分子结构较小，渗透性强，旨在解决黑眼圈、眼袋、细纹、干燥等眼周问题，并延缓衰老。",

  classifications: [
    { name: "抗衰老型", description: "富含视黄醇、胜肽类活性成分，促进胶原蛋白生成" },
    { name: "急救护理型", description: "针对突发性眼部肌肤问题，见效快" },
    { name: "保湿型", description: "提升眼周肌肤含水量，维持长效水润状态" },
    { name: "抗氧化型", description: "抵御自由基对眼周脆弱肌肤的破坏" },
    { name: "美白型", description: "针对暗沉、色素沉着问题，恢复眼周肌肤明亮度" },
    { name: "去黑眼圈型", description: "改善血液循环、淡化色素沉着" },
    { name: "消肿紧致型", description: "解决水肿或淋巴循环不畅引起的眼袋与浮肿" },
  ],

  characteristics: [
    "市场规模持续扩大",
    "消费者需求细分化",
    "市场竞争激烈",
    "智能科技融合",
    "文化价值重构",
  ],

  developmentHistory: [
    { name: "萌芽期", startYear: 1990, endYear: 2000, characteristics: "国际品牌引入眼部精华概念，本土市场初步启蒙", keyEvents: ["1993年雅诗兰黛进入中国市场", "2000年丸美品牌诞生"] },
    { name: "发展期", startYear: 2001, endYear: 2010, characteristics: "消费者认知逐步建立，市场教育持续", keyEvents: ["2001年中国加入WTO", "2002年丸美提出眼部日夜分时护理"] },
    { name: "高速发展期", startYear: 2011, endYear: 2020, characteristics: "功能细分化，电商渠道推动爆发式增长", keyEvents: ["2016年电商直播兴起", "抗衰老等功能细分化趋势明显"] },
    { name: "震荡期", startYear: 2020, endYear: 2022, characteristics: "政策法规完善，行业向规范化方向发展", keyEvents: ["2021年化妆品监督管理条例施行", "2022年功效宣称评价规范实施"] },
    { name: "成熟期", startYear: 2023, endYear: "present", characteristics: "创新聚焦科技化与功效验证", keyEvents: ["2024年淘宝天猫+抖音销售额突破170亿"] },
  ],

  supplyChain: {
    overview: "上游原材料供应、中游生产制造、下游销售与消费",
    upstream: [{ name: "植物提取物", companies: ["华熙生物", "大江生醫", "科丽思"], insights: ["玻尿酸价格持续下行", "功效研发与专利壁垒推高成本"] }],
    midstream: [{ name: "眼部精华制造", companies: ["雅诗兰黛", "香奈儿", "丸美", "百雀羚", "欧莱雅", "珀莱雅"], insights: ["国际品牌主导高端市场", "丸美等本土品牌差异化突破"] }],
    downstream: [{ name: "销售渠道", companies: ["淘宝", "阿里巴巴", "京东", "拼多多", "抖音", "丝芙兰", "屈臣氏"], insights: ["消费者需求向精准功效化转变", "线上渠道为核心驱动力"] }],
    coreInsights: ["原材料成本波动影响竞争力", "国际品牌主导与国货创新并存", "数字化渠道加速行业扩张"],
  },

  marketSize: {
    startYear: 2019, startValue: 7.84, endYear: 2024, endValue: 51.2,
    cagr: 45.54, forecastStartYear: 2025, forecastStartValue: 71.28,
    forecastEndYear: 2029, forecastEndValue: 212.16, forecastCagr: 31.35,
    historicalReasons: ["渠道震荡与政策收紧导致2022年市场下滑", "年轻群体消费力崛起"],
    futureReasons: ["功效细分需求崛起与高端化趋势加速", "线上渠道成为核心驱动力"],
  },

  policies: [
    { name: "化妆品监督管理条例", issuer: "国务院", type: "规范类", date: "2021", content: "强化注册与备案管理，要求功效必须有充分科学依据", impact: "提高行业准入门槛，推动专业化与安全化" },
    { name: "化妆品功效宣称评价规范", issuer: "国家药监局", type: "规范类", date: "2021", content: "功效宣称须有充分科学依据并上传摘要", impact: "从营销驱动向科学驱动转型" },
  ],

  competition: {
    overview: "高强度竞争状态，头部集中度逐步提升",
    dimensions: [
      { name: "品牌力", unit: "分", description: "粉丝量、上市状态、海外市场" },
      { name: "产品力", unit: "分", description: "眼部精华产品数量" },
      { name: "市场力", unit: "分", description: "最高销量产品销量" },
    ],
    participants: [
      { name: "雅诗兰黛", metrics: { brand: 6, product: 3, market: 4 } },
      { name: "兰蔻", metrics: { brand: 5, product: 3, market: 2 } },
      { name: "巴黎欧莱雅", metrics: { brand: 5, product: 1, market: 2 } },
      { name: "丸美", metrics: { brand: 4, product: 2, market: 0 } },
      { name: "百雀羚", metrics: { brand: 4, product: 1, market: 0 } },
    ],
    historicalReasons: ["头部品牌依托渠道与营销优势加速集中", "深厚研发构筑技术壁垒"],
    futureTrends: ["功效需求驱动研发竞争", "新锐国货品牌持续抢占市场份额"],
  },

  enterprises: [
    { name: "雅诗兰黛", advantages: "高端定位、Chronolux修护科技、强大的品牌资产", source: "眼部精华.md" },
    { name: "欧莱雅", advantages: "全球规模、全价格带品牌矩阵、21个研究中心", source: "眼部精华.md" },
  ],

  listedCompanies: [
    { code: "LRLCY", name: "欧莱雅", revenue: "2495亿美元", growthRate: "74.11%", peRatio: "" },
    { code: "4911", name: "资生堂", revenue: "9872.3亿日元", growthRate: "76.79%", peRatio: "" },
  ],

  representativeCompanies: [
    { name: "华熙生物", companyType: "公司", registeredCapital: "48167.82万元", province: "山东", establishedDate: "2000-01-03" },
    { name: "丸美生物", companyType: "公司", registeredCapital: "40100万元", province: "广东", establishedDate: "2002-04-02" },
    { name: "珀莱雅", companyType: "公司", registeredCapital: "-", province: "上海", establishedDate: "2022-09-22" },
  ],
};
