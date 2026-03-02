/**
 * ========================================
 * 10. useContext - 跨组件状态共享
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * Context = 跨组件传递数据，避免 props 逐层传递
 *
 * 类比后端：
 * - 类似 Spring 的 @RequestScope / @SessionScope
 * - 类比 ThreadLocal：线程本地存储
 * - 类似全局变量：在整个组件树可访问
 * - 类似依赖注入（DI）容器
 *
 * 核心概念：
 * 1. createContext() - 创建上下文
 * 2. Context.Provider - 提供数据的组件
 * 3. useContext(Context) - 消费数据的 Hook
 *
 * 使用场景：
 * - 主题切换（亮色/暗色）
 * - 用户信息（登录状态）
 * - 语言设置（国际化）
 * - 应用配置
 */

import { useState, useContext, createContext } from 'react';

// ============================================
// 示例 1: 基础 Context
// ============================================

// 1. 创建 Context（通常在单独文件中）
const UserContext = createContext(null);

function BasicContext() {
  // 2. 提供数据
  const [user, setUser] = useState({
    name: '张三',
    role: '管理员',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
  });

  return (
    <div className="counter-demo">
      <h4>基础 Context - 用户信息共享</h4>

      {/* 用 Provider 包裹需要访问数据的组件 */}
      <UserContext.Provider value={{ user, setUser }}>
        <Header />
        <MainContent />
        <Footer />
      </UserContext.Provider>

      <p className="tip">
        💡 Context 让所有子组件都能访问 user 数据，无需逐层传递 props
      </p>
    </div>
  );
}

// 子组件：使用 useContext 获取数据
function Header() {
  const { user } = useContext(UserContext);

  return (
    <div className="context-header">
      <img src={user.avatar} alt="avatar" className="avatar-small" />
      <span>{user.name} ({user.role})</span>
    </div>
  );
}

function MainContent() {
  const { user } = useContext(UserContext);

  return (
    <div className="context-content">
      <h5>欢迎，{user.name}！</h5>
      <p>您是 {user.role}，拥有所有权限。</p>
    </div>
  );
}

function Footer() {
  const { user, setUser } = useContext(UserContext);

  const changeUser = () => {
    setUser({
      name: '李四',
      role: '普通用户',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka'
    });
  };

  return (
    <div className="context-footer">
      <button onClick={changeUser}>切换用户</button>
    </div>
  );
}

// ============================================
// 示例 2: 主题切换（经典场景）
// ============================================

// 创建主题 Context
const ThemeContext = createContext();

const themes = {
  light: {
    name: '亮色',
    colors: {
      background: '#ffffff',
      text: '#333333',
      primary: '#007bff',
      secondary: '#6c757d'
    }
  },
  dark: {
    name: '暗色',
    colors: {
      background: '#1a1a1a',
      text: '#f0f0f0',
      primary: '#0d6efd',
      secondary: '#495057'
    }
  }
};

function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState('light');

  const toggleTheme = () => {
    setCurrentTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const theme = themes[currentTheme];

  return (
    <div className="counter-demo">
      <h4>主题切换（经典场景）</h4>

      <ThemeContext.Provider value={{ theme, currentTheme, toggleTheme }}>
        <ThemedApp />
      </ThemeContext.Provider>

      <p className="tip">💡 Context 非常适合全局配置，如主题、语言</p>
    </div>
  );
}

function ThemedApp() {
  const { theme, toggleTheme, currentTheme } = useContext(ThemeContext);

  return (
    <div
      className="themed-app"
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        padding: '20px',
        borderRadius: '8px',
        border: `2px solid ${theme.colors.primary}`
      }}
    >
      <div className="theme-header">
        <h5>当前主题：{theme.name}</h5>
        <button
          onClick={toggleTheme}
          style={{
            backgroundColor: theme.colors.primary,
            color: '#fff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          切换到{currentTheme === 'light' ? '暗色' : '亮色'}主题
        </button>
      </div>

      <ThemedCard />
      <ThemedButton />
    </div>
  );
}

