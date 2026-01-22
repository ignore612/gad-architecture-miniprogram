import React, { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Select, Switch, Button, Upload, message, Space, Cascader, Card, Row, Col, Modal, Image, Divider, Table, Tag } from 'antd';
import { PlusOutlined, SaveOutlined, CloseOutlined, EnvironmentOutlined, DeleteOutlined, EyeOutlined, UserAddOutlined, AudioOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import MapPicker from '../components/MapPicker';

const { TextArea } = Input;

export default function ProjectForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [blueprints, setBlueprints] = useState([]);
  const [audioFile, setAudioFile] = useState(null);
  const [selectedDesigners, setSelectedDesigners] = useState([]);
  const [leadDesignerId, setLeadDesignerId] = useState(null);
  const [designerModalVisible, setDesignerModalVisible] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');
  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
    address: ''
  });

  // 设计师选择相关状态
  const [designerSearchText, setDesignerSearchText] = useState('');
  const [designerList, setDesignerList] = useState([]);
  const [designerLoading, setDesignerLoading] = useState(false);
  const [designerPagination, setDesignerPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const projectTypes = [
    { label: '商业建筑', value: 'commercial' },
    { label: '住宅建筑', value: 'residential' },
    { label: '公共建筑', value: 'public' },
    { label: '工业建筑', value: 'industrial' },
  ];

  const cityOptions = [
    {
      value: '浙江省',
      label: '浙江省',
      children: [
        { value: '杭州市', label: '杭州市' },
        { value: '宁波市', label: '宁波市' },
        { value: '温州市', label: '温州市' },
      ],
    },
    {
      value: '上海市',
      label: '上海市',
      children: [
        { value: '黄浦区', label: '黄浦区' },
        { value: '徐汇区', label: '徐汇区' },
        { value: '静安区', label: '静安区' },
      ],
    },
    {
      value: '北京市',
      label: '北京市',
      children: [
        { value: '朝阳区', label: '朝阳区' },
        { value: '海淀区', label: '海淀区' },
        { value: '东城区', label: '东城区' },
      ],
    },
  ];

  useEffect(() => {
    if (id) {
      loadProjectData(id);
    }
  }, [id]);

  const loadProjectData = (projectId) => {
    // 模拟加载数据
    setTimeout(() => {
      const mockData = {
        name: '中央商务综合体',
        type: 'commercial',
        location: ['浙江省', '杭州市'],
        address: '西湖区文三路',
        area: 25000,
        completedYear: 2023,
        isBenchmark: true,
        description: '这是一个现代化的商业综合体项目,集购物、办公、休闲于一体...',
        latitude: 30.2741,
        longitude: 120.1551,
      };
      
      form.setFieldsValue(mockData);
      setLocation({
        latitude: mockData.latitude,
        longitude: mockData.longitude,
        address: mockData.address
      });
      
      // 模拟已选择的设计师
      setSelectedDesigners([
        { id: 1, name: '张建筑', position: '首席建筑师' },
        { id: 2, name: '李设计', position: '高级建筑师' },
      ]);
      setLeadDesignerId(1);
      
      // 模拟已上传的图片
      setImages([
        {
          uid: '-1',
          name: 'image1.jpg',
          status: 'done',
          url: 'https://via.placeholder.com/300x200?text=Project+Image+1',
        },
        {
          uid: '-2',
          name: 'image2.jpg',
          status: 'done',
          url: 'https://via.placeholder.com/300x200?text=Project+Image+2',
        },
      ]);
      
      // 模拟设计图纸
      setBlueprints([
        {
          uid: '-3',
          name: 'blueprint1.jpg',
          status: 'done',
          url: 'https://via.placeholder.com/400x300?text=Blueprint+1',
        },
      ]);

      // 模拟主创导言音频
      setAudioFile({
        uid: '-4',
        name: '主创导言.mp3',
        status: 'done',
        url: 'https://example.com/audio.mp3',
        duration: '3:25'
      });
    }, 300);
  };

  // 加载设计师列表(分页+搜索)
  const loadDesigners = (page = 1, search = '') => {
    setDesignerLoading(true);
    // 模拟API调用
    setTimeout(() => {
      // 模拟1000+设计师数据
      const allDesigners = Array.from({ length: 1050 }, (_, i) => ({
        id: i + 1,
        name: `设计师${i + 1}`,
        position: ['首席建筑师', '高级建筑师', '建筑师', '助理建筑师'][i % 4],
        specialty: ['商业建筑', '住宅建筑', '公共建筑', '景观设计'][i % 4],
        projectCount: Math.floor(Math.random() * 50),
      }));

      // 搜索过滤
      const filtered = search 
        ? allDesigners.filter(d => d.name.includes(search) || d.position.includes(search))
        : allDesigners;

      // 分页
      const start = (page - 1) * 10;
      const end = start + 10;
      const paged = filtered.slice(start, end);

      setDesignerList(paged);
      setDesignerPagination({
        current: page,
        pageSize: 10,
        total: filtered.length
      });
      setDesignerLoading(false);
    }, 500);
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const submitData = {
        ...values,
        designers: selectedDesigners.map(d => d.id),
        leadDesignerId,
        latitude: location.latitude,
        longitude: location.longitude,
        images: images.map(img => img.url || img.response?.url),
        blueprints: blueprints.map(bp => bp.url || bp.response?.url),
        audioIntro: audioFile ? (audioFile.url || audioFile.response?.url) : null,
      };
      console.log('提交的数据:', submitData);
      
      // 验证必填字段
      if (!location.latitude || !location.longitude) {
        message.warning('请选择项目地理位置');
        setLoading(false);
        return;
      }
      
      if (selectedDesigners.length === 0) {
        message.warning('请至少选择一位建筑设计师');
        setLoading(false);
        return;
      }
      
      if (!leadDesignerId) {
        message.warning('请设置主创设计师');
        setLoading(false);
        return;
      }
      
      await new Promise(resolve => setTimeout(resolve, 500));
      message.success(id ? '保存成功' : '创建成功');
      navigate('/projects');
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadChange = ({ fileList }) => {
    setImages(fileList);
  };

  const handleBlueprintChange = ({ fileList }) => {
    setBlueprints(fileList);
  };

  const handleAudioChange = ({ fileList }) => {
    if (fileList.length > 0) {
      setAudioFile(fileList[0]);
    } else {
      setAudioFile(null);
    }
  };

  const handlePreview = async (file) => {
    setPreviewImage(file.url || file.preview);
    setPreviewVisible(true);
    setPreviewTitle(file.name || file.url.substring(file.url.lastIndexOf('/') + 1));
  };

  const handleRemoveImage = (file) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这张图片吗?',
      okText: '确定',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        setImages(images.filter(img => img.uid !== file.uid));
        message.success('删除成功');
      },
    });
    return false;
  };

  const handleRemoveBlueprint = (file) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这张设计图纸吗?',
      okText: '确定',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        setBlueprints(blueprints.filter(bp => bp.uid !== file.uid));
        message.success('删除成功');
      },
    });
    return false;
  };

  const handleRemoveAudio = () => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除主创导言音频吗?',
      okText: '确定',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        setAudioFile(null);
        message.success('删除成功');
      },
    });
  };

  const handleSelectLocation = () => {
    setLocationModalVisible(true);
  };

  const handleLocationConfirm = () => {
    setLocationModalVisible(false);
    message.success('位置设置成功');
  };

  // 打开设计师选择弹窗
  const handleOpenDesignerModal = () => {
    setDesignerModalVisible(true);
    loadDesigners(1, '');
  };

  // 设计师搜索
  const handleDesignerSearch = (value) => {
    setDesignerSearchText(value);
    loadDesigners(1, value);
  };

  // 设计师表格翻页
  const handleDesignerTableChange = (pagination) => {
    loadDesigners(pagination.current, designerSearchText);
  };

  // 添加设计师到项目
  const handleAddDesigner = (designer) => {
    if (selectedDesigners.find(d => d.id === designer.id)) {
      message.warning('该设计师已添加');
      return;
    }
    setSelectedDesigners([...selectedDesigners, designer]);
    message.success(`已添加 ${designer.name}`);
  };

  // 移除设计师
  const handleRemoveDesigner = (designerId) => {
    setSelectedDesigners(selectedDesigners.filter(d => d.id !== designerId));
    // 如果移除的是主创,清空主创选择
    if (leadDesignerId === designerId) {
      setLeadDesignerId(null);
    }
    message.success('已移除');
  };

  // 设置主创设计师
  const handleSetLeadDesigner = (designerId) => {
    setLeadDesignerId(designerId);
    message.success('已设置为主创设计师');
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>上传图片</div>
    </div>
  );

  const audioUploadButton = (
    <div>
      <AudioOutlined />
      <div style={{ marginTop: 8 }}>上传音频</div>
    </div>
  );

  // 设计师表格列
  const designerColumns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 70,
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
      width: 120,
    },
    {
      title: '专长',
      dataIndex: 'specialty',
      key: 'specialty',
      width: 120,
    },
    {
      title: '参与项目',
      dataIndex: 'projectCount',
      key: 'projectCount',
      width: 100,
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Button
          type="primary"
          size="small"
          onClick={() => handleAddDesigner(record)}
        >
          添加
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{id ? '编辑项目' : '新增项目'}</h1>
        <p className="page-desc">填写项目基本信息和详细资料</p>
      </div>

      <div className="content-card">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            isBenchmark: false,
            completedYear: new Date().getFullYear(),
          }}
        >
          {/* 基本信息 */}
          <Card title="基本信息" style={{ marginBottom: 24 }}>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="项目名称"
                  name="name"
                  rules={[{ required: true, message: '请输入项目名称' }]}
                >
                  <Input placeholder="请输入项目名称" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="项目类型"
                  name="type"
                  rules={[{ required: true, message: '请选择项目类型' }]}
                >
                  <Select placeholder="请选择项目类型" size="large" options={projectTypes} />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="建筑面积(㎡)"
                  name="area"
                  rules={[{ required: true, message: '请输入建筑面积' }]}
                >
                  <InputNumber
                    placeholder="请输入建筑面积"
                    style={{ width: '100%' }}
                    min={0}
                    size="large"
                    formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="完工年份"
                  name="completedYear"
                  rules={[{ required: true, message: '请输入完工年份' }]}
                >
                  <InputNumber
                    placeholder="请输入完工年份"
                    style={{ width: '100%' }}
                    min={2000}
                    max={2030}
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="标杆项目"
              name="isBenchmark"
              valuePropName="checked"
            >
              <Switch checkedChildren="是" unCheckedChildren="否" />
            </Form.Item>

            <Form.Item
              label="项目简介"
              name="description"
            >
              <TextArea
                placeholder="请输入项目简介"
                rows={4}
                showCount
                maxLength={500}
              />
            </Form.Item>
          </Card>

          {/* 地理位置 */}
          <Card title="地理位置" style={{ marginBottom: 24 }}>
            <Form.Item
              label="所在地区"
              name="location"
              rules={[{ required: true, message: '请选择所在地区' }]}
            >
              <Cascader
                options={cityOptions}
                placeholder="请选择省份/城市"
                size="large"
                showSearch
              />
            </Form.Item>

            <Form.Item
              label="详细地址"
              name="address"
              rules={[{ required: true, message: '请输入详细地址' }]}
            >
              <Input placeholder="请输入详细地址" size="large" />
            </Form.Item>

            <Form.Item label="地图定位" required>
              <Space direction="vertical" style={{ width: '100%' }}>
                <Button
                  icon={<EnvironmentOutlined />}
                  onClick={handleSelectLocation}
                  size="large"
                >
                  {location.latitude ? '重新选择位置' : '选择地图位置'}
                </Button>
                {location.latitude && (
                  <div style={{ 
                    padding: 12, 
                    background: '#f5f5f5', 
                    borderRadius: 4,
                    fontSize: 14 
                  }}>
                    <div>经度: {location.longitude}</div>
                    <div>纬度: {location.latitude}</div>
                    <div style={{ color: '#999', marginTop: 4 }}>
                      用于小程序地图标记和附近项目搜索
                    </div>
                  </div>
                )}
              </Space>
            </Form.Item>
          </Card>

          {/* 建筑设计师 */}
          <Card title="建筑设计师" style={{ marginBottom: 24 }}>
            <Form.Item 
              label="参与设计师" 
              required
              extra={`已选择 ${selectedDesigners.length} 位设计师,点击下方按钮从设计师库中选择`}
            >
              <Button
                icon={<UserAddOutlined />}
                onClick={handleOpenDesignerModal}
                size="large"
                style={{ marginBottom: 16 }}
              >
                选择设计师
              </Button>

              {selectedDesigners.length > 0 && (
                <div style={{ 
                  padding: 16, 
                  background: '#fafafa', 
                  borderRadius: 4,
                  marginTop: 16 
                }}>
                  <div style={{ marginBottom: 12, fontWeight: 500 }}>已选择的设计师:</div>
                  <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    {selectedDesigners.map(designer => (
                      <div 
                        key={designer.id}
                        style={{ 
                          padding: 12, 
                          background: '#fff', 
                          borderRadius: 4,
                          border: leadDesignerId === designer.id ? '2px solid #1890ff' : '1px solid #d9d9d9',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 500 }}>
                            {designer.name}
                            {leadDesignerId === designer.id && (
                              <Tag color="purple" style={{ marginLeft: 8 }}>主创</Tag>
                            )}
                          </div>
                          <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                            {designer.position}
                          </div>
                        </div>
                        <Space>
                          {leadDesignerId !== designer.id && (
                            <Button
                              type="link"
                              size="small"
                              onClick={() => handleSetLeadDesigner(designer.id)}
                            >
                              设为主创
                            </Button>
                          )}
                          <Button
                            type="link"
                            danger
                            size="small"
                            onClick={() => handleRemoveDesigner(designer.id)}
                          >
                            移除
                          </Button>
                        </Space>
                      </div>
                    ))}
                  </Space>
                </div>
              )}
            </Form.Item>
          </Card>

          {/* 主创导言 */}
          <Card title="主创导言" style={{ marginBottom: 24 }}>
            <Form.Item 
              label="主创导言音频"
              extra="上传主创设计师对本项目的音频导言,支持MP3/WAV格式,建议3-5分钟"
            >
              {!audioFile ? (
                <Upload
                  listType="picture-card"
                  fileList={[]}
                  onChange={handleAudioChange}
                  beforeUpload={() => false}
                  accept="audio/*"
                  maxCount={1}
                >
                  {audioUploadButton}
                </Upload>
              ) : (
                <div style={{ 
                  padding: 16, 
                  background: '#f0f5ff', 
                  borderRadius: 4,
                  border: '1px solid #adc6ff'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                        <AudioOutlined style={{ fontSize: 24, marginRight: 12, color: '#1890ff' }} />
                        <div>
                          <div style={{ fontWeight: 500 }}>{audioFile.name}</div>
                          {audioFile.duration && (
                            <div style={{ fontSize: 12, color: '#999' }}>
                              时长: {audioFile.duration}
                            </div>
                          )}
                        </div>
                      </div>
                      {audioFile.url && (
                        <audio 
                          controls 
                          src={audioFile.url} 
                          style={{ width: '100%', marginTop: 8 }}
                        />
                      )}
                    </div>
                    <Space style={{ marginLeft: 16 }}>
                      <Button
                        type="link"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={handleRemoveAudio}
                      >
                        删除
                      </Button>
                    </Space>
                  </div>
                </div>
              )}
            </Form.Item>
          </Card>

          {/* 项目图片 */}
          <Card title="项目图片" style={{ marginBottom: 24 }}>
            <Form.Item 
              label="展示图片"
              extra="建议上传高质量图片,支持JPG/PNG格式,最多10张"
            >
              <Upload
                listType="picture-card"
                fileList={images}
                onChange={handleUploadChange}
                onPreview={handlePreview}
                onRemove={handleRemoveImage}
                beforeUpload={() => false}
              >
                {images.length >= 10 ? null : uploadButton}
              </Upload>
            </Form.Item>

            {images.length > 0 && (
              <div style={{ 
                marginTop: 16, 
                padding: 12, 
                background: '#fafafa', 
                borderRadius: 4 
              }}>
                <div style={{ marginBottom: 8, fontWeight: 500 }}>已上传 {images.length} 张图片</div>
                <Space wrap>
                  {images.map(img => (
                    <div 
                      key={img.uid}
                      style={{ 
                        position: 'relative',
                        width: 80,
                        height: 80,
                        cursor: 'pointer'
                      }}
                    >
                      <Image
                        src={img.url || img.preview}
                        alt={img.name}
                        width={80}
                        height={80}
                        style={{ objectFit: 'cover', borderRadius: 4 }}
                        preview={{
                          mask: (
                            <Space>
                              <EyeOutlined />
                              预览
                            </Space>
                          )
                        }}
                      />
                    </div>
                  ))}
                </Space>
              </div>
            )}
          </Card>

          {/* 设计图纸 */}
          <Card title="设计图纸" style={{ marginBottom: 24 }}>
            <Form.Item 
              label="施工图纸"
              extra="上传建筑设计图纸,如果没有图纸则在小程序中不显示该栏目"
            >
              <Upload
                listType="picture-card"
                fileList={blueprints}
                onChange={handleBlueprintChange}
                onPreview={handlePreview}
                onRemove={handleRemoveBlueprint}
                beforeUpload={() => false}
              >
                {blueprints.length >= 10 ? null : uploadButton}
              </Upload>
            </Form.Item>

            {blueprints.length > 0 && (
              <div style={{ 
                marginTop: 16, 
                padding: 12, 
                background: '#fff7e6', 
                borderRadius: 4,
                border: '1px solid #ffd591'
              }}>
                <div style={{ marginBottom: 8, fontWeight: 500 }}>
                  已上传 {blueprints.length} 张设计图纸
                </div>
                <div style={{ fontSize: 12, color: '#999' }}>
                  这些图纸将在项目详情页单独展示
                </div>
              </div>
            )}
          </Card>

          <Divider />

          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                loading={loading}
                size="large"
              >
                保存
              </Button>
              <Button
                icon={<CloseOutlined />}
                onClick={() => navigate('/projects')}
                size="large"
              >
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </div>

      {/* 设计师选择弹窗 */}
      <Modal
        title="选择设计师"
        open={designerModalVisible}
        onCancel={() => setDesignerModalVisible(false)}
        width={1000}
        footer={[
          <Button key="close" onClick={() => setDesignerModalVisible(false)}>
            关闭
          </Button>
        ]}
      >
        <div style={{ marginBottom: 16 }}>
          <Input.Search
            placeholder="搜索设计师姓名或职位"
            allowClear
            enterButton="搜索"
            size="large"
            onSearch={handleDesignerSearch}
            style={{ width: 400 }}
          />
          <div style={{ marginTop: 8, color: '#999', fontSize: 12 }}>
            提示: 点击"添加"按钮将设计师加入项目团队,共有 {designerPagination.total} 位设计师
          </div>
        </div>
        <Table
          columns={designerColumns}
          dataSource={designerList}
          rowKey="id"
          loading={designerLoading}
          pagination={designerPagination}
          onChange={handleDesignerTableChange}
          scroll={{ y: 400 }}
        />
      </Modal>

      {/* 地图选择器模态框 */}
      <Modal
        title="选择项目位置"
        open={locationModalVisible}
        onOk={handleLocationConfirm}
        onCancel={() => setLocationModalVisible(false)}
        width={900}
        okText="确定"
        cancelText="取消"
      >
        <MapPicker
          value={location}
          onChange={(newLocation) => setLocation({ ...location, ...newLocation })}
          address={form.getFieldValue('address')}
        />
      </Modal>

      {/* 图片预览模态框 */}
      <Modal
        open={previewVisible}
        title={previewTitle}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
        width={800}
      >
        <img alt="preview" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </div>
  );
}
