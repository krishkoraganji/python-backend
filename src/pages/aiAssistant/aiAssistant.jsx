import React, { useState } from 'react';
import { Input, Button, Typography, Spin, message, Alert, Select, Space, Card } from 'antd';
import { SendOutlined, CopyOutlined, ClearOutlined, BulbOutlined, HistoryOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';

const { TextArea } = Input;
const { Text, Title, Paragraph } = Typography;

const AiAssistant = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [conversation, setConversation] = useState([]);

  const handleAiRequest = async () => {
    if (!prompt.trim()) {
      message.warning('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const token = localStorage.getItem('access_token');
      
      const response = await fetch(`http://localhost:8000/api/ai/generate?prompt=${encodeURIComponent(prompt)}`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `API Error: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.ai_response || data.response || data.result || data.content || data.text;
      
      if (!aiResponse) {
        throw new Error('Invalid response format from server');
      }

      setResult(aiResponse);
      
      setConversation(prev => [
        ...prev,
        { 
          id: Date.now(),
          role: 'user', 
          content: prompt, 
          timestamp: new Date() 
        },
        { 
          id: Date.now() + 1,
          role: 'assistant', 
          content: aiResponse, 
          timestamp: new Date() 
        }
      ]);
      
      message.success('Response generated successfully');
      
    } catch (error) {
      console.error('AI Request Error:', error);
      setError(error.message || 'Failed to connect to AI server');
      message.error(error.message || 'Failed to connect to AI server');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyResult = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      message.success('Copied to clipboard');
    }
  };

  const handleClear = () => {
    setPrompt('');
    setResult('');
    setError('');
  };

  const handleClearConversation = () => {
    setConversation([]);
    message.info('Conversation cleared');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAiRequest();
    }
  };

  // Suggested prompts
  const suggestedPrompts = [
    "Suggest a 5-day plan for learning React-Redux",
    "Explain async/await in JavaScript with examples",
    "What are best practices for React Native performance?",
    "Generate a SQL query to get employee attendance summary",
    "How to optimize API calls in React?",
  ];

  // Markdown components
  const MarkdownComponents = {
    h1: ({ node, ...props }) => <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: '20px 0 10px 0', borderBottom: '2px solid #e8e8e8', paddingBottom: '8px' }} {...props} />,
    h2: ({ node, ...props }) => <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: '18px 0 8px 0', borderBottom: '1px solid #e8e8e8', paddingBottom: '6px' }} {...props} />,
    h3: ({ node, ...props }) => <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: '16px 0 6px 0' }} {...props} />,
    ul: ({ node, ...props }) => <ul style={{ margin: '10px 0', paddingLeft: '30px', listStyleType: 'disc' }} {...props} />,
    ol: ({ node, ...props }) => <ol style={{ margin: '10px 0', paddingLeft: '30px', listStyleType: 'decimal' }} {...props} />,
    li: ({ node, ...props }) => <li style={{ margin: '5px 0', lineHeight: '1.6' }} {...props} />,
    p: ({ node, ...props }) => <p style={{ margin: '10px 0', lineHeight: '1.6' }} {...props} />,
    strong: ({ node, ...props }) => <strong style={{ fontWeight: 'bold', color: '#1890ff' }} {...props} />,
    code: ({ node, inline, className, children, ...props }) => (
      <code style={{ 
        backgroundColor: '#f4f4f4', 
        padding: inline ? '2px 4px' : '10px', 
        borderRadius: '4px',
        fontFamily: 'monospace',
        display: inline ? 'inline' : 'block',
        whiteSpace: 'pre-wrap'
      }} {...props}>
        {children}
      </code>
    ),
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh', 
      padding: '24px',
      // overflow:"auto",
      background: '#f0f2f5'
    }}>
      <Card style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 20, borderBottom: '1px solid #f0f0f0', paddingBottom: 16 }}>
          <Space align="center">
            <BulbOutlined style={{ fontSize: 28, color: '#1890ff' }} />
            <Title level={3} style={{ margin: 0 }}>AI Assistant</Title>
          </Space>
          <Text type="secondary">Powered by Google Gemini AI</Text>
        </div>

        {/* Conversation History */}
        {conversation.length > 0 && (
          <div style={{ 
            marginBottom: 16, 
            maxHeight: 300, 
            overflowY: 'auto',
            background: '#fafafa',
            borderRadius: 8,
            padding: 12,
            border: '1px solid #e8e8e8'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <Space>
                <HistoryOutlined />
                <Text strong>Conversation History</Text>
              </Space>
              <Button size="small" onClick={handleClearConversation} icon={<ClearOutlined />}>
                Clear
              </Button>
            </div>
            {conversation.map((msg) => (
              <div key={msg.id} style={{ 
                marginBottom: 12,
                padding: 10,
                background: msg.role === 'user' ? '#e6f7ff' : '#f6ffed',
                borderRadius: 8,
                border: `1px solid ${msg.role === 'user' ? '#91d5ff' : '#b7eb8f'}`
              }}>
                <Text strong style={{ color: msg.role === 'user' ? '#1890ff' : '#52c41a' }}>
                  {msg.role === 'user' ? 'You' : 'Assistant'}:
                </Text>
                <div style={{ margin: '8px 0 0 0' }}>
                  {msg.role === 'assistant' ? (
                    <ReactMarkdown components={MarkdownComponents}>
                      {msg.content.length > 300 ? msg.content.substring(0, 300) + '...' : msg.content}
                    </ReactMarkdown>
                  ) : (
                    <Paragraph style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
                      {msg.content.length > 150 ? msg.content.substring(0, 150) + '...' : msg.content}
                    </Paragraph>
                  )}
                </div>
                <Text type="secondary" style={{ fontSize: 10 }}>
                  {msg.timestamp.toLocaleTimeString()}
                </Text>
              </div>
            ))}
          </div>
        )}

        {/* Main Content Area */}
        <div style={{ flex: 1, overflowY: 'auto', marginBottom: 20, minHeight: 200 }}>
          {loading ? (
            <div style={{ textAlign: 'center', marginTop: 50 }}>
              <Spin size="large" tip="AI is thinking..." />
            </div>
          ) : error ? (
            <Alert
              message="Error"
              description={error}
              type="error"
              showIcon
              closable
              onClose={() => setError('')}
              style={{ marginTop: 20 }}
            />
          ) : result ? (
            <div style={{ 
              background: '#fafafa', 
              padding: 20, 
              borderRadius: 10, 
              border: '1px solid #d9d9d9',
              position: 'relative',
              marginTop: 20
            }}>
              <div style={{ position: 'absolute', top: 10, right: 10 }}>
                <Button 
                  size="small" 
                  icon={<CopyOutlined />} 
                  onClick={handleCopyResult}
                >
                  Copy
                </Button>
              </div>
              <Title level={5}>AI Response:</Title>
              <div style={{ 
                fontFamily: 'inherit',
                lineHeight: 1.6,
                marginTop: 10,
                maxHeight: 400,
                overflowY: 'auto'
              }}>
                <ReactMarkdown components={MarkdownComponents}>
                  {result}
                </ReactMarkdown>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', marginTop: 50 }}>
              <BulbOutlined style={{ fontSize: 64, color: '#bfbfbf' }} />
              <div style={{ marginTop: 16 }}>
                <Text type="secondary" style={{ fontSize: 16 }}>
                  How can I help you optimize your tasks today?
                </Text>
              </div>
              
              {/* Suggested Prompts Section - FIXED */}
              <div style={{ marginTop: 32 }}>
                <Text type="secondary" style={{ fontSize: 14, display: 'block', marginBottom: 16 }}>
                  Try these suggestions:
                </Text>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  gap: '12px',
                  maxWidth: '500px',
                  margin: '0 auto'
                }}>
                  {suggestedPrompts.map((suggestion, idx) => (
                    <Button
                      key={idx}
                      type="default"
                      onClick={() => setPrompt(suggestion)}
                      style={{
                        textAlign: 'left',
                        height: 'auto',
                        padding: '12px 16px',
                        whiteSpace: 'normal',
                        wordWrap: 'break-word',
                        backgroundColor: '#fff',
                        border: '1px solid #d9d9d9',
                        borderRadius: '8px',
                        transition: 'all 0.3s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#e6f7ff';
                        e.currentTarget.style.borderColor = '#1890ff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#fff';
                        e.currentTarget.style.borderColor = '#d9d9d9';
                      }}
                    >
                      <BulbOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div style={{ 
          borderTop: '1px solid #f0f0f0', 
          paddingTop: 20,
          background: '#fff',
        }}>
          <TextArea 
            rows={4} 
            placeholder="E.g., Suggest a 5-day plan for learning React-Redux..." 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
            style={{ resize: 'vertical' }}
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            <Button 
              type="primary" 
              block 
              icon={<SendOutlined />} 
              onClick={handleAiRequest}
              loading={loading}
              disabled={!prompt.trim()}
              size="large"
            >
              Generate with AI
            </Button>
            {result && (
              <Button 
                onClick={handleClear}
                icon={<ClearOutlined />}
                size="large"
              >
                Clear
              </Button>
            )}
          </div>
          <div style={{ marginTop: 8, textAlign: 'center' }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Press Enter to send, Shift+Enter for new line
            </Text>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AiAssistant;