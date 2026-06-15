import { ClientConfig, PluginStatus } from './types';
import { pluginRegistry } from '@/plugins/registry';
import '@/plugins';

import { config as clientA } from './clients/client-a';
import { config as clientB } from './clients/client-b';

declare const __CLIENT_ID__: string;

const configs: Record<string, ClientConfig> = {
  'client-a': clientA,
  'client-b': clientB,
};

export const currentConfig: ClientConfig = configs[__CLIENT_ID__] || clientA;

export const isFeatureEnabled = (featureKey: keyof ClientConfig['features']): boolean => {
  return !!currentConfig.features[featureKey];
};

export const hasModule = (moduleName: string): boolean => {
  return currentConfig.modules.includes(moduleName);
};

export const getEnabledPlugins = () => {
  return pluginRegistry.getEnabledPluginsForTenant(currentConfig);
};

export const isPluginEnabled = (pluginId: string): boolean => {
  return pluginRegistry.isPluginAvailableForTenant(pluginId, currentConfig)
    && currentConfig.plugins.includes(pluginId);
};

export const getAllPlugins = () => {
  return pluginRegistry.getAll();
};

export const getPluginsByStatus = (status: PluginStatus) => {
  return pluginRegistry.getPluginsByStatus(status);
};
