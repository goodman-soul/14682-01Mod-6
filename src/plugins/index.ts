import { pluginRegistry } from './registry';
import { PluginStatus } from '@/configs/types';
import { BarChart3, ClipboardList, GraduationCap, MessageSquare } from 'lucide-react';

pluginRegistry.register({
  id: 'reports',
  name: '报表分析',
  description: '多维度数据分析和可视化报表',
  version: '1.0.0',
  status: PluginStatus.PUBLISHED,
  entryType: 'local',
  entry: '@/features/reports',
  menu: {
    name: '报表分析',
    path: '/reports',
    icon: 'BarChart3',
  },
  loader: () => import('@/features/reports'),
});

pluginRegistry.register({
  id: 'workorder',
  name: '工单系统',
  description: '工单管理、派发和跟踪处理',
  version: '1.0.0',
  status: PluginStatus.GRAYSCALE,
  entryType: 'local',
  entry: '@/features/workorder',
  menu: {
    name: '工单系统',
    path: '/workorder',
    icon: 'ClipboardList',
  },
  grayscaleTenants: ['client-a'],
  loader: () => import('@/features/workorder'),
});

pluginRegistry.register({
  id: 'training',
  name: '培训中心',
  description: '在线课程、考试和学习进度管理',
  version: '1.0.0',
  status: PluginStatus.PUBLISHED,
  entryType: 'local',
  entry: '@/features/training',
  menu: {
    name: '培训中心',
    path: '/training',
    icon: 'GraduationCap',
  },
  loader: () => import('@/features/training'),
});

pluginRegistry.register({
  id: 'social-feed',
  name: '社交动态',
  description: '团队动态分享和互动社区',
  version: '1.0.0',
  status: PluginStatus.PUBLISHED,
  entryType: 'local',
  entry: '@/features/social-feed',
  menu: {
    name: '社交动态',
    path: '/social-feed',
    icon: 'MessageSquare',
  },
  loader: () => import('@/features/social-feed'),
});

export const iconMap: Record<string, any> = {
  BarChart3,
  ClipboardList,
  GraduationCap,
  MessageSquare,
};
