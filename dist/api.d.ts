import { AuthConfig, ApiResponse, AppInfo, WorksheetInfo, WorksheetRow, RoleInfo, OptionSetInfo, GetWorksheetRowsParams, AddRowParams, UpdateRowParams, DeleteRowParams, AddWorksheetParams, GetWorksheetInfoParams, FilterCondition } from './types.js';
export declare class TongTuApiClient {
    private client;
    private authConfig;
    constructor(authConfig: AuthConfig);
    private getAuthParams;
    private request;
    getAppInfo(): Promise<ApiResponse<AppInfo>>;
    addWorksheet(params: Omit<AddWorksheetParams, 'appKey' | 'sign'>): Promise<ApiResponse<string>>;
    getWorksheetInfo(params: Omit<GetWorksheetInfoParams, 'appKey' | 'sign'>): Promise<ApiResponse<WorksheetInfo>>;
    /**
     * 获取工作表行数据（带筛选）
     * API端点: POST /api/v2/open/worksheet/getFilterRows
     *
     * 重要参数说明:
     * - worksheetId: 工作表ID或别名（必填）
     * - viewId: 视图ID（可为空字符串）
     * - pageIndex: 页码，从1开始（必填）
     * - pageSize: 每页数量（必填）
     * - filters: 筛选条件数组（可选）
     *
     * 筛选条件格式:
     * {
     *   controlId: "字段ID",
     *   dataType: 6,        // 6=数值, 11=单选, 2=文本
     *   spliceType: 1,      // 1=AND, 2=OR
     *   filterType: 3,      // 3=等于, 1=包含, 7=大于, 13=区间
     *   value: "筛选值"
     * }
     */
    getWorksheetRows(params: Omit<GetWorksheetRowsParams, 'appKey' | 'sign'>): Promise<ApiResponse<{
        rows: WorksheetRow[];
        total?: number;
    }>>;
    addRow(params: Omit<AddRowParams, 'appKey' | 'sign'>): Promise<ApiResponse<string>>;
    updateRow(params: Omit<UpdateRowParams, 'appKey' | 'sign'>): Promise<ApiResponse<boolean>>;
    deleteRow(params: Omit<DeleteRowParams, 'appKey' | 'sign'>): Promise<ApiResponse<boolean>>;
    getRoles(): Promise<ApiResponse<RoleInfo[]>>;
    createRole(name: string, description?: string): Promise<ApiResponse<string>>;
    deleteRole(roleId: string): Promise<ApiResponse<boolean>>;
    addRoleMember(roleId: string, accountIds: string[]): Promise<ApiResponse<boolean>>;
    removeRoleMember(roleId: string, accountIds: string[]): Promise<ApiResponse<boolean>>;
    addOptionSet(name: string, options: {
        value: string;
        index: number;
    }[]): Promise<ApiResponse<string>>;
    getOptionSet(optionSetId?: string): Promise<ApiResponse<OptionSetInfo | OptionSetInfo[]>>;
    editOptionSet(optionSetId: string, name?: string, options?: {
        value: string;
        index: number;
    }[]): Promise<ApiResponse<boolean>>;
    deleteOptionSet(optionSetId: string): Promise<ApiResponse<boolean>>;
    triggerBuyTask(taskinfo?: string): Promise<ApiResponse<{
        success: boolean;
        errMsg?: string;
    }>>;
    calculateResponsible(projectId?: string): Promise<ApiResponse<unknown>>;
    queryWorksheet(worksheetId: string, filters?: FilterCondition[], pageIndex?: number, pageSize?: number): Promise<ApiResponse<{
        rows: WorksheetRow[];
    }>>;
}
//# sourceMappingURL=api.d.ts.map