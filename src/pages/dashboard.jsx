import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Card, Col, Row, Typography, FloatButton, Drawer, Empty } from 'antd';
import { 
  DashboardOutlined, 
  UnorderedListOutlined, 
  RobotOutlined, 
  LogoutOutlined,
  PlusOutlined 
} from '@ant-design/icons';
import AiAssistant from './aiAssistant/aiAssistant';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [aiVisible, setAiVisible] = useState(false);
  const username = localStorage.getItem("username") || "Guest";

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* --- Sidebar --- */}
      <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)} theme="dark">
        <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', borderRadius: 8 }} />
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline">
          <Menu.Item key="1" icon={<DashboardOutlined />}>Dashboard</Menu.Item>
          <Menu.Item key="2" icon={<UnorderedListOutlined />}>My Tasks</Menu.Item>
          <Menu.Item key="9" icon={<LogoutOutlined />} onClick={handleLogout} danger>Logout</Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        {/* --- Header --- */}
        <Header style={{ padding: '0 24px', background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={4} style={{ margin: 0 }}>Welcome, {username}!</Title>
          <Button 
            type="primary" 
            shape="round" 
            icon={<RobotOutlined />} 
            onClick={() => setAiVisible(true)}
            style={{ background: 'linear-gradient(90deg, #722ed1 0%, #1890ff 100%)', border: 'none' }}
          >
            Ask AI
          </Button>
        </Header>

        {/* --- Content --- */}
        <Content style={{ margin: '24px 16px', padding: 24, background: '#f5f5f5', minHeight: 280, borderRadius: 8 }}>
          <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between' }}>
            <Title level={3}>Project Overview</Title>
            <Button type="primary" icon={<PlusOutlined />}>New Task</Button>
          </div>

          <Row gutter={[16, 16]}>
            {/* Sample Task Card */}
            <Col xs={24} sm={12} md={8}>
              <Card title="Database Setup" bordered={false} hoverable extra={<Text type="secondary">High</Text>}>
                <p>Configure MongoDB connection strings and collections.</p>
                <Text type="secondary">Created: 2026-04-01</Text>
              </Card>
            </Col>
            
            {/* Empty State example if no tasks exist */}
            <Col span={24}>
               {/* <Empty description="No tasks found. Try asking AI for suggestions!" /> */}
            </Col>
          </Row>
        </Content>
      </Layout>

      {/* --- AI Drawer Integration --- */}
      <Drawer
        title="✨ TaskFlow AI Assistant"
        placement="right"
        onClose={() => setAiVisible(false)}
        open={aiVisible}
        width={400}
      >
        <AiAssistant />
      </Drawer>

      {/* Floating Action Button for AI */}
      <FloatButton
        icon={<RobotOutlined />}
        type="primary"
        style={{ right: 24, bottom: 24 }}
        onClick={() => setAiVisible(true)}
      />
    </Layout>
  );
};

export default Dashboard;