import type { IndustryReport } from "./types.js";

/**
 * Crane (起重机) Industry Research Report
 * Source: 实验性材料/非结构化/起重机.md
 */

export const CRANE_INDUSTRY: IndustryReport = {
  name: "起重机",
  definition: "起重机（俗称吊车）是起重机械的核心品类，属于间歇、循环运动的多动作物料搬运机械，可在一定空间范围内完成重物的垂直提升与水平搬运，广泛应用于工程建设、装备制造、物流装卸、港口码头等场景。",

  classifications: [
    { name: "门式起重机", description: "采用门字形框架的金属结构，广泛应用于室外货场装卸和造船业" },
    { name: "流动式起重机", description: "可在无轨路面上灵活移动，主要用于港口码头、货物堆场的货物装载" },
    { name: "门座式起重机", description: "将可回转的起重装置安装于门座之上，是港口码头机械化装卸的关键装备" },
    { name: "桥式起重机", description: "主梁两端架设于轨道之上，是车间、仓库及料场上空物料吊运的主力" },
    { name: "塔式起重机", description: "塔身固定于地面，主臂安装在塔身顶部，是房屋建筑施工中的核心吊装设备" },
  ],

  characteristics: [
    "政策赋能清晰：中国制造2025、绿色环保等政策推动行业转型升级",
    "产业链协同要求高：覆盖上游零部件、中游整机制造、下游工程应用三大环节",
    "机遇与挑战并存：新能源产业催生大吨位需求，但传统基建需求下滑",
  ],

  developmentHistory: [
    { name: "萌芽期", startYear: 1957, endYear: 1970, characteristics: "技术探索和产能初步培育阶段", keyEvents: ["1957年北京起重机器厂研制出中国第一台汽车起重机", "1970年长江起重机厂推出第一台16吨全液压汽车起重机"] },
    { name: "启动期", startYear: 1971, endYear: 2000, characteristics: "多轮技术引进与自主融合", keyEvents: ["1981年徐工实现汽车起重机底盘批量生产", "2000年中联重科科研院所转制上市"] },
    { name: "高速发展期", startYear: 2001, endYear: 2020, characteristics: "从技术模仿到自主创新", keyEvents: ["2015年自主创新成果集中显现", "2016-2019年智能化、高端化转型"] },
    { name: "产品变革期", startYear: 2021, endYear: "present", characteristics: "大吨位、智能化、新能源成为主流", keyEvents: ["2022年中联重科推出全球首台混合动力全地面起重机", "2024年徐工发布G2高端起重机品牌"] },
  ],

  supplyChain: {
    overview: "起重机产业链覆盖上游核心零部件、中游整机制造与下游工程应用三大环节",
    upstream: [{ name: "原材料及核心零部件", companies: ["宝钢", "鞍钢", "河钢", "恒立液压", "徐工液压件"], insights: ["钢材占成本50%以上", "液压行业高附加值增长"] }],
    midstream: [{ name: "整机制造", companies: ["徐工", "三一重工", "中联重科", "太原重工", "柳工", "利勃海尔", "科尼"], insights: ["传统塔机产能过剩", "计价模式深度转型"] }],
    downstream: [{ name: "应用服务", companies: ["中国建筑", "中国中铁", "中国铁建", "中国交建", "金风科技", "上港集团"], insights: ["行业由过剩竞争转向价值竞争", "设备更新周期缩短"] }],
    coreInsights: ["钢材价格波动影响起重机价格", "液压行业的增长有利于起重机行业发展", "传统塔机产能过剩", "计价模式深度转型"],
  },

  marketSize: {
    startYear: 2020, startValue: 1388.89, endYear: 2025, endValue: 1260.84,
    cagr: -1.92, forecastStartYear: 2026, forecastStartValue: 1247.6,
    forecastEndYear: 2030, forecastEndValue: 1309.2, forecastCagr: 1.21,
    historicalReasons: ["基建投资驱动行业景气上行（2020-2021）", "产能过剩导致行业深度调整（2022-2024）", "需求结构优化推动企稳回升（2025）"],
    futureReasons: ["政策引导赋能绿色制造", "技术迭代拓宽增长空间", "新兴场景拉动市场扩容", "出口品类扩张受阻"],
  },

  policies: [
    { name: "GB/T 20776-2023 起重机械分类", issuer: "国家市场监督管理总局", type: "规范类", date: "2024", content: "全面替代2006版标准，首次将机械式停车设备完整纳入分类体系", impact: "为监管、设计、制造、使用提供统一分类依据" },
    { name: "工程机械行业碳达峰实施方案", issuer: "工业和信息化部", type: "鼓励性", date: "2022", content: "2028年前实现行业碳排放达峰，推动燃油起重机加速退出", impact: "倒逼企业构建绿色制造体系" },
    { name: "TSG 51-2023 起重机械安全技术规程", issuer: "国家市场监督管理总局", type: "指导性", date: "2023", content: "新增智能防撞系统等12项主动安全功能强制配置要求", impact: "统一全国安全技术底线，实现全生命周期闭环监管" },
  ],

  competition: {
    overview: "中国起重机行业已形成梯队化竞争格局，头部企业优势明显",
    dimensions: [
      { name: "营业收入", unit: "亿元", description: "2024年年报数据" },
      { name: "净利润", unit: "亿元", description: "2024年年报数据" },
      { name: "市值", unit: "亿元", description: "2026年3月数据" },
    ],
    participants: [
      { name: "徐工", metrics: { revenue: 916.6, netProfit: 59.76, marketCap: 1426 } },
      { name: "中联重科", metrics: { revenue: 454.78, netProfit: 13.27, marketCap: 859.7 } },
      { name: "柳工", metrics: { revenue: 300.63, netProfit: 13.27, marketCap: 237.4 } },
      { name: "大连重工", metrics: { revenue: 148.21, netProfit: 4.98, marketCap: 143.9 } },
      { name: "太原重工", metrics: { revenue: 92.48, netProfit: 1.95, marketCap: 83.68 } },
    ],
    historicalReasons: ["计划经济铸就产业根基", "改革开放率先技术升级", "后增长时代梯队固化"],
    futureTrends: ["智能化与新能源技术重构竞争壁垒", "全球化布局深化", "产业链整合与生态化竞争"],
  },

  enterprises: [
    { name: "徐工", advantages: "规模化生产与综合成本优势，全球化布局与智能化升级", source: "起重机.md" },
    { name: "中联重科", advantages: "2022年推出全球首台混合动力全地面起重机", source: "起重机.md" },
  ],

  listedCompanies: [
    { code: "000425", name: "徐工机械", revenue: "7,167,013.57万元", growthRate: "-4.58", peRatio: "22.90" },
    { code: "600031", name: "三一重工", revenue: "5,613,647.60万元", growthRate: "-5.08", peRatio: "28.50" },
    { code: "000157", name: "中联重科", revenue: "2,453,549.90万元", growthRate: "1.91", peRatio: "28.31" },
  ],

  representativeCompanies: [],
};