function ThemedCard() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="themed-card"
      style={{
        backgroundColor: theme.colors.secondary,
        padding: '15px',
        borderRadius: '4px',
        margin: '10px 0'
      }}
    >
      <p>这是一张卡片，样式会随主题变化</p>
    </div>
  );
}

function ThemedButton() {
  const { theme } = useContext(ThemeContext);

  return (
    <button
      style={{
        backgroundColor: theme.colors.primary,
        color: '#fff',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '10px'
      }}
    >
      主题化按钮
    </button>
  );
}

// ============================================
// 示例 3: 多个 Context 组合
// ============================================

// 创建多个 Context
const AuthContext = createContext();
const LanguageContext = createContext();

function MultipleContexts() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [language, setLanguage] = useState('zh');

  return (
    <div className="counter-demo">
      <h4>多个 Context 组合</h4>

      <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
        <LanguageContext.Provider value={{ language, setLanguage }}>
          <MultiContextApp />
        </LanguageContext.Provider>
      </AuthContext.Provider>

      <p className="tip">
        💡 可以创建多个 Context 来管理不同类型的数据
      </p>
    </div>
  );
}

function MultiContextApp() {
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);
  const { language, setLanguage } = useContext(LanguageContext);

  const messages = {
    zh: {
      welcome: '欢迎使用',
      login: '登录',
      logout: '退出',
      content: '这是一些内容'
    },
    en: {
      welcome: 'Welcome',
      login: 'Login',
      logout: 'Logout',
      content: 'This is some content'
    }
  };

  const t = messages[language];

  return (
    <div className="multi-context-app">
      <div className="context-controls">
        <button onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}>
          {language === 'zh' ? '🇺🇸 English' : '🇨🇳 中文'}
        </button>
        <button onClick={() => setIsAuthenticated(!isAuthenticated)}>
          {isAuthenticated ? t.logout : t.login}
        </button>
      </div>

      <div className="context-display">
        <h5>{t.welcome}</h5>
        {isAuthenticated ? (
          <p className="auth-success">✅ {t.content}</p>
        ) : (
          <p className="auth-warning">⚠️ 请先登录查看内容</p>
        )}
        <p>当前语言: {language === 'zh' ? '中文' : 'English'}</p>
      </div>
    </div>
  );
}

// ============================================
// 示例 4: Context 性能优化
// ============================================

const CountContext = createContext();

function OptimizedContext() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('张三');

  // ❌ 问题：任何一个值变化都会导致所有消费者重新渲染
  // const value = { count, setCount, name, setName };

  // ✅ 优化：分离不同的 Context，或者使用 useMemo
  return (
    <div className="counter-demo">
      <h4>Context 性能优化</h4>

      {/* 方式1：分离 Context */}
      <CountContext.Provider value={{ count, setCount }}>
        <CountContext.Provider value={{ name, setName }}>
          <OptimizedApp />
        </CountContext.Provider>
      </CountContext.Provider>

      <p className="tip">
        💡 当 Context 有多个独立值时，考虑分离成多个 Context
      </p>
    </div>
  );
}

function OptimizedApp() {
  return (
    <>
      <CountDisplay />
      <NameDisplay />
    </>
  );
}

function CountDisplay() {
  const { count, setCount } = useContext(CountContext);

  console.log('CountDisplay 渲染');

  return (
    <div className="context-section">
      <p>计数: {count}</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
    </div>
  );
}

function NameDisplay() {
  const { name } = useContext(CountContext);

  console.log('NameDisplay 渲染');

  return (
    <div className="context-section">
      <p>姓名: {name}</p>
    </div>
  );
}

// ============================================
// 示例 5: 带默认值的 Context
// ============================================

const ConfigContext = createContext({
  apiBaseUrl: 'https://api.default.com',
  timeout: 5000,
  debug: false
});

function DefaultContext() {
  // 不使用 Provider，使用默认值
  const config = useContext(ConfigContext);

  return (
    <div className="counter-demo">
      <h4>带默认值的 Context</h4>

      <div className="config-display">
        <p><strong>API 地址：</strong>{config.apiBaseUrl}</p>
        <p><strong>超时时间：</strong>{config.timeout}ms</p>
        <p><strong>调试模式：</strong>{config.debug ? '开启' : '关闭'}</p>
      </div>

      <p className="tip">
        💡 Context 可以设置默认值，没有 Provider 时使用默认值
      </p>
    </div>
  );
}

