export interface AgenParams {
  page_num: number | string;
  page_size: number | string;
  query?: string;
}
export interface FormType {
  id?: number | null;
  name: string;
  url: string;
  server_version: string;
  description: string;
  schemaList?: any;
  apk_fileList?: any;
  schema?: any; // 或者根据实际类型进行定义
  apk_file?: any; // 或者根据实际类型进行定义
}
export interface McpServerData {
  description: string;
  name: string;
  url: string;
  server_version: string;
  schema?: any; // 或者根据实际类型进行定义
  apk_file?: any; // 或者根据实际类型进行定义
}
