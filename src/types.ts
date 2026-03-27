/**
 * 通途平台 API 类型定义
 * TongTu Platform API Type Definitions
 */

// ==================== 基础类型 ====================

/**
 * API 基础响应
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  error_code: number;
  error_msg?: string;
  data?: T;
}

/**
 * 分页参数
 */
export interface PaginationParams {
  pageIndex?: number;
  pageSize?: number;
}

/**
 * 分页响应
 */
export interface PaginatedResponse<T> {
  rows: T[];
  total?: number;
  pageIndex?: number;
  pageSize?: number;
}

// ==================== 认证相关 ====================

/**
 * 认证配置
 */
export interface AuthConfig {
  appKey: string;
  sign: string;
  baseUrl?: string;
}

// ==================== 应用信息 ====================

/**
 * 应用信息
 */
export interface AppInfo {
  projectId: string;
  appId: string;
  name: string;
  iconUrl: string;
  color: string;
  desc: string;
  sections: AppSection[];
}

/**
 * 应用分组
 */
export interface AppSection {
  sectionId: string;
  name: string;
  items: AppItem[];
  childSections?: AppSection[];
}

/**
 * 应用项
 */
export interface AppItem {
  id: string;
  name: string;
  type: 0 | 1 | 2; // 0:工作表、1:自定义页面、2:子分组
  iconUrl: string;
  alias: string;
  status: number;
}

// ==================== 工作表相关 ====================

/**
 * 工作表信息
 */
export interface WorksheetInfo {
  worksheetId: string;
  name: string;
  views: ViewInfo[];
  controls: ControlInfo[];
}

/**
 * 视图信息
 */
export interface ViewInfo {
  viewId: string;
  name: string;
}

/**
 * 控件类型枚举
 */
export enum ControlType {
  Text = 2,           // 文本框
  Number = 6,         // 数值
  Money = 8,          // 金额
  Attachment = 14,    // 附件
  MultiSelect = 10,   // 多选
  SingleSelect = 11,  // 单选
  Member = 26,        // 成员
  RelateTable = 29,   // 表关联
  RelateField = 30,   // 关联表字段
  TextCompose = 32,   // 文本组合
  AutoNumber = 33,    // 自动编号
  SubForm = 22,       // 分段
  Summary = 37,       // 汇总
  Time = 46,          // 时间
  Tab = 52,           // 标签页
}

/**
 * 控件信息
 */
export interface ControlInfo {
  controlId: string;
  controlName: string;
  type: ControlType;
  attribute?: number;  // 1: 标题
  alias?: string;
  required?: boolean;
  options?: ControlOption[];
  dot?: number;        // 小数位数 (type=6)
  unit?: number;       // 单位 (type=46): 1=时分, 6=时分秒
  enumDefault?: number; // 0=单选, 1=多选 (type=26)
  hint?: string;
  default?: string;
  desc?: string;
  fieldPermission?: string;
}

/**
 * 控件选项
 */
export interface ControlOption {
  value: string;
  index: number;
}

/**
 * 新建工作表参数
 */
export interface AddWorksheetParams {
  appKey: string;
  sign: string;
  name: string;
  alias?: string;
  sectionId?: string;
  controls: ControlDefinition[];
}

/**
 * 控件定义
 */
export interface ControlDefinition {
  controlName: string;
  alias?: string;
  type: ControlType;
  required?: boolean;
  dot?: number;
  unit?: number;
  options?: ControlOption[];
  enumDefault?: number;
}

/**
 * 获取工作表信息参数
 */
export interface GetWorksheetInfoParams {
  appKey: string;
  sign: string;
  worksheetId: string;
}

/**
 * 获取工作表行数据参数
 * 
 * 重要：pageIndex 和 pageSize 是必填参数
 * API端点: POST /api/v2/open/worksheet/getFilterRows
 */
export interface GetWorksheetRowsParams extends PaginationParams {
  appKey: string;
  sign: string;
  worksheetId: string;
  viewId?: string;
  filters?: FilterCondition[];
  sortId?: string;
  isAsc?: boolean;
}

/**
 * 筛选条件
 * 
 * spliceType: 1=AND, 2=OR
 * dataType: 6=数值, 11=单选, 2=文本, 1=文本
 * filterType: 3=等于, 1=包含, 7=大于, 9=大于等于, 8=小于, 10=小于等于, 13=区间
 */
