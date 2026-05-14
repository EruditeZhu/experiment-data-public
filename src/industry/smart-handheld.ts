import type { IndustryReport } from "./types.js";

/**
 * Smart Handheld Device (智能手持设备) Industry Research Report
 * Source: 实验性材料/非结构化/智能手持设备.md
 */

export const SMART_HANDHELD_INDUSTRY: IndustryReport = {
  name: "智能手持设备",
  definition: "智能手持设备是指以移动计算能力为核心，融合传感器技术、无线通信、人工智能、计算机技术、通信技术、显示技术与操作系统等数字技术形态，由用户手持并在多场景下使用的智能终端产品集合。",

  classifications: [
    { name: "高性能终端", description: "配备顶级处理器、大容量内存和高分辨率屏幕" },
    { name: "中端终端", description: "硬件性能居于中等水平，功能满足大部分日常应用需求" },
    { name: "入门级终端", description: "配置较基础，适合运行基本应用，价格亲民" },
  ],

  characteristics: [
    "市场结构分化明显，行业级终端成增长新引擎",
    "国产替代进程加速，产业链自主可控能力提升",
    "政策与合规驱动行业升级，生态协同成竞争关键",
    "市场需求多样化与场景牵引",
  ],

  developmentHistory: [
    { name: "计算智能起步期", startYear: 1995, endYear: 2007, characteristics: "终端设备初步具备基础数据计算与传输能力", keyEvents: ["1996年Palm发布初代PalmPilot", "2000年全球第一款Symbian手机发布"] },
    { name: "智能导入期", startYear: 2007, endYear: 2011, characteristics: "多点触控和开源系统推动行业变革", keyEvents: ["2007年苹果发布iPhone", "2008年首款Android设备上市"] },
    { name: "单点智能普及期", startYear: 2011, endYear: 2020, characteristics: "4G普及，应用生态多元化", keyEvents: ["2011年Siri功能首次应用", "中国品牌（小米、华为、vivo）崛起"] },
    { name: "成熟期", startYear: 2020, endYear: "present", characteristics: "万物智联、协同智慧", keyEvents: ["2022年ChatGPT发布", "端侧AI加速渗透"] },
  ],

  supplyChain: {
    overview: "产业链完整且分工明确，涵盖上游软硬件元器件、中游终端整机制造、下游分销与用户服务",
    upstream: [
      { name: "操作系统开发", companies: ["谷歌", "苹果", "华为", "微软"], insights: ["Android+iOS双寡头格局", "鸿蒙在中国份额达17%"] },
      { name: "电池制造", companies: ["欣旺达", "德赛电池", "亿纬锂能"], insights: ["中国企业主导全球电池供应", "安全可靠性成为核心竞争指标"] },
      { name: "显示屏制造", companies: ["三星显示", "京东方", "华星光电"], insights: ["AMOLED首次超越LCD", "中国厂商份额升至45%"] },
    ],
    midstream: [{ name: "代工及品牌商", companies: ["富士康", "比亚迪电子", "华勤", "龙旗", "闻泰", "苹果", "华为", "小米"], insights: ["全球前十大ODM厂商均为中国企业", "代工厂商毛利较低"] }],
    downstream: [{ name: "内容平台与零售", companies: ["淘宝", "抖音", "哔哩哔哩", "京东", "中国移动"], insights: ["内容电商重塑市场格局", "抖音GMV接近3.5万亿元"] }],
    coreInsights: ["上游供应商议价能力较强", "中游品牌厂商议价能力居中", "下游消费者议价能力较弱"],
  },

  marketSize: {
    startYear: 2018, startValue: 9096.36, endYear: 2025, endValue: 14475.97,
    cagr: 6.86, forecastStartYear: 2026, forecastStartValue: 16703.89,
    forecastEndYear: 2028, forecastEndValue: 22252.07, forecastCagr: 15.42,
    historicalReasons: ["需求端存量化后依赖换机需求再释放", "体验型创新作为扩张触发器"],
    futureReasons: ["AI与端侧大模型成为核心增长变量", "折叠屏与生态分化引导高端化"],
  },

  policies: [
    { name: "关于推动未来产业创新发展的实施意见", issuer: "工信部等", type: "鼓励性", date: "2024", content: "围绕未来制造、未来信息等方向，推进关键核心技术攻关", impact: "为高端制造、智能设备提供长期制度保障" },
    { name: "人工智能+行动意见", issuer: "国务院", type: "指导性", date: "2025", content: "推动智能终端万物智联", impact: "将AI手机列为重点发展领域" },
  ],

  competition: {
    overview: "梯队化竞争格局，头部集中度提升",
    dimensions: [
      { name: "智能手持设备相对规模", unit: "%", description: "相对市场规模" },
      { name: "业务毛利率", unit: "%", description: "企业盈利能力" },
      { name: "研发投入强度", unit: "亿元", description: "技术投入能力" },
    ],
    participants: [
      { name: "苹果", metrics: { scale: 14, margin: 46.9, rd: 2418.5 } },
      { name: "华为", metrics: { scale: 13.43, margin: 44.4, rd: 1797 } },
      { name: "vivo", metrics: { scale: 15.2, margin: 33.75, rd: 230 } },
      { name: "小米", metrics: { scale: 13, margin: 20.6, rd: 241 } },
      { name: "OPPO", metrics: { scale: 12.81, margin: 33.75, rd: 500 } },
    ],
    historicalReasons: ["市场从增量转向存量", "产业分工持续深化", "生态竞争强化用户黏性"],
    futureTrends: ["端侧AI成标配", "市场结构哑铃化", "品类边界外扩"],
  },

  enterprises: [
    { name: "影石创新", advantages: "全球全景相机市占率超60%，算法与软件能力为核心差异化来源", source: "智能手持设备.md" },
    { name: "小米", advantages: "手机×AIoT生态链模式，连接数突破8亿台", source: "智能手持设备.md" },
    { name: "华勤技术", advantages: "研发设计+规模制造一体化ODM能力", source: "智能手持设备.md" },
  ],

  listedCompanies: [
    { code: "603296", name: "华勤技术", revenue: "6,488,488.21万元", growthRate: "-8.92", peRatio: "11.35" },
    { code: "688036", name: "传音控股", revenue: "3,455,846.60万元", growthRate: "38.07", peRatio: "21.53" },
  ],

  representativeCompanies: [
    { name: "大疆创新", companyType: "公司", registeredCapital: "3000万人民币", province: "广东", establishedDate: "2006-11-06" },
    { name: "影石创新", companyType: "公司", registeredCapital: "36000万人民币", province: "广东", establishedDate: "2015-07-09" },
  ],
};
