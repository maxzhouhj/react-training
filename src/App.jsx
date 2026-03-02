/**
 * React 学习示例 - 主应用
 *
 * 这是一个 React 学习导航应用，包含所有核心概念的示例
 * 适合后端程序员快速理解 React 的各种用法
 */

import { useState, Suspense, lazy } from 'react';
import './examples.css';

// 懒加载所有示例组件
const examples = [
  { id: 'jsx', name: '01-JSX基础', component: lazy(() => import('./examples/01-JSX基础.jsx')) },
  { id: 'props', name: '02-组件与Props', component: lazy(() => import('./examples/02-组件与Props.jsx')) },
  { id: 'state', name: '03-useState', component: lazy(() => import('./examples/03-useState状态管理.jsx')) },
  { id: 'effect', name: '04-useEffect', component: lazy(() => import('./examples/04-useEffect副作用.jsx')) },
  { id: 'events', name: '05-事件处理', component: lazy(() => import('./examples/05-事件处理.jsx')) },
  { id: 'conditional', name: '06-条件渲染', component: lazy(() => import('./examples/06-条件渲染.jsx')) },
  { id: 'list', name: '07-列表渲染', component: lazy(() => import('./examples/07-列表渲染.jsx')) },
  { id: 'form', name: '08-表单处理', component: lazy(() => import('./examples/08-表单处理.jsx')) },
  { id: 'ref', name: '09-useRef', component: lazy(() => import('./examples/09-useRef引用.jsx')) },
  { id: 'context', name: '10-useContext', component: lazy(() => import('./examples/10-useContext上下文.jsx')) },
  { id: 'reducer', name: '11-useReducer', component: lazy(() => import('./examples/11-useReducer复杂状态.jsx')) },
  { id: 'memo', name: '12-useMemo', component: lazy(() => import('./examples/12-useMemo性能优化.jsx')) },
  { id: 'callback', name: '13-useCallback', component: lazy(() => import('./examples/13-useCallback回调优化.jsx')) },
  { id: 'hooks', name: '14-自定义Hooks', component: lazy(() => import('./examples/14-自定义Hooks.jsx')) },
  { id: 'react-memo', name: '15-React.memo', component: lazy(() => import('./examples/15-React.memo组件记忆.jsx')) },
  { id: 'error-boundary', name: '16-错误边界', component: lazy(() => import('./examples/16-错误边界.jsx')) },
];

// 欢迎页面组件
function WelcomePage() {
  return (
    <div className="welcome-container">
      <h1>👋 欢迎来到 React 学习示例</h1>
      <p className="subtitle">专为后端程序员设计的 React 学习指南</p>

      <div className="intro-section">
        <h2>📚 学习路径</h2>
        <div className="path-grid">
          <div className="path-item">
            <span className="path-number">1</span>
            <h3>基础语法</h3>
            <p>JSX、组件、Props</p>
          </div>
          <div className="path-item">
            <span className="path-number">2</span>
            <h3>状态管理</h3>
            <p>useState、useReducer、Context</p>
          </div>
          <div className="path-item">
            <span className="path-number">3</span>
            <h3>副作用处理</h3>
            <p>useEffect、useRef</p>
          </div>
          <div className="path-item">
            <span className="path-number">4</span>
            <h3>性能优化</h3>
            <p>useMemo、useCallback、React.memo</p>
          </div>
          <div className="path-item">
            <span className="path-number">5</span>
            <h3>高级特性</h3>
            <p>自定义 Hooks、错误边界</p>
          </div>
        </div>
      </div>

      <div className="tips-section">
        <h2>💡 学习建议</h2>
        <ul>
          <li>✅ 按顺序学习，每个概念都建立在前一个之上</li>
          <li>✅ 阅读代码注释，每个示例都有详细的中文说明</li>
          <li>✅ 修改代码运行，观察效果加深理解</li>
          <li>✅ 打开浏览器控制台，观察日志输出</li>
          <li>✅ 对比后端概念，帮助理解（已标注）</li>
        </ul>
      </div>

      <div className="features-section">
        <h2>🎯 本项目特点</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <span className="feature-icon">📝</span>
            <h3>详细注释</h3>
            <p>每个示例都有清晰的中文注释</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔧</span>
            <h3>完整示例</h3>
            <p>涵盖所有核心概念和典型用例</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💻</span>
            <h3>可运行代码</h3>
            <p>所有示例都可以直接运行和修改</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎨</span>
            <h3>友好界面</h3>
            <p>暗色主题，舒适的视觉体验</p>
          </div>
        </div>
      </div>

      <div className="start-section">
        <h2>🚀 开始学习</h2>
        <p>从左侧菜单选择一个主题开始你的 React 学习之旅！</p>
      </div>
    </div>
  );
}

// 主应用组件
function App() {
  const [selectedId, setSelectedId] = useState(null);

  const selectedExample = examples.find(ex => ex.id === selectedId);

  return (
    <div className="app-layout">
      {/* 侧边栏导航 */}
      <nav className="sidebar">
        <div className="sidebar-header">
          <h1>⚛️ React 学习</h1>
          <p className="sidebar-subtitle">后端程序员友好版</p>
        </div>

        <button
          className={`nav-item ${selectedId === null ? 'active' : ''}`}
          onClick={() => setSelectedId(null)}
        >
          🏠 首页
        </button>

        <div className="nav-section">
          <h3>📖 基础篇</h3>
          {examples.slice(0, 5).map(ex => (
            <button
              key={ex.id}
              className={`nav-item ${selectedId === ex.id ? 'active' : ''}`}
              onClick={() => setSelectedId(ex.id)}
            >
              {ex.name}
            </button>
          ))}
        </div>

        <div className="nav-section">
          <h3>🚀 进阶篇</h3>
          {examples.slice(5, 10).map(ex => (
            <button
              key={ex.id}
              className={`nav-item ${selectedId === ex.id ? 'active' : ''}`}
              onClick={() => setSelectedId(ex.id)}
            >
              {ex.name}
            </button>
          ))}
        </div>

        <div className="nav-section">
          <h3>⚡ 高级篇</h3>
          {examples.slice(10).map(ex => (
            <button
              key={ex.id}
              className={`nav-item ${selectedId === ex.id ? 'active' : ''}`}
              onClick={() => setSelectedId(ex.id)}
            >
              {ex.name}
            </button>
          ))}
        </div>
      </nav>

      {/* 主内容区域 */}
      <main className="main-content">
        <Suspense fallback={
          <div className="loading-container">
            <div className="spinner"></div>
            <p>加载中...</p>
          </div>
        }>
          {selectedExample ? (
            <>
              <div className="content-header">
                <button
                  className="back-button"
                  onClick={() => setSelectedId(null)}
                >
                  ← 返回首页
                </button>
                <h1>{selectedExample.name}</h1>
              </div>
              <selectedExample.component />
            </>
          ) : (
            <WelcomePage />
          )}
        </Suspense>
      </main>
    </div>
  );
}

export default App;