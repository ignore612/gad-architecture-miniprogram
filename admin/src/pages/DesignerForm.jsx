import React, { useState, useEffect } from 'react';
import { Form, Input, Switch, Button, Upload, message, Space, Avatar } from 'antd';
import { PlusOutlined, SaveOutlined, CloseOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';

const { TextArea } = Input;

export default function DesignerForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    if (id) {
      loadDesignerData(id);
    }
  }, [id]);

  const loadDesignerData = (designerId) => {
    setTimeout(() => {
      form.setFieldsValue({
        name: '张建筑',
        position: '首席建筑师',
        isLead: true,
        specialty: '商业建筑,公共建筑',
        bio: '拥有20年建筑设计经验,主持过多个国家级重点项目...',
        education: '清华大学建筑学硕士',
        awards: '2020年中国建筑设计金奖\n2019年亚洲建筑师协会优秀奖',
      });
    }, 300);
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      console.log('提交的数据:', values);
      await new Promise(resolve => setTimeout(resolve, 500));
      message.success(id ? '保存成功' : '创建成功');
      navigate('/designers');
    } catch (error) {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = (info) => {
    if (info.file.status === 'done') {
      setAvatar(info.file.originFileObj);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{id ? '编辑设计师' : '新增设计师'}</h1>
        <p className="page-desc">填写设计师基本信息和详细资料</p>
      </div>

      <div className="content-card">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            isLead: false,
          }}
        >
          <Form.Item label="头像">
            <Upload
              listType="picture-circle"
              showUploadList={false}
              beforeUpload={() => false}
              onChange={handleAvatarChange}
            >
              {avatar ? (
                <Avatar src={URL.createObjectURL(avatar)} size={100} />
              ) : (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>上传头像</div>
                </div>
              )}
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 8 }}>
              建议上传1:1比例的正方形图片
            </div>
          </Form.Item>

          <Form.Item
            label="姓名"
            name="name"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input placeholder="请输入姓名" size="large" />
          </Form.Item>

          <Form.Item
            label="职位"
            name="position"
            rules={[{ required: true, message: '请输入职位' }]}
          >
            <Input placeholder="如:首席建筑师、高级建筑师" size="large" />
          </Form.Item>

          <Form.Item
            label="主创设计师"
            name="isLead"
            valuePropName="checked"
          >
            <Switch checkedChildren="是" unCheckedChildren="否" />
          </Form.Item>

          <Form.Item
            label="专长领域"
            name="specialty"
            rules={[{ required: true, message: '请输入专长领域' }]}
          >
            <Input placeholder="如:商业建筑,公共建筑(多个用逗号分隔)" size="large" />
          </Form.Item>

          <Form.Item
            label="教育背景"
            name="education"
          >
            <Input placeholder="请输入教育背景" size="large" />
          </Form.Item>

          <Form.Item
            label="个人简介"
            name="bio"
            rules={[{ required: true, message: '请输入个人简介' }]}
          >
            <TextArea
              placeholder="请输入个人简介"
              rows={4}
              showCount
              maxLength={500}
            />
          </Form.Item>

          <Form.Item
            label="获奖经历"
            name="awards"
          >
            <TextArea
              placeholder="请输入获奖经历(每行一个奖项)"
              rows={4}
            />
          </Form.Item>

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
                onClick={() => navigate('/designers')}
                size="large"
              >
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
