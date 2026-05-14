/**
 * Experimental Materials - GitNexus Integration
 * 
 * This module exports all research data as TypeScript code
 * that GitNexus can index and analyze as a knowledge graph.
 * 
 * Modules:
 * - industry: 行业研究报告（起重机、智能手持设备、眼部精华）
 * - methodology: 研究方法论框架（BCG、SWOT、五看三定等200+方法）
 * - events: 国内融资事件
 * - policy: 体育产业政策
 * - product: 淘宝蓝牙音响产品数据
 * - enterprise: 产业链企业数据
 */

// Industry research reports
export { CRANE_INDUSTRY, SMART_HANDHELD_INDUSTRY, EYE_SERUM_INDUSTRY, ALL_INDUSTRIES, getIndustry } from "./industry/index.js";
export type { IndustryReport, SupplyChain, MarketSizeData, Competition, Policy } from "./industry/types.js";

// Methodology frameworks
export { ALL_METHODOLOGIES, getMethodology, filterByField, getQuantitativeMethods, getStrategicMethods, METHODOLOGY_COUNT } from "./methodology/index.js";
export { BCGMatrix, SWOTMatrix, FiveViewsThreeDeterminations, Methodology } from "./methodology/types.js";

// Financing events
export { FINANCING_EVENTS, financingSummary, EVENT_COUNT } from "./events/financing-events.js";
export { FinancingEvent, FinancingSummary } from "./events/types.js";

// Sports policies
export { SPORTS_POLICIES, policyAnalysis, POLICY_COUNT } from "./policy/sports-policy.js";
export { SportsPolicy, PolicyKeywordAnalysis } from "./policy/types.js";

// Product data
export { BLUETOOTH_SPEAKERS, productAnalysis, PRODUCT_COUNT } from "./product/bluetooth-speaker.js";
export { BluetoothSpeaker, ProductAnalysis } from "./product/types.js";

// Enterprise data
export { SUPPLY_CHAIN_ENTERPRISES, getEnterprisesByStage, getUniqueIndustries, ENTERPRISE_COUNT } from "./enterprise/enterprises.js";
export { Enterprise, EnterpriseAnalysis } from "./enterprise/types.js";
