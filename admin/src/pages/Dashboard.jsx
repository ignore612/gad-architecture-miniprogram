import React, { useState, useEffect } from 'react';
import { Card, Statistic, Row, Col, Table, Tag } from 'antd';
import { ProjectOutlined, TeamOutlined, StarOutlined, EnvironmentOutlined } from '@ant-design/icons';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalDesigners: 0,
    benchmarkProjects: 0,
    cities: 0,
  });

  const [recentProjects, setRecentProjects] = useState([]);

  useEffect(() => {
    // 模拟数据加载
    setStats({
      totalProjects: 48,
      totalDesigners: 26,
      benchmarkProjects: 12,
      cities: 15,
    });

    setRecentProjects([
      {
        id: 1,
        name: '中央商务综合体',
        type: '商业建筑',
        location: '杭州市',
        isBenchmark: true,
        updateTime: '2024-01-20',
      },
      {
        id: 2,
        name: '滨江艺术中心',
        type: '公共建筑',
        location: '上海市',
        isBenchmark: false,
        updateTime: '2024-01-18',
      },
      {
        id: 3,
        name: '都市花园住宅',
        type: '住宅建筑',
        location: '北京市',
        isBenchmark: true,
        updateTime: '2024-01-15',
      },
    ]);
  }, []);

  const columns = [
    {
      title: '项目名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '项目类型',
      dataIndex: 'type',
      key: 'type',
      render: (type) => <Tag>{type}</Tag>,
    },
    {
      title: '所在城市',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: '标杆项目',
      dataIndex: 'isBenchmark',
      key: 'isBenchmark',
      render: (isBenchmark) => 
        isBenchmark ? <Tag color="red">标杆</Tag> : <Tag>普通</Tag>,
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">数据概览</h1>
        <p className="page-desc">实时查看系统数据统计</p>
      </div>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="项目总数"
              value={stats.totalProjects}
              prefix={<ProjectOutlined />}
              valueStyle={{ color: '#1a1a1a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="设计师总数"
              value={stats.totalDesigners}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1a1a1a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="标杆项目"
              value={stats.benchmarkProjects}
              prefix={<StarOutlined />}
              valueStyle={{ color: '#ef4444' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="覆盖城市"
              value={stats.cities}
              prefix={<EnvironmentOutlined />}
              valueStyle={{ color: '#1a1a1a' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="最近更新的项目" style={{ marginBottom: 24 }}>
        <Table
          columns={columns}
          dataSource={recentProjects}
          rowKey="id"
          pagination={false}
        />
      </Card>
    </div>
  );
}
