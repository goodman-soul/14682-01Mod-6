import { MicroAppPluginConfig, PluginStatus, ClientConfig } from '@/configs/types';

type PluginLoader = () => Promise<{ default: React.ComponentType<any> }>;

interface RegisteredPlugin extends MicroAppPluginConfig {
  loader?: PluginLoader;
}

class PluginRegistry {
  private plugins: Map<string, RegisteredPlugin> = new Map();

  register(plugin: RegisteredPlugin): void {
    if (this.plugins.has(plugin.id)) {
      console.warn(`Plugin ${plugin.id} is already registered, overwriting...`);
    }
    this.plugins.set(plugin.id, plugin);
  }

  unregister(pluginId: string): void {
    this.plugins.delete(pluginId);
  }

  get(pluginId: string): RegisteredPlugin | undefined {
    return this.plugins.get(pluginId);
  }

  getAll(): RegisteredPlugin[] {
    return Array.from(this.plugins.values());
  }

  isPluginAvailableForTenant(pluginId: string, tenantConfig: ClientConfig): boolean {
    const plugin = this.plugins.get(pluginId);
    if (!plugin) return false;

    if (plugin.status === PluginStatus.DISABLED) {
      return false;
    }

    if (plugin.status === PluginStatus.GRAYSCALE) {
      return plugin.grayscaleTenants?.includes(tenantConfig.id) ?? false;
    }

    return plugin.status === PluginStatus.PUBLISHED;
  }

  getEnabledPluginsForTenant(tenantConfig: ClientConfig): RegisteredPlugin[] {
    return tenantConfig.plugins
      .map((pluginId) => this.plugins.get(pluginId))
      .filter(
        (plugin): plugin is RegisteredPlugin =>
          !!plugin && this.isPluginAvailableForTenant(plugin.id, tenantConfig)
      );
  }

  getPluginsByStatus(status: PluginStatus): RegisteredPlugin[] {
    return this.getAll().filter((p) => p.status === status);
  }
}

export const pluginRegistry = new PluginRegistry();
