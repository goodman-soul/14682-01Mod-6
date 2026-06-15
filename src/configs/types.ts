/**
 * 插件发布状态
 */
export enum PluginStatus {
  PUBLISHED = 'published',
  GRAYSCALE = 'grayscale',
  DISABLED = 'disabled',
}

/**
 * 插件入口类型
 */
export type PluginEntryType = 'local' | 'remote';

/**
 * 插件菜单配置
 */
export interface PluginMenuConfig {
  name: string;
  path: string;
  icon?: string;
}

/**
 * 微前端插件配置
 */
export interface MicroAppPluginConfig {
  id: string;
  name: string;
  description: string;
  version: string;
  status: PluginStatus;
  entryType: PluginEntryType;
  entry: string;
  menu: PluginMenuConfig;
  /** 灰度发布时指定的租户ID列表 */
  grayscaleTenants?: string[];
  /** 依赖的模块 */
  dependencies?: string[];
}

/**
 * 客户配置类型定义
 */
export interface ClientConfig {
  id: string;
  name: string;
  // 功能开关
  features: {
    enableAnalytics: boolean;
    enableSocialSharing: boolean;
    enableAdvancedSearch: boolean;
    [key: string]: boolean;
  };
  // 模块依赖（决定哪些模块会被打包或在运行时可用）
  modules: string[];
  // 样式配置
  theme: {
    primaryColor: string;
    secondaryColor: string;
    logoUrl: string;
    borderRadius: string;
  };
  // 启用的微前端插件ID列表
  plugins: string[];
  // 自定义配置
  customData?: Record<string, any>;
}

export type ClientId = 'client-a' | 'client-b' | 'default';
