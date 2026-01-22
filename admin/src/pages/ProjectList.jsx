import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Tag, Modal, message, Input, Tooltip, Badge } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EnvironmentOutlined, PictureOutlined, FileImageOutlined, TeamOutlined, AudioOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Search } = Input;

export default function ProjectList() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    // 模拟数据
    setTimeout(() => {
      setData([
        {
          id: 1,
          name: '中央商务综合体',
          type: '商业建筑',
          location: '浙江省 杭州市',
          address: '西湖区文三路',
          latitude: 30.2741,
          longitude: 120.1551,
          area: 25000,
          completedYear: 2023,
          isBenchmark: true,
          imageCount: 8,
          blueprintCount: 3,
          hasAudioIntro: true,
          designers: ['张建筑', '李设计'],
          leadDesigner: '张建筑',
          updateTime: '2024-01-20 10:30',
        },
        {
          id: 2,
          name: '滨江艺术中心',
          type: '公共建筑',
          location: '上海市 黄浦区',
          address: '外滩大道',
          latitude: 31.2304,
          longitude: 121.4737,
          area: 18000,
          completedYear: 2023,
          isBenchmark: false,
          imageCount: 6,
          blueprintCount: 0,
          hasAudioIntro: false,
          designers: ['王工程'],
          leadDesigner: '王工程',
          updateTime: '2024-01-18 15:20',
        },
        {
          id: 3,
          name: '都市花园住宅',
          type: '住宅建筑',
          location: '北京市 朝阳区',
          address: '朝阳公园路',
          latitude: 39.9042,
          longitude: 116.4074,
          area: 32000,
          completedYear: 2022,
          isBenchmark: true,
          imageCount: 10,
          blueprintCount: 5,
          hasAudioIntro: true,
          designers: ['张建筑', '李设计', '赵规划'],
          leadDesigner: '张建筑',
          updateTime: '2024-01-15 09:45',
        },
      ]);
      setLoading(false);
    }, 500);
  };

  const handleDelete = (record) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除项目"${record.name}"吗?`,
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
      width: 70,
    },
    {
      title: '项目名称',
      dataIndex: 'name',
      key: 'name',
      width: 180,
      ellipsis: true,
    },
    {
      title: '项目类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type) => <Tag>{type}</Tag>,
      filters: [
        { text: '商业建筑', value: '商业建筑' },
        { text: '住宅建筑', value: '住宅建筑' },
        { text: '公共建筑', value: '公共建筑' },
        { text: '工业建筑', value: '工业建筑' },
      ],
      onFilter: (value, record) => record.type === value,
    },
    {
      title: '所在地',
      dataIndex: 'location',
      key: 'location',
      width: 150,
    },
    {
      title: '详细地址',
      dataIndex: 'address',
      key: 'address',
      width: 150,
      ellipsis: true,
    },
    {
      title: '地理位置',
      key: 'coordinates',
      width: 100,
      render: (_, record) => (
        <Tooltip title={`经度: ${record.longitude}, 纬度: ${record.latitude}`}>
          <Tag icon={<EnvironmentOutlined />} color="blue">
            已定位
          </Tag>
        </Tooltip>
      ),
    },
    {
      title: '建筑面积',
      dataIndex: 'area',
      key: 'area',
      width: 110,
      render: (area) => `${area.toLocaleString()}㎡`,
    },
    {
      title: '完工年份',
      dataIndex: 'completedYear',
      key: 'completedYear',
      width: 90,
      sorter: (a, b) => a.completedYear - b.completedYear,
    },
    {
      title: '设计师',
      key: 'designers',
      width: 200,
      render: (_, record) => (
        <div>
          <div style={{ marginBottom: 4 }}>
            <TeamOutlined style={{ marginRight: 4 }} />
            {record.designers.length} 位设计师
          </div>
          <div style={{ fontSize: 12, color: '#666' }}>
            主创: <Tag color="purple" size="small">{record.leadDesigner}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: '项目图片',
      dataIndex: 'imageCount',
      key: 'imageCount',
      width: 90,
      render: (count) => (
        <Badge count={count} showZero color="#52c41a">
          <PictureOutlined style={{ fontSize: 24 }} />
        </Badge>
      ),
    },
    {
      title: '设计图纸',
      dataIndex: 'blueprintCount',
      key: 'blueprintCount',
      width: 90,
      render: (count) => (
        count > 0 ? (
          <Badge count={count} color="#1890ff">
            <FileImageOutlined style={{ fontSize: 24 }} />
          </Badge>
        ) : (
          <span style={{ color: '#999' }}>无</span>
        )
      ),
    },
    {
      title: '主创导言',
      dataIndex: 'hasAudioIntro',
      key: 'hasAudioIntro',
      width: 90,
      render: (hasAudio) => (
        hasAudio ? (
          <Tooltip title="已上传主创导言音频">
            <Tag icon={<CheckCircleOutlined />} color="success">
              已上传
            </Tag>
          </Tooltip>
        ) : (
          <Tooltip title="未上传主创导言音频">
            <Tag icon={<CloseCircleOutlined />} color="default">
              未上传
            </Tag>
          </Tooltip>
        )
      ),
      filters: [
        { text: '已上传', value: true },
        { text: '未上传', value: false },
      ],
      onFilter: (value, record) => record.hasAudioIntro === value,
    },
    {
      title: '标杆项目',
      dataIndex: 'isBenchmark',
      key: 'isBenchmark',
      width: 90,
      render: (isBenchmark) => 
        isBenchmark ? <Tag color="red">标杆</Tag> : <Tag>普通</Tag>,
      filters: [
        { text: '标杆项目', value: true },
        { text: '普通项目', value: false },
      ],
      onFilter: (value, record) => record.isBenchmark === value,
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 150,
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/projects/edit/${record.id}`)}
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
        <h1 className="page-title">项目管理</h1>
        <p className="page-desc">管理所有建筑项目信息</p>
      </div>

      <div className="content-card">
        <div className="action-bar">
          <Space>
            <Search
              placeholder="搜索项目名称"
              allowClear
              style={{ width: 300 }}
              onSearch={setSearchText}
            />
          </Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate('/projects/new')}
          >
            新增项目
          </Button>
        </div>

        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          scroll={{ x: 1900 }}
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
