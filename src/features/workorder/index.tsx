import React, { useState } from 'react';
import {
  ClipboardList,
  Plus,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  Circle,
  User,
  ChevronDown,
  MoreVertical,
} from 'lucide-react';
import { currentConfig } from '@/configs';

interface WorkOrder {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  createdAt: string;
  deadline: string;
}

const WorkOrder: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const workOrders: WorkOrder[] = [
    {
      id: 'WO-2025-001',
      title: '系统登录异常处理',
      description: '用户反馈无法正常登录系统，需要排查认证服务问题',
      status: 'processing',
      priority: 'high',
      assignee: '张工程师',
      createdAt: '2025-06-10',
      deadline: '2025-06-15',
    },
    {
      id: 'WO-2025-002',
      title: '数据库性能优化',
      description: '报表查询响应缓慢，需要优化索引和查询语句',
      status: 'pending',
      priority: 'medium',
      assignee: '李工程师',
      createdAt: '2025-06-12',
      deadline: '2025-06-20',
    },
    {
      id: 'WO-2025-003',
      title: '新增用户权限管理功能',
      description: '客户要求增加精细化的权限控制体系',
      status: 'completed',
      priority: 'high',
      assignee: '王工程师',
      createdAt: '2025-06-05',
      deadline: '2025-06-12',
    },
    {
      id: 'WO-2025-004',
      title: '移动端适配优化',
      description: '部分页面在移动端显示异常',
      status: 'pending',
      priority: 'low',
      assignee: '赵工程师',
      createdAt: '2025-06-13',
      deadline: '2025-06-25',
    },
  ];

  const statusConfig = {
    pending: { label: '待处理', color: 'text-yellow-700 bg-yellow-50', icon: Clock },
    processing: { label: '处理中', color: 'text-blue-700 bg-blue-50', icon: Circle },
    completed: { label: '已完成', color: 'text-green-700 bg-green-50', icon: CheckCircle2 },
    cancelled: { label: '已取消', color: 'text-gray-700 bg-gray-50', icon: AlertCircle },
  };

  const priorityConfig = {
    low: { label: '低', color: 'text-gray-600 bg-gray-100' },
    medium: { label: '中', color: 'text-orange-600 bg-orange-100' },
    high: { label: '高', color: 'text-red-600 bg-red-100' },
  };

  const filteredOrders = workOrders.filter((order) => {
    const matchesSearch =
      order.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: '全部工单', value: workOrders.length, color: 'text-blue-600' },
    { label: '待处理', value: workOrders.filter((o) => o.status === 'pending').length, color: 'text-yellow-600' },
    { label: '处理中', value: workOrders.filter((o) => o.status === 'processing').length, color: 'text-indigo-600' },
    { label: '已完成', value: workOrders.filter((o) => o.status === 'completed').length, color: 'text-green-600' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <ClipboardList className="text-blue-600" />
            {currentConfig.name} - 工单系统
          </h1>
          <p className="text-gray-600 mt-1">统一管理和跟踪各类工单任务</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus size={18} />
          创建工单
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow border p-4">
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow border">
        <div className="p-4 border-b flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex flex-1 gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="搜索工单编号或标题..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter size={16} />
                筛选
                <ChevronDown size={16} />
              </button>
            </div>
          </div>
          <div className="flex gap-2">
            {['all', 'pending', 'processing', 'completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status === 'all' ? '全部' : statusConfig[status as keyof typeof statusConfig].label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y">
          {filteredOrders.map((order) => {
            const StatusIcon = statusConfig[order.status].icon;
            return (
              <div key={order.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-mono text-gray-500">{order.id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityConfig[order.priority].color}`}>
                        {priorityConfig[order.priority].label}优先级
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig[order.status].color}`}>
                        <StatusIcon size={12} />
                        {statusConfig[order.status].label}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{order.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{order.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {order.assignee}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        创建于 {order.createdAt}
                      </span>
                      <span>截止: {order.deadline}</span>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            <ClipboardList size={48} className="mx-auto mb-4 text-gray-300" />
            <p>暂无符合条件的工单</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkOrder;
