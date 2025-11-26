import request from "@/utils/request";
import { AgenParams } from "@/type/index";
// 开发环境地址
const baseURL = import.meta.env.VITE_BASE_API;
/**
 * Agent API管理
 */
// 获取Agent列表
export const getAgentListApi = (params: AgenParams) => {
  return request({
    url: `${baseURL}/v1/agents`,
    method: "get",
    params,
  });
};

// 新增Agent
export const addAgentApi = ({ data }) => {
  return request({
    url: `${baseURL}/v1/agents`,
    method: "post",
    data,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded", // 必须显式设置
    },
  });
};

// 删除Agent
export const deleteAgentApi = ({ agent_id }) => {
  return request({
    url: `${baseURL}/v1/agents/${agent_id}`,
    method: "delete",
  });
};

// 更新Agent
export const updateAgentApi = ({ agent_id, params }) => {
  return request({
    url: `${baseURL}/v1/agents/${agent_id}`,
    method: "put",
    data: params,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded", // 必须显式设置
    },
  });
};

// 获取Agent信息
export const getAgentInfoApi = ({ agent_id }) => {
  return request({
    url: `${baseURL}/v1/agents/${agent_id}`,
    method: "get",
  });
};
// 上架Agent
export const enableAgentApi = ({ agent_id }) => {
  return request({
    url: `${baseURL}/v1/agents/${agent_id}/enable`,
    method: "put",
  });
};
// 下架Agent
export const disableAgentApi = ({ agent_id }) => {
  return request({
    url: `${baseURL}/v1/agents/${agent_id}/disable`,
    method: "put",
  });
};

/**
 *
 * MCP Server管理
 *
 */

// 获取MCP Server列表
export const getMcpServerListApi = (params: AgenParams) => {
  try {
    return request({
      url: `${baseURL}/v1/mcp_servers`,
      method: "get",
      params,
    });
  } catch (error) {}
};

// 添加MCP Server
export const addMcpServerApi = data => {
  return request({
    url: `${baseURL}/v1/mcp_servers`,
    method: "post",
    data,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// 删除MCP Server
export const deleteMcpServerApi = ({ mcp_server_id }) => {
  return request({
    url: `${baseURL}/v1/mcp_servers/${mcp_server_id}`,
    method: "delete",
  });
};

// 更新MCP Server
export const updateMcpServerApi = ({ mcp_server_id, params }) => {
  return request({
    url: `${baseURL}/v1/mcp_servers/${mcp_server_id}`,
    method: "put",
    data: params,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// 获取MCP Server信息
export const getMcpServerInfoApi = ({ mcp_server_id }) => {
  return request({
    url: `${baseURL}/v1/mcp_servers/${mcp_server_id}`,
    method: "get",
  });
};
// 上架Tool
export const enableMcpServerApi = ({ mcp_server_id }) => {
  return request({
    url: `${baseURL}/v1/mcp_servers/${mcp_server_id}/enable`,
    method: "put",
  });
};
// 下架Agent
export const disableMcpServerApi = ({ mcp_server_id }) => {
  return request({
    url: `${baseURL}/v1/mcp_servers/${mcp_server_id}/disable`,
    method: "put",
  });
};
