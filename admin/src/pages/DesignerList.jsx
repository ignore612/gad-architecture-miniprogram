import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Tag, Modal, message, Input, Avatar } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Search } = Input;

export default function DesignerList() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    setTimeout(() => {
      setData([
        {
          id: 1,
          name: '张建筑',
          position: '首席建筑师',
          isLead: true,
          specialty: '商业建筑,公共建筑',
          projectCount: 15,
          bio: '拥有20年建筑设计经验',
          updateTime: '2024-01-20 10:30',
        },
        {
          id: 2,
          name: '李设计',
          position: '高级建筑师',
          isLead: false,
          specialty: '住宅建筑,景观设计',
          projectCount: 12,
          bio: '专注于绿色建筑设计',
          updateTime: '2024-01-18 15:20',
        },
        {
          id: 3,
          name: '王工程',
          position: '主创建筑师',
          isLead: true,
          specialty: '工业建筑,结构设计',
          projectCount: 18,
          bio: '国家一级注册建筑师',
          updateTime: '2024-01-15 09:45',
        },
      ]);
      setLoading(false);
    }, 500);
  };

  const handleDelete = (record) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除设计师"${record.name}"吗?`,
      okText: '确定',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        setData(data.filter(item => item.id !== record.id));
        message.success('删除成功');
      },
    });
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '头像',
      dataIndex: 'avatar',
      key: 'avatar',
      width: 80,
      render: () => <Avatar icon={<UserOutlined />} size={40} />,
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      width: 120,
    },
    {
      title: '职位',
      dataIndex: 'position',
      key: 'position',
      width: 150,
    },
    {
      title: '主创设计师',
      dataIndex: 'isLead',
      key: 'isLead',
      width: 120,
      render: (isLead) => 
        isLead ? <Tag color="purple">主创</Tag> : <Tag>普通</Tag>,
      filters: [
        { text: '主创设计师', value: true },
        { text: '普通设计师', value: false },
      ],
      onFilter: (value, record) => record.isLead === value,
    },
    {
      title: '专长领域',
      dataIndex: 'specialty',
      key: 'specialty',
      width: 200,
    },
    {
      title: '参与项目',
      dataIndex: 'projectCount',
      key: 'projectCount',
      width: 100,
      sorter: (a, b) => a.projectCount - b.projectCount,
    },
    {
      title: '个人简介',
      dataIndex: 'bio',
      key: 'bio',
      ellipsis: true,
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 160,
    },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/designers/edit/${record.id}`)}
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">设计师管理</h1>
        <p className="page-desc">管理所有建筑设计师信息</p>
      </div>

      <div className="content-card">
        <div className="action-bar">
          <Search
            placeholder="搜索设计师姓名"
            allowClear
            style={{ width: 300 }}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate('/designers/new')}
          >
            新增设计师
          </Button>
        </div>

        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          scroll={{ x: 1300 }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </div>
    </div>
  );
}
