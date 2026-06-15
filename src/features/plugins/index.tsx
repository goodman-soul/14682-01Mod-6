import React, { useState } from 'react';
import {
  Puzzle,
  CheckCircle,
  AlertTriangle,
  Ban,
  Package,
  ExternalLink,
  ChevronRight,
  Info,
  Users,
  Tag,
  Filter,
  Search,
} from 'lucide-react';
import { pluginRegistry } from '@/plugins/registry';
import { PluginStatus } from '@/configs/types';
import { currentConfig } from '@/configs';

const PluginList: React.FC = () => {
  const [filter, setFilter] = useState<PluginStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allPlugins = pluginRegistry.getAll();
  const enabledPlugins = pluginRegistry.getEnabledPluginsForTenant(currentConfig);
  const enabledPluginIds = new Set(enabledPlugins.map((p) => p.id));

  const statusConfig = {
    [PluginStatus.PUBLISHED]: {
      label: '已发布',
      color: 'text-green-700 bg-green-50 border-green-200',
      dotColor: 'bg-green-500',
      icon: CheckCircle,
      description: '对所有租户开放',
    },
    [PluginStatus.GRAYSCALE]: {
      label: '灰度发布',
      color: 'text-yellow-700 bg-yellow-50 border-yellow-200',
      dotColor: 'bg-yellow-500',
      icon: AlertTriangle,
      description: '仅对指定租户开放',
    },
    [PluginStatus.DISABLED]: {
      label: '已禁用',
      color: 'text-red-700 bg-red-50 border-red-200',
      dotColor: 'bg-red-500',
      icon: Ban,
      description: '已下线，不可使用',
    },
  };

  const filteredPlugins = allPlugins.filter((plugin) => {
    const matchesFilter = filter === 'all' || plugin.status === filter;
    const matchesSearch =
      plugin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plugin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plugin.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = [
    {
      label: '已发布',
      value: allPlugins.filter((p) => p.status === PluginStatus.PUBLISHED).length,
      color: 'text-green-600',
      bg: 'bg-green-50',
      icon: CheckCircle,
    },
    {
      label: '灰度中',
      value: allPlugins.filter((p) => p.status === PluginStatus.GRAYSCALE).length,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      icon: AlertTriangle,
    },
    {
      label: '已禁用',
      value: allPlugins.filter((p) => p.status === PluginStatus.DISABLED).length,
      color: 'text-red-600',
      bg: 'bg-red-50',
      icon: Ban,
    },
    {
      label: '当前租户已启用',
      value: enabledPlugins.length,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      icon: Package,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Puzzle className="text-indigo-600" />
            插件管理中心
          </h1>
          <p className="text-gray-600 mt-1">
            当前租户: <span className="font-medium">{currentConfig.name}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow border p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={stat.color} size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <div className="p-4 border-b flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部
            </button>
            {Object.entries(statusConfig).map(([status, config]) => (
              <button
                key={status}
                onClick={() => setFilter(status as PluginStatus)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${config.dotColor}`} />
                {config.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="搜索插件..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full md:w-64 text-sm"
            />
          </div>
        </div>

        <div className="divide-y">
          {filteredPlugins.map((plugin) => {
            const statusInfo = statusConfig[plugin.status];
            const StatusIcon = statusInfo.icon;
            const isEnabled = enabledPluginIds.has(plugin.id);
            const isAvailable = pluginRegistry.isPluginAvailableForTenant(plugin.id, currentConfig);

            return (
              <div key={plugin.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Puzzle className="text-indigo-600" size={24} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <h3 className="font-semibold text-gray-900">{plugin.name}</h3>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${statusInfo.color}`}>
                        <StatusIcon size={12} />
                        {statusInfo.label}
                      </span>
                      {isEnabled && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                          <CheckCircle size={12} />
                          已启用
                        </span>
                      )}
                      {!isAvailable && !isEnabled && plugin.status !== PluginStatus.DISABLED && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200">
                          <Info size={12} />
                          不可用
                        </span>
                      )}
                      <span className="text-xs text-gray-500 font-mono">v{plugin.version}</span>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">{plugin.description}</p>

                    <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Tag size={12} />
                        ID: {plugin.id}
                      </span>
                      <span className="flex items-center gap-1">
                        <ExternalLink size={12} />
                        入口: {plugin.entry}
                      </span>
                      {plugin.status === PluginStatus.GRAYSCALE && plugin.grayscaleTenants && (
                        <span className="flex items-center gap-1">
                          <Users size={12} />
                          灰度租户: {plugin.grayscaleTenants.join(', ')}
                        </span>
                      )}
                      <span className="text-gray-400">{statusInfo.description}</span>
                    </div>
                  </div>

                  <ChevronRight className="text-gray-400 flex-shrink-0 mt-2" size={20} />
                </div>
              </div>
            );
          })}
        </div>

        {filteredPlugins.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            <Puzzle size={48} className="mx-auto mb-4 text-gray-300" />
            <p>暂无符合条件的插件</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PluginList;