export interface FilterCondition {
  controlId: string;
  dataType: DataTypeEnum;
  spliceType?: 1 | 2;  // 1=AND, 2=OR，默认1
  filterType: FilterTypeEnum;
  value: string | number | string[];
  dateRange?: DateRangeEnum;
}

/**
 * 数据类型枚举
 */
export enum DataTypeEnum {
  Text = 1,
  Number = 2,
  Date = 3,
  Member = 4,
  Boolean = 5,
  Option = 6,
  Attachment = 7,
  Relate = 8,
}

/**
 * 筛选类型枚举
 */
export enum FilterTypeEnum {
  Contains = 1,
  NotContains = 2,
  Equal = 3,
  NotEqual = 4,
  StartWith = 5,
  EndWith = 6,
  Greater = 7,
  Less = 8,
  GreaterEqual = 9,
  LessEqual = 10,
  IsNull = 11,
  IsNotNull = 12,
  Between = 13,
  In = 14,
  NotIn = 15,
}

/**
 * 日期范围枚举
 */
export enum DateRangeEnum {
  Today = 1,
  Yesterday = 2,
  Tomorrow = 3,
  ThisWeek = 4,
  LastWeek = 5,
  NextWeek = 6,
  ThisMonth = 7,
  LastMonth = 8,
  NextMonth = 9,
  ThisQuarter = 10,
  LastQuarter = 11,
  NextQuarter = 12,
  ThisYear = 13,
  LastYear = 14,
  NextYear = 15,
  Custom = 16,
}

/**
 * 工作表行数据
 */
export interface WorksheetRow {
  rowid: string;
  [key: string]: unknown;
}

/**
 * 新建行参数
 */
export interface AddRowParams {
  appKey: string;
  sign: string;
  worksheetId: string;
  controls: RowControlValue[];
}

/**
 * 行控件值
 */
export interface RowControlValue {
  controlId: string;
  value: unknown;
}

/**
 * 更新行参数
 */
export interface UpdateRowParams {
  appKey: string;
  sign: string;
  worksheetId: string;
  rowId: string;
  controls: RowControlValue[];
}

/**
 * 删除行参数
 */
export interface DeleteRowParams {
  appKey: string;
  sign: string;
  worksheetId: string;
  rowIds: string[];
}

// ==================== 应用角色相关 ====================

/**
 * 角色信息
 */
export interface RoleInfo {
  roleId: string;
  name: string;
  memberCount: number;
}

/**
 * 获取角色列表参数
 */
export interface GetRolesParams {
  appKey: string;
  sign: string;
}

/**
 * 创建角色参数
 */
export interface CreateRoleParams {
  appKey: string;
  sign: string;
  name: string;
  description?: string;
}

/**
 * 删除角色参数
 */
export interface DeleteRoleParams {
  appKey: string;
  sign: string;
  roleId: string;
}

/**
 * 添加角色成员参数
 */
export interface AddRoleMemberParams {
  appKey: string;
  sign: string;
  roleId: string;
  accountIds: string[];
}

/**
 * 移除角色成员参数
 */
export interface RemoveRoleMemberParams {
  appKey: string;
  sign: string;
  roleId: string;
  accountIds: string[];
}

// ==================== 选项集相关 ====================

/**
 * 选项集信息
 */
export interface OptionSetInfo {
  optionSetId: string;
  name: string;
  options: ControlOption[];
}

/**
 * 新增选项集参数
 */
export interface AddOptionSetParams {
  appKey: string;
  sign: string;
  name: string;
  options: ControlOption[];
}

/**
 * 获取选项集参数
 */
export interface GetOptionSetParams {
  appKey: string;
  sign: string;
  optionSetId?: string;
}

/**
 * 编辑选项集参数
 */
export interface EditOptionSetParams {
  appKey: string;
  sign: string;
  optionSetId: string;
  name?: string;
  options?: ControlOption[];
}

/**
 * 删除选项集参数
 */
export interface DeleteOptionSetParams {
  appKey: string;
  sign: string;
  optionSetId: string;
}

// ==================== 业务流程相关 ====================

/**
 * 采购任务发起参数
 */
export interface BuyTaskParams {
  appKey: string;
  sign: string;
  taskinfo?: string;
}

/**
 * 研发评价参数
 */
export interface RDEvaluationParams {
  appKey: string;
  sign: string;
  projectId?: string;
  evaluationData?: unknown;
}

/**
 * 计算责任人类型参数
 */
export interface CalculateResponsibleParams {
  appKey: string;
  sign: string;
  projectId?: string;
}