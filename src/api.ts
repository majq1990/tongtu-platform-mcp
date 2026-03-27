import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import {
  AuthConfig,
  ApiResponse,
  AppInfo,
  WorksheetInfo,
  WorksheetRow,
  RoleInfo,
  OptionSetInfo,
  GetWorksheetRowsParams,
  AddRowParams,
  UpdateRowParams,
  DeleteRowParams,
  AddWorksheetParams,
  GetWorksheetInfoParams,
  FilterCondition,
} from './types.js';

const DEFAULT_BASE_URL = 'https://ztoa.egova.com.cn';

export class TongTuApiClient {
  private client: AxiosInstance;
  private authConfig: AuthConfig;

  constructor(authConfig: AuthConfig) {
    this.authConfig = authConfig;
    const baseUrl = authConfig.baseUrl || DEFAULT_BASE_URL;
    
    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });
  }

  private getAuthParams(): { appKey: string; sign: string } {
    return {
      appKey: this.authConfig.appKey,
      sign: this.authConfig.sign,
    };
  }

  private async request<T>(
    method: 'GET' | 'POST' | 'DELETE',
    url: string,
    data?: Record<string, unknown>
  ): Promise<ApiResponse<T>> {
    const config: AxiosRequestConfig = {
      method,
      url,
    };

    if (method === 'GET') {
      config.params = { ...this.getAuthParams(), ...data };
    } else {
      config.data = { ...this.getAuthParams(), ...data };
    }

    const response = await this.client.request<ApiResponse<T>>(config);
    return response.data;
  }

  // ==================== 应用信息 ====================

  async getAppInfo(): Promise<ApiResponse<AppInfo>> {
    return this.request<AppInfo>('GET', '/api/v1/open/app/get');
  }

  // ==================== 工作表操作 ====================

  async addWorksheet(params: Omit<AddWorksheetParams, 'appKey' | 'sign'>): Promise<ApiResponse<string>> {
    return this.request<string>('POST', '/api/v2/open/worksheet/addWorksheet', params as Record<string, unknown>);
  }

  async getWorksheetInfo(params: Omit<GetWorksheetInfoParams, 'appKey' | 'sign'>): Promise<ApiResponse<WorksheetInfo>> {
    return this.request<WorksheetInfo>('POST', '/api/v2/open/worksheet/getWorksheetInfo', params as Record<string, unknown>);
  }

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
  async getWorksheetRows(
    params: Omit<GetWorksheetRowsParams, 'appKey' | 'sign'>
  ): Promise<ApiResponse<{ rows: WorksheetRow[]; total?: number }>> {
    // 必须使用 getFilterRows 端点，不是 getRows
    // pageIndex 和 pageSize 是必填参数
    const requestData = {
      worksheetId: params.worksheetId,
      viewId: params.viewId || '',  // 视图ID可为空
      pageIndex: params.pageIndex || 1,  // 必填，默认第1页
      pageSize: params.pageSize || 100,  // 必填，默认100条
      filters: params.filters || [],
      sortId: params.sortId,
      isAsc: params.isAsc,
      notGetTotal: false,
      useControlId: false,
      getSystemControl: false,
    };
    return this.request<{ rows: WorksheetRow[]; total?: number }>('POST', '/api/v2/open/worksheet/getFilterRows', requestData as Record<string, unknown>);
  }

  async addRow(params: Omit<AddRowParams, 'appKey' | 'sign'>): Promise<ApiResponse<string>> {
    return this.request<string>('POST', '/api/v2/open/worksheet/addRow', params as Record<string, unknown>);
  }

  async updateRow(params: Omit<UpdateRowParams, 'appKey' | 'sign'>): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('POST', '/api/v2/open/worksheet/updateRow', params as Record<string, unknown>);
  }

  async deleteRow(params: Omit<DeleteRowParams, 'appKey' | 'sign'>): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('POST', '/api/v2/open/worksheet/deleteRow', params as Record<string, unknown>);
  }

  // ==================== 应用角色 ====================

  async getRoles(): Promise<ApiResponse<RoleInfo[]>> {
    return this.request<RoleInfo[]>('GET', '/api/v2/open/role/list');
  }

  async createRole(name: string, description?: string): Promise<ApiResponse<string>> {
    return this.request<string>('POST', '/api/v2/open/role/create', { name, description });
  }

  async deleteRole(roleId: string): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('POST', '/api/v2/open/role/delete', { roleId });
  }

  async addRoleMember(roleId: string, accountIds: string[]): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('POST', '/api/v2/open/role/addMember', { roleId, accountIds });
  }

  async removeRoleMember(roleId: string, accountIds: string[]): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('POST', '/api/v2/open/role/removeMember', { roleId, accountIds });
  }

  // ==================== 选项集 ====================

  async addOptionSet(name: string, options: { value: string; index: number }[]): Promise<ApiResponse<string>> {
    return this.request<string>('POST', '/api/v2/open/options/add', { name, options });
  }

  async getOptionSet(optionSetId?: string): Promise<ApiResponse<OptionSetInfo | OptionSetInfo[]>> {
    return this.request<OptionSetInfo | OptionSetInfo[]>('POST', '/api/v2/open/options/get', { optionSetId });
  }

  async editOptionSet(optionSetId: string, name?: string, options?: { value: string; index: number }[]): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('POST', '/api/v2/open/options/edit', { optionSetId, name, options });
  }

  async deleteOptionSet(optionSetId: string): Promise<ApiResponse<boolean>> {
    return this.request<boolean>('DELETE', '/api/v2/open/options/delete', { optionSetId });
  }

  // ==================== 业务流程 ====================

  async triggerBuyTask(taskinfo?: string): Promise<ApiResponse<{ success: boolean; errMsg?: string }>> {
    return this.request<{ success: boolean; errMsg?: string }>('POST', '/api/workflow/hooks/NjM5ODEzYmRhNTIwZDMxY2QxNWViZWQ5/BuyTask', { taskinfo });
  }

  async calculateResponsible(projectId?: string): Promise<ApiResponse<unknown>> {
    return this.request<unknown>('POST', '/api/v2/open/workflow/calculateResponsible', { projectId });
  }

  // ==================== 通用查询 ====================

  async queryWorksheet(
    worksheetId: string,
    filters?: FilterCondition[],
    pageIndex?: number,
    pageSize?: number
  ): Promise<ApiResponse<{ rows: WorksheetRow[] }>> {
    return this.getWorksheetRows({
      worksheetId,
      filters,
      pageIndex: pageIndex || 1,
      pageSize: pageSize || 100,
    });
  }
}