import {
  McpServer,
  ResourceTemplate,
} from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TongTuApiClient } from './api.js';

export function createMcpServer(authConfig: { appKey: string; sign: string; baseUrl?: string }) {
  const apiClient = new TongTuApiClient(authConfig);

  const server = new McpServer({
    name: 'tongtu-platform',
    version: '1.0.0',
  });

  // ==================== 应用信息工具 ====================

  server.tool(
    'get_app_info',
    '获取通途平台应用信息，包括应用名称、分组、工作表列表等',
    {},
    async () => {
      try {
        const result = await apiClient.getAppInfo();
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `获取应用信息失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  // ==================== 工作表工具 ====================

  server.tool(
    'get_worksheet_info',
    '获取指定工作表的结构信息，包括字段列表、视图列表等',
    {
      worksheetId: z.string().describe('工作表ID或别名'),
    },
    async ({ worksheetId }) => {
      try {
        const result = await apiClient.getWorksheetInfo({ worksheetId });
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `获取工作表信息失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'get_worksheet_rows',
    '获取工作表行数据，支持筛选、分页',
    {
      worksheetId: z.string().describe('工作表ID或别名'),
      viewId: z.string().optional().describe('视图ID'),
      pageIndex: z.number().optional().default(1).describe('页码，从1开始'),
      pageSize: z.number().optional().default(100).describe('每页数量'),
      filterJson: z.string().optional().describe('筛选条件JSON字符串'),
    },
    async ({ worksheetId, viewId, pageIndex, pageSize, filterJson }) => {
      try {
        const filters = filterJson ? JSON.parse(filterJson) : undefined;
        const result = await apiClient.getWorksheetRows({
          worksheetId,
          viewId,
          pageIndex,
          pageSize,
          filters,
        });
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `获取工作表行数据失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'add_worksheet_row',
    '向工作表添加新行数据',
    {
      worksheetId: z.string().describe('工作表ID或别名'),
      controlsJson: z.string().describe('控件数据JSON字符串，格式: [{"controlId":"xxx","value":"xxx"},...]'),
    },
    async ({ worksheetId, controlsJson }) => {
      try {
        const controls = JSON.parse(controlsJson);
        const result = await apiClient.addRow({ worksheetId, controls });
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `添加行数据失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'update_worksheet_row',
    '更新工作表行数据',
    {
      worksheetId: z.string().describe('工作表ID或别名'),
      rowId: z.string().describe('行ID'),
      controlsJson: z.string().describe('控件数据JSON字符串，格式: [{"controlId":"xxx","value":"xxx"},...]'),
    },
    async ({ worksheetId, rowId, controlsJson }) => {
      try {
        const controls = JSON.parse(controlsJson);
        const result = await apiClient.updateRow({ worksheetId, rowId, controls });
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `更新行数据失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'delete_worksheet_rows',
    '删除工作表行数据',
    {
      worksheetId: z.string().describe('工作表ID或别名'),
      rowIds: z.string().describe('行ID列表，多个用逗号分隔'),
    },
    async ({ worksheetId, rowIds }) => {
      try {
        const ids = rowIds.split(',').map(id => id.trim());
        const result = await apiClient.deleteRow({ worksheetId, rowIds: ids });
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `删除行数据失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  // ==================== 应用角色工具 ====================

  server.tool(
    'get_roles',
    '获取应用角色列表',
    {},
    async () => {
      try {
        const result = await apiClient.getRoles();
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `获取角色列表失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'create_role',
    '创建应用角色',
    {
      name: z.string().describe('角色名称'),
      description: z.string().optional().describe('角色描述'),
    },
    async ({ name, description }) => {
      try {
        const result = await apiClient.createRole(name, description);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `创建角色失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'delete_role',
    '删除应用角色',
    {
      roleId: z.string().describe('角色ID'),
    },
    async ({ roleId }) => {
      try {
        const result = await apiClient.deleteRole(roleId);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `删除角色失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'add_role_member',
    '添加角色成员',
    {
      roleId: z.string().describe('角色ID'),
      accountIds: z.string().describe('成员账号ID列表，多个用逗号分隔'),
    },
    async ({ roleId, accountIds }) => {
      try {
        const ids = accountIds.split(',').map(id => id.trim());
        const result = await apiClient.addRoleMember(roleId, ids);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `添加角色成员失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'remove_role_member',
    '移除角色成员',
    {
      roleId: z.string().describe('角色ID'),
      accountIds: z.string().describe('成员账号ID列表，多个用逗号分隔'),
    },
    async ({ roleId, accountIds }) => {
      try {
        const ids = accountIds.split(',').map(id => id.trim());
        const result = await apiClient.removeRoleMember(roleId, ids);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `移除角色成员失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  // ==================== 选项集工具 ====================

  server.tool(
    'get_option_set',
    '获取选项集',
    {
      optionSetId: z.string().optional().describe('选项集ID，不传则获取所有'),
    },
    async ({ optionSetId }) => {
      try {
        const result = await apiClient.getOptionSet(optionSetId);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `获取选项集失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'add_option_set',
    '新增选项集',
    {
      name: z.string().describe('选项集名称'),
      optionsJson: z.string().describe('选项JSON字符串，格式: [{"value":"选项1","index":1},{"value":"选项2","index":2}]'),
    },
    async ({ name, optionsJson }) => {
      try {
        const options = JSON.parse(optionsJson);
        const result = await apiClient.addOptionSet(name, options);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `新增选项集失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'edit_option_set',
    '编辑选项集',
    {
      optionSetId: z.string().describe('选项集ID'),
      name: z.string().optional().describe('新的选项集名称'),
      optionsJson: z.string().optional().describe('新的选项JSON字符串'),
    },
    async ({ optionSetId, name, optionsJson }) => {
      try {
        const options = optionsJson ? JSON.parse(optionsJson) : undefined;
        const result = await apiClient.editOptionSet(optionSetId, name, options);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `编辑选项集失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  server.tool(
    'delete_option_set',
    '删除选项集',
    {
      optionSetId: z.string().describe('选项集ID'),
    },
    async ({ optionSetId }) => {
      try {
        const result = await apiClient.deleteOptionSet(optionSetId);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `删除选项集失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  // ==================== 业务流程工具 ====================

  server.tool(
    'trigger_buy_task',
    '发起采购任务',
    {
      taskinfo: z.string().optional().describe('任务信息'),
    },
    async ({ taskinfo }) => {
      try {
        const result = await apiClient.triggerBuyTask(taskinfo);
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text' as const,
              text: `发起采购任务失败: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    }
  );

  return server;
}