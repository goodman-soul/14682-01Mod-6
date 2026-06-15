import React, { Suspense, lazy, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { pluginRegistry } from '@/plugins/registry';
import { PluginEntryType } from '@/configs/types';

interface MicroAppLoaderProps {
  pluginId: string;
  fallback?: React.ReactNode;
}

const LoadingFallback: React.FC<{ pluginName?: string }> = ({ pluginName }) => (
  <div className="min-h-[400px] flex flex-col items-center justify-center">
    <Loader2 className="animate-spin text-blue-600 mb-4" size={32} />
    <p className="text-gray-600">
      {pluginName ? `正在加载 ${pluginName}...` : '正在加载...'}
    </p>
  </div>
);

const loadRemoteModule = async (url: string): Promise<{ default: React.ComponentType<any> }> => {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = () => {
      const globalName = url.split('/').pop()?.replace(/\.[^.]+$/, '') || 'microApp';
      const module = (window as any)[globalName];
      if (module) {
        resolve(module);
      } else {
        reject(new Error(`Remote module ${globalName} not found on window`));
      }
    };
    script.onerror = () => {
      reject(new Error(`Failed to load remote script: ${url}`));
    };
    document.head.appendChild(script);
  });
};

export const MicroAppLoader: React.FC<MicroAppLoaderProps> = ({ pluginId, fallback }) => {
  const plugin = pluginRegistry.get(pluginId);

  const LazyComponent = useMemo(() => {
    if (!plugin) {
      return null;
    }

    if (plugin.loader) {
      return lazy(plugin.loader);
    }

    if (plugin.entryType === PluginEntryType.REMOTE) {
      return lazy(() => loadRemoteModule(plugin.entry));
    }

    return null;
  }, [plugin]);

  if (!plugin) {
    return (
      <div className="p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800">
            插件 <span className="font-mono">{pluginId}</span> 未注册
          </p>
        </div>
      </div>
    );
  }

  if (!LazyComponent) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">
            插件 <span className="font-semibold">{plugin.name}</span> 缺少有效的加载器
          </p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary pluginName={plugin.name}>
      <Suspense fallback={fallback || <LoadingFallback pluginName={plugin.name} />}>
        <LazyComponent />
      </Suspense>
    </ErrorBoundary>
  );
};

export default MicroAppLoader;
