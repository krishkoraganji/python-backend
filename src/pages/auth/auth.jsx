import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Card, Form, Input, Button, Typography, message, Space, Divider, Alert } from 'antd';
import { 
  UserOutlined, 
  LockOutlined, 
  MailOutlined, 
  GithubOutlined,
  GoogleOutlined,
  RocketOutlined,
  LoginOutlined,
  UserAddOutlined
} from '@ant-design/icons';
import './auth.css';

const { Title, Text, Link } = Typography;

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    const endpoint = isLogin ? "/api/users/login" : "/api/users/signup";
    setLoading(true);

    try {
      const res = await axios.post(`http://127.0.0.1:8000${endpoint}`, values);
      console.log("res",res)
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("user_id", res.data.user_id || res.data.id);
      localStorage.setItem("access_token", res.data.access_token);

      message.success({
        content: isLogin ? "Welcome back! 🎉" : "Account created successfully! 🚀",
        icon: <RocketOutlined />,
        duration: 2,
      });

      
        navigate("/dashboard");
      

    } catch (err) {
      message.error({
        content: err.response?.data?.detail || "Authentication failed. Please try again.",
        duration: 3,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    message.info(`${provider} authentication coming soon!`);
  };

  return (
    <div className="auth-container">
      {/* Animated Background */}
      <div className="auth-background">
        <div className="gradient-bg"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="auth-content">
        <Card className="auth-card" bordered={false}>
          {/* Logo/Brand */}
          <div className="auth-brand">
            <div className="brand-icon">
              <RocketOutlined />
            </div>
            <Title level={2} className="brand-name">
              TaskFlow
            </Title>
            <Text type="secondary" className="brand-tagline">
              Streamline your workflow
            </Text>
          </div>

          {/* Header */}
          <div className="auth-header">
            <Title level={3} className="auth-title">
              {isLogin ? "Welcome Back" : "Get Started"}
            </Title>
            <Text type="secondary" className="auth-subtitle">
              {isLogin 
                ? "Sign in to continue to your workspace" 
                : "Create your account and start managing tasks"}
            </Text>
          </div>

          {/* Form */}
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            className="auth-form"
            size="large"
          >
            <Form.Item
              name="username"
              label="Username"
              rules={[
                { required: true, message: 'Please enter your username' },
                { min: 3, message: 'Username must be at least 3 characters' },
                { max: 20, message: 'Username cannot exceed 20 characters' },
                { pattern: /^[a-zA-Z0-9_]+$/, message: 'Username can only contain letters, numbers, and underscores' }
              ]}
            >
              <Input 
                prefix={<UserOutlined className="input-icon" />}
                placeholder="johndoe_123"
                autoComplete="username"
              />
            </Form.Item>

            {!isLogin && (
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' }
                ]}
              >
                <Input 
                  prefix={<MailOutlined className="input-icon" />}
                  placeholder="john@example.com"
                  autoComplete="email"
                />
              </Form.Item>
            )}

            <Form.Item
              name="password"
              label="Password"
              rules={[
                { required: true, message: 'Please enter your password' },
                ...(!isLogin ? [
                  { min: 8, message: 'Password must be at least 8 characters' },
                  { pattern: /^(?=.*[A-Za-z])(?=.*\d)/, message: 'Password must contain at least one letter and one number' }
                ] : [])
              ]}
            >
              <Input.Password 
                prefix={<LockOutlined className="input-icon" />}
                placeholder="Enter your password"
                autoComplete={isLogin ? "current-password" : "new-password"}
              />
            </Form.Item>

            {isLogin && (
              <div className="forgot-password">
                <Link href="#" onClick={() => message.info('Password reset coming soon!')}>
                  Forgot password?
                </Link>
              </div>
            )}

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={loading}
                icon={isLogin ? <LoginOutlined /> : <UserAddOutlined />}
                className="submit-button"
                size="large"
              >
                {isLogin ? "Sign In" : "Create Account"}
              </Button>
            </Form.Item>
          </Form>

          {/* Divider */}
          <Divider className="auth-divider">or continue with</Divider>

          {/* Social Login */}
          <Space className="social-buttons" size="middle">
            <Button 
              icon={<GoogleOutlined />} 
              onClick={() => handleSocialLogin('Google')}
              className="social-button"
              size="large"
            >
              Google
            </Button>
            <Button 
              icon={<GithubOutlined />} 
              onClick={() => handleSocialLogin('GitHub')}
              className="social-button"
              size="large"
            >
              GitHub
            </Button>
          </Space>

          {/* Toggle Auth Mode */}
          <div className="auth-toggle">
            <Text type="secondary">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </Text>
            <Link 
              onClick={() => {
                setIsLogin(!isLogin);
                form.resetFields();
              }}
              className="toggle-link"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </Link>
          </div>

          {/* Demo Credentials Alert (Optional) */}
          {isLogin && (
            <Alert
              message="Demo Credentials"
              description="Username: demo | Password: demo123"
              type="info"
              showIcon
              className="demo-alert"
              closable
            />
          )}
        </Card>
      </div>
    </div>
  );
};

export default Auth;