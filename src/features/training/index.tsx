import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Play,
  Clock,
  Users,
  Award,
  Search,
  Filter,
  Star,
  ChevronRight,
  CheckCircle2,
  Progress,
} from 'lucide-react';
import { currentConfig } from '@/configs';

interface Course {
  id: string;
  title: string;
  description: string;
  cover: string;
  category: string;
  duration: string;
  lessons: number;
  students: number;
  rating: number;
  progress: number;
  instructor: string;
  tags: string[];
}

const Training: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'ongoing' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const courses: Course[] = [
    {
      id: 'C001',
      title: 'React 高级开发实战',
      description: '深入学习 React Hooks、状态管理、性能优化等高级特性',
      cover: '🎯',
      category: '前端开发',
      duration: '12小时',
      lessons: 24,
      students: 1256,
      rating: 4.8,
      progress: 65,
      instructor: '张老师',
      tags: ['React', 'TypeScript', '高级'],
    },
    {
      id: 'C002',
      title: '企业数字化转型入门',
      description: '了解数字化转型的核心概念和实施路径',
      cover: '📊',
      category: '管理培训',
      duration: '6小时',
      lessons: 12,
      students: 892,
      rating: 4.6,
      progress: 100,
      instructor: '李教授',
      tags: ['管理', '数字化', '入门'],
    },
    {
      id: 'C003',
      title: '数据结构与算法精讲',
      description: '系统学习常用数据结构和算法思想',
      cover: '🧮',
      category: '计算机基础',
      duration: '20小时',
      lessons: 40,
      students: 2103,
      rating: 4.9,
      progress: 20,
      instructor: '王工程师',
      tags: ['算法', '数据结构'],
    },
    {
      id: 'C004',
      title: '团队协作与沟通技巧',
      description: '提升团队协作效率和跨部门沟通能力',
      cover: '🤝',
      category: '软技能',
      duration: '4小时',
      lessons: 8,
      students: 567,
      rating: 4.5,
      progress: 0,
      instructor: '赵教练',
      tags: ['沟通', '协作'],
    },
  ];

  const stats = [
    { label: '已完成课程', value: 12, icon: Award, color: 'text-green-600 bg-green-50' },
    { label: '学习中', value: 3, icon: BookOpen, color: 'text-blue-600 bg-blue-50' },
    { label: '累计学时', value: '48h', icon: Clock, color: 'text-purple-600 bg-purple-50' },
    { label: '获得证书', value: 5, icon: GraduationCap, color: 'text-orange-600 bg-orange-50' },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'ongoing') return course.progress > 0 && course.progress < 100;
    if (activeTab === 'completed') return course.progress === 100;
    return matchesSearch;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <GraduationCap className="text-purple-600" />
            {currentConfig.name} - 培训中心
          </h1>
          <p className="text-gray-600 mt-1">持续学习，提升专业能力</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="搜索课程..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow border p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2">
        {[
          { key: 'all', label: '全部课程' },
          { key: 'ongoing', label: '学习中' },
          { key: 'completed', label: '已完成' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-purple-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow border overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
            <div className="h-40 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center text-6xl">
              {course.cover}
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-block px-2 py-0.5 bg-purple-50 text-purple-700 text-xs rounded-full mb-2">
                    {course.category}
                  </span>
                  <h3 className="font-semibold text-gray-900">{course.title}</h3>
                </div>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen size={14} />
                  {course.lessons}课时
                </span>
                <span className="flex items-center gap-1">
                  <Users size={14} />
                  {course.students}
                </span>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">学习进度</span>
                  <span className="font-medium text-purple-600">{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-medium">{course.rating}</span>
                </div>
                <span className="text-sm text-gray-500">{course.instructor}</span>
              </div>

              <button className="w-full mt-2 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 font-medium">
                {course.progress === 100 ? (
                  <>
                    <CheckCircle2 size={16} />
                    查看证书
                  </>
                ) : course.progress > 0 ? (
                  <>
                    <Play size={16} />
                    继续学习
                  </>
                ) : (
                  <>
                    <BookOpen size={16} />
                    开始学习
                  </>
                )}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="bg-white rounded-lg shadow border p-12 text-center text-gray-500">
          <GraduationCap size={48} className="mx-auto mb-4 text-gray-300" />
          <p>暂无符合条件的课程</p>
        </div>
      )}
    </div>
  );
};

export default Training;
