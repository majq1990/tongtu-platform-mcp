"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TongTuApiClient = void 0;
const axios_1 = __importDefault(require("axios"));
const DEFAULT_BASE_URL = 'https://ztoa.egova.com.cn';
class TongTuApiClient {
    client;
    authConfig;
    constructor(authConfig) {
        this.authConfig = authConfig;
        const baseUrl = authConfig.baseUrl || DEFAULT_BASE_URL;
        this.client = axios_1.default.create({
            baseURL: baseUrl,
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 30000,
        });
    }
    getAuthParams() {
        return {
            appKey: this.authConfig.appKey,
            sign: this.authConfig.sign,
        };
    }
    async request(method, url, data) {
        const config = {
            method,
            url,
        };
        if (method === 'GET') {
            config.params = { ...this.getAuthParams(), ...data };
        }
        else {
            config.data = { ...this.getAuthParams(), ...data };
        }
        const response = await this.client.request(config);
        return response.data;
    }
    // ==================== 应用信息 ====================
    async getAppInfo() {
        return this.request('GET', '/api/v1/open/app/get');
    }
    // ==================== 工作表操作 ====================
    async addWorksheet(params) {
        return this.request('POST', '/api/v2/open/worksheet/addWorksheet', params);
    }
    async getWorksheetInfo(params) {
        return this.request('POST', '/api/v2/open/worksheet/getWorksheetInfo', params);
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
    async getWorksheetRows(params) {
        // 必须使用 getFilterRows 端点，不是 getRows
        // pageIndex 和 pageSize 是必填参数
        const requestData = {
            worksheetId: params.worksheetId,
            viewId: params.viewId || '', // 视图ID可为空
            pageIndex: params.pageIndex || 1, // 必填，默认第1页
            pageSize: params.pageSize || 100, // 必填，默认100条
            filters: params.filters || [],
            sortId: params.sortId,
            isAsc: params.isAsc,
            notGetTotal: false,
            useControlId: false,
            getSystemControl: false,
        };
        return this.request('POST', '/api/v2/open/worksheet/getFilterRows', requestData);
    }
    async addRow(params) {
        return this.request('POST', '/api/v2/open/worksheet/addRow', params);
    }
    async updateRow(params) {
        return this.request('POST', '/api/v2/open/worksheet/updateRow', params);
    }
    async deleteRow(params) {
        return this.request('POST', '/api/v2/open/worksheet/deleteRow', params);
    }
    // ==================== 应用角色 ====================
    async getRoles() {
        return this.request('GET', '/api/v2/open/role/list');
    }
    async createRole(name, description) {
        return this.request('POST', '/api/v2/open/role/create', { name, description });
    }
    async deleteRole(roleId) {
        return this.request('POST', '/api/v2/open/role/delete', { roleId });
    }
    async addRoleMember(roleId, accountIds) {
        return this.request('POST', '/api/v2/open/role/addMember', { roleId, accountIds });
    }
    async removeRoleMember(roleId, accountIds) {
        return this.request('POST', '/api/v2/open/role/removeMember', { roleId, accountIds });
    }
    // ==================== 选项集 ====================
    async addOptionSet(name, options) {
        return this.request('POST', '/api/v2/open/options/add', { name, options });
    }
    async getOptionSet(optionSetId) {
        return this.request('POST', '/api/v2/open/options/get', { optionSetId });
    }
    async editOptionSet(optionSetId, name, options) {
        return this.request('POST', '/api/v2/open/options/edit', { optionSetId, name, options });
    }
    async deleteOptionSet(optionSetId) {
        return this.request('DELETE', '/api/v2/open/options/delete', { optionSetId });
    }
    // ==================== 业务流程 ====================
    async triggerBuyTask(taskinfo) {
        return this.request('POST', '/api/workflow/hooks/NjM5ODEzYmRhNTIwZDMxY2QxNWViZWQ5/BuyTask', { taskinfo });
    }
    async calculateResponsible(projectId) {
        return this.request('POST', '/api/v2/open/workflow/calculateResponsible', { projectId });
    }
    // ==================== 通用查询 ====================
    async queryWorksheet(worksheetId, filters, pageIndex, pageSize) {
        return this.getWorksheetRows({
            worksheetId,
            filters,
            pageIndex: pageIndex || 1,
            pageSize: pageSize || 100,
        });
    }
}
exports.TongTuApiClient = TongTuApiClient;
//# sourceMappingURL=api.js.map