// ============================================
// 示例 6: 创建自定义 Context Hook
// ============================================

const AppContext = createContext(null);

// 自定义 Hook：封装 Context 访问
function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

// Provider 组件
function AppProvider({ children }) {
  const [state, setState] = useState({
    user: null,
    isLoading: false,
    notifications: []
  });

  const value = {
    state,
    setState,
    // 可以添加一些操作方法
    addUser: (user) => setState(prev => ({ ...prev, user })),
    clearUser: () => setState(prev => ({ ...prev, user: null }))
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

function CustomHookContext() {
  return (
    <div className="counter-demo">
      <h4>自定义 Context Hook</h4>

      <AppProvider>
        <CustomHookApp />
      </AppProvider>

      <p className="tip">
        💡 创建自定义 Hook 封装 Context，提供更好的类型检查和错误提示
      </p>
    </div>
  );
}

function CustomHookApp() {
  // 使用自定义 Hook 获取 Context
  const { state, addUser, clearUser } = useAppContext();

  const handleLogin = () => {
    addUser({ name: '张三', id: 1 });
  };

  const handleLogout = () => {
    clearUser();
  };

  return (
    <div className="custom-hook-app">
      {state.user ? (
        <div>
          <p>欢迎，{state.user.name}！</p>
          <button onClick={handleLogout}>退出登录</button>
        </div>
      ) : (
        <div>
          <p>请先登录</p>
          <button onClick={handleLogin}>登录</button>
        </div>
      )}
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function UseContextDemo() {
  return (
    <div className="example-container">
      <h2>🌐 useContext - 跨组件状态共享</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础 Context - 用户信息</h3>
        <BasicContext />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 主题切换（经典场景）</h3>
        <ThemeSwitcher />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 多个 Context 组合</h3>
        <MultipleContexts />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 带默认值的 Context</h3>
        <DefaultContext />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 自定义 Context Hook</h3>
        <CustomHookContext />
      </section>

      <section className="demo-section">
        <h3>📌 Context 最佳实践</h3>
        <div className="demo-box tips-box">
          <h4>什么时候使用 Context：</h4>
          <ul>
            <li>✅ 全局配置（主题、语言、API 地址）</li>
            <li>✅ 用户状态（登录信息、权限）</li>
            <li>✅ 需要深层嵌套组件访问的数据</li>
            <li>✅ 多个组件需要共享的状态</li>
          </ul>

          <h4>什么时候不使用 Context：</h4>
          <ul>
            <li>❌ 只有两个组件需要通信 → 用 props</li>
            <li>❌ 频繁更新的状态 → 考虑状态管理库（Redux、Zustand）</li>
            <li>❌ 纯粹的 UI 状态 → 用 useState</li>
          </ul>

          <h4>性能优化技巧：</h4>
          <ul>
            <li>✅ 按功能拆分多个 Context，避免无关更新</li>
            <li>✅ 使用 useMemo 缓存 Context value</li>
            <li>✅ 将状态更新函数和状态分开传递</li>
            <li>✅ 考虑使用状态管理库处理复杂场景</li>
          </ul>

          <h4>使用模式：</h4>
          <pre>{`
// 1. 创建 Context
const MyContext = createContext(defaultValue);

// 2. 创建 Provider 组件
function MyProvider({ children }) {
  const [value, setValue] = useState(initialValue);
  return (
    <MyContext.Provider value={{ value, setValue }}>
      {children}
    </MyContext.Provider>
  );
}

// 3. 创建自定义 Hook
function useMyContext() {
  const context = useContext(MyContext);
  if (!context) throw new Error('...');
  return context;
}

// 4. 在组件中使用
function MyComponent() {
  const { value, setValue } = useMyContext();
  // ...
}
          `}</pre>
        </div>
      </section>
    </div>
  );
}