import { Enterprise, EnterpriseAnalysis } from "./types.js";

/**
 * Enterprises extracted from industry research reports
 * Sources: 起重机.md, 智能手持设备.md, 眼部精华.md
 */

/** Supply chain enterprise mapping */
interface SupplyChainEnterprise {
  industry: string;
  stage: string;
  name: string;
}

export const SUPPLY_CHAIN_ENTERPRISES: SupplyChainEnterprise[] = [
  { industry: "起重机-上游", stage: "上游", name: "宝山钢铁股份有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "鞍钢股份有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "河钢集团有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "江苏恒立液压股份有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "徐州徐工液压件有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "杭叉集团股份有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "南京高速齿轮制造有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "SEW-传动设备（天津）有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "深圳市汇川技术股份有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "天津赛象科技股份有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "江苏法尔胜股份有限公司" },
  { industry: "起重机-上游", stage: "上游", name: "蒂森克虏伯（中国）投资有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "徐工集团工程机械股份有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "三一重工股份有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "中联重科股份有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "太原重型机械集团有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "广西柳工机械股份有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "山河智能装备股份有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "大连华锐重工集团股份有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "辽宁抚挖重工机械股份有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "四川长江工程起重机有限责任公司" },
  { industry: "起重机-中游", stage: "中游", name: "德国利勃海尔集团" },
  { industry: "起重机-中游", stage: "中游", name: "芬兰科尼起重机集团" },
  { industry: "起重机-中游", stage: "中游", name: "日本多田野株式会社" },
  { industry: "起重机-中游", stage: "中游", name: "美国马尼托瓦克公司" },
  { industry: "起重机-中游", stage: "中游", name: "奥地利帕尔菲格集团" },
  { industry: "起重机-中游", stage: "中游", name: "阿尔法起重机有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "河南省新乡市矿山起重机有限公司" },
  { industry: "起重机-中游", stage: "中游", name: "科尼起重机设备制造（江苏）有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "中国建筑股份有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "中国中铁股份有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "中国铁道建筑集团有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "中国交通建设股份有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "上海建工集团股份有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "北京建工集团有限责任公司" },
  { industry: "起重机-下游", stage: "下游", name: "金风科技股份有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "明阳智慧能源集团股份公司" },
  { industry: "起重机-下游", stage: "下游", name: "上海国际港务（集团）股份有限公司" },
  { industry: "起重机-下游", stage: "下游", name: "宁波舟山港股份有限公司" },
  { industry: "智能手持设备-上游", stage: "上游", name: "谷歌" },
  { industry: "智能手持设备-上游", stage: "上游", name: "苹果" },
  { industry: "智能手持设备-上游", stage: "上游", name: "科大讯飞" },
  { industry: "智能手持设备-上游", stage: "上游", name: "微软" },
  { industry: "智能手持设备-上游", stage: "上游", name: "华为" },
  { industry: "智能手持设备-上游", stage: "上游", name: "中科创达" },
  { industry: "智能手持设备-上游", stage: "上游", name: "小米" },
  { industry: "智能手持设备-上游", stage: "上游", name: "黑莓" },
  { industry: "智能手持设备-上游", stage: "上游", name: "诺基亚" },
  { industry: "智能手持设备-上游", stage: "上游", name: "vivo" },
  { industry: "智能手持设备-上游", stage: "上游", name: "oppo" },
  { industry: "智能手持设备-上游", stage: "上游", name: "深圳市德赛电池科技股份有限公司" },
  { industry: "智能手持设备-上游", stage: "上游", name: "欣旺达" },
  { industry: "智能手持设备-上游", stage: "上游", name: "亿纬锂能" },
  { industry: "智能手持设备-上游", stage: "上游", name: "安普隆" },
  { industry: "智能手持设备-上游", stage: "上游", name: "三星显示" },
  { industry: "智能手持设备-上游", stage: "上游", name: "LG Display" },
  { industry: "智能手持设备-上游", stage: "上游", name: "京东方" },
  { industry: "智能手持设备-上游", stage: "上游", name: "华星光电" },
  { industry: "智能手持设备-上游", stage: "上游", name: "深天马" },
  { industry: "智能手持设备-上游", stage: "上游", name: "维信诺" },
  { industry: "智能手持设备-上游", stage: "上游", name: "夏普" },
  { industry: "智能手持设备-中游", stage: "中游", name: "深圳市蓝畅科技有限公司" },
  { industry: "智能手持设备-中游", stage: "中游", name: "深圳汉德霍尔科技有限公司" },
  { industry: "智能手持设备-中游", stage: "中游", name: "广州捷宝电子科技股份有限公司" },
  { industry: "智能手持设备-中游", stage: "中游", name: "富士康" },
  { industry: "智能手持设备-中游", stage: "中游", name: "比亚迪电子" },
  { industry: "智能手持设备-中游", stage: "中游", name: "华勤通讯" },
  { industry: "智能手持设备-中游", stage: "中游", name: "龙旗科技" },
  { industry: "智能手持设备-中游", stage: "中游", name: "伟创力" },
  { industry: "智能手持设备-中游", stage: "中游", name: "光弘科技" },
  { industry: "智能手持设备-中游", stage: "中游", name: "闻泰" },
  { industry: "智能手持设备-中游", stage: "中游", name: "深科技" },
  { industry: "智能手持设备-中游", stage: "中游", name: "苹果（apple）" },
  { industry: "智能手持设备-中游", stage: "中游", name: "华为" },
  { industry: "智能手持设备-中游", stage: "中游", name: "小米" },
  { industry: "智能手持设备-中游", stage: "中游", name: "魅族" },
  { industry: "智能手持设备-中游", stage: "中游", name: "荣耀" },
  { industry: "智能手持设备-中游", stage: "中游", name: "vivo" },
  { industry: "智能手持设备-中游", stage: "中游", name: "OPPO" },
  { industry: "智能手持设备-中游", stage: "中游", name: "索尼（手机）" },
  { industry: "智能手持设备-中游", stage: "中游", name: "三星" },
  { industry: "智能手持设备-中游", stage: "中游", name: "中兴" },
  { industry: "智能手持设备-下游", stage: "下游", name: "淘宝（中国）软件有限公司" },
  { industry: "智能手持设备-下游", stage: "下游", name: "抖音有限公司" },
  { industry: "智能手持设备-下游", stage: "下游", name: "上海哔哩哔哩科技有限公司" },
  { industry: "智能手持设备-下游", stage: "下游", name: "视觉（中国）文化发展股份有限公司" },
  { industry: "智能手持设备-下游", stage: "下游", name: "深圳市大疆创新科技有限公司" },
  { industry: "智能手持设备-下游", stage: "下游", name: "唯品会" },
  { industry: "智能手持设备-下游", stage: "下游", name: "京东" },
  { industry: "智能手持设备-下游", stage: "下游", name: "得物" },
  { industry: "智能手持设备-下游", stage: "下游", name: "咸鱼" },
  { industry: "智能手持设备-下游", stage: "下游", name: "中国移动" },
  { industry: "智能手持设备-下游", stage: "下游", name: "中国联通" },
  { industry: "智能手持设备-下游", stage: "下游", name: "中国电信" },
  { industry: "眼部精华-上游", stage: "上游", name: "华熙生物科技股份有限公司" },
  { industry: "眼部精华-上游", stage: "上游", name: "大江生醫股份有限公司" },
  { industry: "眼部精华-上游", stage: "上游", name: "上海格兰化妆品有限公司" },
  { industry: "眼部精华-上游", stage: "上游", name: "科丽思化妆品（上海）有限公司" },
  { industry: "眼部精华-上游", stage: "上游", name: "日光化学贸易（上海）有限公司" },
  { industry: "眼部精华-中游", stage: "中游", name: "雅诗兰黛（上海）商贸有限公司" },
  { industry: "眼部精华-中游", stage: "中游", name: "香奈儿（中国）贸易有限公司" },
  { industry: "眼部精华-中游", stage: "中游", name: "广东丸美生物技术股份有限公司" },
  { industry: "眼部精华-中游", stage: "中游", name: "上海百雀羚化妆品有限公司" },
  { industry: "眼部精华-中游", stage: "中游", name: "欧莱雅（中国）有限公司" },
  { industry: "眼部精华-中游", stage: "中游", name: "珀莱雅化妆品股份有限公司" },
  { industry: "眼部精华-下游", stage: "下游", name: "淘宝（中国）软件有限公司" },
  { industry: "眼部精华-下游", stage: "下游", name: "阿里巴巴（中国）有限公司" },
  { industry: "眼部精华-下游", stage: "下游", name: "京東集團股份有限公司" },
  { industry: "眼部精华-下游", stage: "下游", name: "上海寻梦信息技术有限公司" },
  { industry: "眼部精华-下游", stage: "下游", name: "丝芙兰（上海）化妆品销售有限公司" },
  { industry: "眼部精华-下游", stage: "下游", name: "广州屈臣氏个人用品商店有限公司" },
  { industry: "眼部精华-下游", stage: "下游", name: "抖音有限公司" },
];

export const ENTERPRISE_COUNT = 112;

/** Get enterprises by industry stage */
export function getEnterprisesByStage(industry: string, stage: string): SupplyChainEnterprise[] {
  return SUPPLY_CHAIN_ENTERPRISES.filter(e => e.industry.startsWith(industry) && e.stage === stage);
}

/** Get all unique industries */
export function getUniqueIndustries(): string[] {
  return [...new Set(SUPPLY_CHAIN_ENTERPRISES.map(e => e.industry.split("-")[0]))];
}