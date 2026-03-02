/**
 * ========================================
 * 14. 自定义 Hooks - 逻辑复用
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * 自定义 Hook = 提取可复用的逻辑代码
 *
 * 类比后端：
 * - 类似工具类/工具方法：Utils.xxx()
 * - 类似 Service 层：封装业务逻辑
 * - 类似 AOP：横切关注点抽取
 * - 类似 Mixin/Trait：代码复用机制
 *
 * 核心概念：
 * 1. 本质是函数，使用 use 开头
 * 2. 可以调用其他 Hooks
 * 3. 返回值可以是任意类型
 * 4. 用于逻辑复用和关注点分离
 *
 * 命名约定：
 * - 必须以 "use" 开头
 * - 使用驼峰命名：useUserData、useFetch
 */

import { useState, useEffect, useCallback, useRef, useContext, createContext } from 'react';

// ============================================
// 示例 1: 数据获取 Hook
// ============================================

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const json = await response.json();
        setData(json);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}

// 使用自定义 Hook 的组件
function FetchExample() {
  // 使用 mock API（JSONPlaceholder）
  const { data, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/users/1'
  );

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useFetch</h4>

      <div className="fetch-result">
        {loading && <p>⏳ 加载中...</p>}
        {error && <p className="error">❌ 错误：{error}</p>}
        {data && (
          <div className="user-card">
            <h5>👤 {data.name}</h5>
            <p><strong>邮箱：</strong>{data.email}</p>
            <p><strong>电话：</strong>{data.phone}</p>
            <p><strong>网站：</strong>{data.website}</p>
          </div>
        )}
      </div>

      <p className="tip">
        💡 自定义 Hook 封装了数据获取逻辑，可在多个组件中复用
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 本地存储 Hook
// ============================================

function useLocalStorage(key, initialValue) {
  // 获取初始值
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading localStorage:', error);
      return initialValue;
    }
  });

  // 更新值并同步到 localStorage
  const setValue = useCallback((value) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;

      setStoredValue(valueToStore);

      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error setting localStorage:', error);
    }
  }, [key, storedValue]);

  // 移除值
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing localStorage:', error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}

function LocalStorageExample() {
  const [name, setName, removeName] = useLocalStorage('userName', '');
  const [preferences, setPreferences] = useLocalStorage('userPrefs', {
    theme: 'light',
    language: 'zh'
  });

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useLocalStorage</h4>

      <div className="storage-demo">
        <div className="form-group">
          <label>用户名：</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="输入用户名（会自动保存）"
          />
          <button onClick={removeName}>清除</button>
        </div>

        <div className="preferences">
          <h5>偏好设置：</h5>
          <div className="pref-controls">
            <button onClick={() => setPreferences({ ...preferences, theme: 'light' })}>
              浅色主题
            </button>
            <button onClick={() => setPreferences({ ...preferences, theme: 'dark' })}>
              深色主题
            </button>
            <button onClick={() => setPreferences({ ...preferences, language: 'zh' })}>
              中文
            </button>
            <button onClick={() => setPreferences({ ...preferences, language: 'en' })}>
              English
            </button>
          </div>
          <pre>{JSON.stringify(preferences, null, 2)}</pre>
        </div>
      </div>

      <p className="tip">
        💡 刷新页面后数据仍然保留，保存在 localStorage 中
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 防抖 Hook
// ============================================

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

function DebounceExample() {
  const [input, setInput] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const debouncedInput = useDebounce(input, 500);

  // 模拟搜索 API
  useEffect(() => {
    if (debouncedInput) {
      console.log('🔍 搜索：', debouncedInput);
      // 模拟搜索结果
      const mockResults = [
        `${debouncedInput} - 结果 1`,
        `${debouncedInput} - 结果 2`,
        `${debouncedInput} - 结果 3`,
      ];
      setSearchResults(mockResults);
    } else {
      setSearchResults([]);
    }
  }, [debouncedInput]);

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useDebounce</h4>

      <div className="debounce-demo">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入搜索内容..."
        />
        <p className="debounce-status">
          输入值：<strong>{input || '(空)'}</strong>
          <br />
          防抖值：<strong>{debouncedInput || '(空)'}</strong>
        </p>

        {searchResults.length > 0 && (
          <ul className="search-results">
            {searchResults.map((result, i) => <li key={i}>{result}</li>)}
          </ul>
        )}
      </div>

      <p className="tip">
        💡 停止输入 500ms 后才执行搜索，减少 API 请求次数
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 节流 Hook
// ============================================

function useThrottle(value, delay = 1000) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= delay) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, delay - (Date.now() - lastRan.current));

    return () => clearTimeout(handler);
  }, [value, delay]);

  return throttledValue;
}

function ThrottleExample() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const throttledScroll = useThrottle(scrollPosition, 500);

  const handleScroll = useCallback(() => {
    setScrollPosition(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useThrottle</h4>

      <div className="throttle-demo">
        <p>滚动位置（实时）：{Math.round(scrollPosition)}px</p>
        <p>滚动位置（节流）：{Math.round(throttledScroll)}px</p>
        <p className="tip">滚动页面查看效果</p>
      </div>

      <div style={{ height: '200px', overflow: 'auto', background: '#f5f5f5' }}>
        <div style={{ height: '500px', padding: '20px' }}>
          在这个区域滚动...
          <br />
          （滚动事件会被节流处理）
        </div>
      </div>
    </div>
  );
}

// ============================================
// 示例 5: 窗口尺寸 Hook
// ============================================

function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

function WindowSizeExample() {
  const { width, height } = useWindowSize();

  // 根据窗口大小返回不同内容
  const getBreakpoint = () => {
    if (width < 640) return '移动设备';
    if (width < 1024) return '平板';
    return '桌面';
  };

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useWindowSize</h4>

      <div className="window-size">
        <p><strong>宽度：</strong>{width}px</p>
        <p><strong>高度：</strong>{height}px</p>
        <p><strong>设备类型：</strong>{getBreakpoint()}</p>
      </div>

      <p className="tip">
        💡 调整浏览器窗口大小，数值会实时更新
      </p>
    </div>
  );
}

// ============================================
// 示例 6: 定时器 Hook
// ============================================

function useInterval(callback, delay) {
  const savedCallback = useRef();

  // 记住最新的 callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    const tick = () => {
      savedCallback.current();
    };

    const id = setInterval(tick, delay);
    return () => clearInterval(id);
  }, [delay]);
}

function IntervalExample() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  // 使用自定义 interval hook
  useInterval(
    () => {
      setSeconds(s => s + 1);
    },
    isRunning ? 1000 : null // null 会停止定时器
  );

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useInterval</h4>

      <div className="interval-demo">
        <p className="timer-display">⏱️ {seconds} 秒</p>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? '⏸️ 暂停' : '▶️ 开始'}
        </button>
        <button onClick={() => setSeconds(0)}>
          🔄 重置
        </button>
      </div>

      <p className="tip">
        💡 定时器可以暂停和恢复，自动处理清理
      </p>
    </div>
  );
}

// ============================================
// 示例 7: 表单 Hook
// ============================================

function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (touched[name] && validate) {
      const newErrors = validate({ ...values, [name]: value });
      setErrors(newErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));

    if (validate) {
      const newErrors = validate(values);
      setErrors(newErrors);
    }
  };

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();

    // 触发所有字段的验证
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validate ? validate(values) : {};

    if (Object.keys(validationErrors).length === 0) {
      callback(values);
    } else {
      setErrors(validationErrors);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset
  };
}

function FormExample() {
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset
  } = useForm(
    { username: '', email: '' },
    (values) => {
      const errors = {};
      if (!values.username) errors.username = '用户名不能为空';
      if (!values.email) errors.email = '邮箱不能为空';
      if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = '邮箱格式不正确';
      }
      return errors;
    }
  );

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useForm</h4>

      <form onSubmit={handleSubmit((data) => {
        console.log('提交数据：', data);
        alert('提交成功！' + JSON.stringify(data, null, 2));
      })}>
        <div className="form-group">
          <label>用户名：</label>
          <input
            type="text"
            name="username"
            value={values.username}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.username && errors.username ? 'error' : ''}
          />
          {touched.username && errors.username && (
            <span className="error-message">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label>邮箱：</label>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={touched.email && errors.email ? 'error' : ''}
          />
          {touched.email && errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="button-group">
          <button type="submit">提交</button>
          <button type="button" onClick={reset}>重置</button>
        </div>
      </form>

      <p className="tip">💡 表单逻辑完全封装在 Hook 中，组件变得简洁</p>
    </div>
  );
}

// ============================================
// 示例 8: 权限 Hook
// ============================================

// 创建权限 Context
const AuthContext = createContext();

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback((userData) => {
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const hasPermission = useCallback((permission) => {
    return user?.permissions?.includes(permission) || false;
  }, [user]);

  const hasRole = useCallback((role) => {
    return user?.role === role;
  }, [user]);

  const value = {
    user,
    login,
    logout,
    hasPermission,
    hasRole,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

function AuthExample() {
  const { user, login, logout, hasPermission, hasRole, isAuthenticated } = useAuth();

  const handleLogin = (role) => {
    const users = {
      admin: {
        name: '管理员',
        role: 'admin',
        permissions: ['read', 'write', 'delete']
      },
      user: {
        name: '普通用户',
        role: 'user',
        permissions: ['read']
      }
    };
    login(users[role]);
  };

  return (
    <div className="counter-demo">
      <h4>自定义 Hook - useAuth（权限管理）</h4>

      <div className="auth-demo">
        {!isAuthenticated ? (
          <div className="auth-login">
            <p>请选择角色登录：</p>
            <button onClick={() => handleLogin('admin')}>管理员登录</button>
            <button onClick={() => handleLogin('user')}>普通用户登录</button>
          </div>
        ) : (
          <div className="auth-info">
            <h5>欢迎，{user.name}！</h5>
            <p>角色：{user.role}</p>
            <p>权限：{user.permissions.join(', ')}</p>

            <div className="permission-checks">
              <p>权限检查：</p>
              <p>📖 读取权限：{hasPermission('read') ? '✅' : '❌'}</p>
              <p>✏️ 写入权限：{hasPermission('write') ? '✅' : '❌'}</p>
              <p>🗑️ 删除权限：{hasPermission('delete') ? '✅' : '❌'}</p>
              <p>👑 是管理员：{hasRole('admin') ? '✅' : '❌'}</p>
            </div>

            <button onClick={logout}>退出登录</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function CustomHooks() {
  return (
    <div className="example-container">
      <h2>🪝 自定义 Hooks - 逻辑复用</h2>

      <section className="demo-section">
        <h3>1️⃣ useFetch - 数据获取</h3>
        <FetchExample />
      </section>

      <section className="demo-section">
        <h3>2️⃣ useLocalStorage - 本地存储</h3>
        <LocalStorageExample />
      </section>

      <section className="demo-section">
        <h3>3️⃣ useDebounce - 防抖</h3>
        <DebounceExample />
      </section>

      <section className="demo-section">
        <h3>4️⃣ useWindowSize - 窗口尺寸</h3>
        <WindowSizeExample />
      </section>

      <section className="demo-section">
        <h3>5️⃣ useInterval - 定时器</h3>
        <IntervalExample />
      </section>

      <section className="demo-section">
        <h3>6️⃣ useForm - 表单处理</h3>
        <FormExample />
      </section>

      <section className="demo-section">
        <h3>7️⃣ useAuth - 权限管理</h3>
        <AuthProvider>
          <AuthExample />
        </AuthProvider>
      </section>

      <section className="demo-section">
        <h3>📌 自定义 Hooks 最佳实践</h3>
        <div className="demo-box tips-box">
          <h4>命名规则：</h4>
          <ul>
            <li>✅ 必须以 "use" 开头</li>
            <li>✅ 使用驼峰命名：useFetch、useLocalStorage</li>
            <li>✅ 名字要清晰表达功能：useUserData（好）vs useData（模糊）</li>
          </ul>

          <h4>设计原则：</h4>
          <ul>
            <li>✅ 单一职责：一个 Hook 做一件事</li>
            <li>✅ 可组合：多个 Hook 可以组合使用</li>
            <li>✅ 参数化：通过参数控制行为</li>
            <li>✅ 返回值稳定：保持返回值结构一致</li>
          </ul>

          <h4>常见模式：</h4>
          <pre>{`
// 1. 数据获取
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// 2. 表单处理
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const reset = () => setValues(initialValues);

  return { values, handleChange, reset };
}

// 3. 本地存储
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    return JSON.parse(localStorage.getItem(key)) || initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// 4. 防抖/节流
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
          `}</pre>

          <h4>⚠️ 注意事项：</h4>
          <ul>
            <li>只在函数组件的顶层调用自定义 Hook</li>
            <li>自定义 Hook 内部可以调用其他 Hooks</li>
            <li>不要在循环、条件或嵌套函数中调用</li>
            <li>确保依赖数组准确</li>
          </ul>

          <h4>推荐的自定义 Hooks 库：</h4>
          <ul>
            <li><strong>react-use</strong> - 收集了大量常用的 Hooks</li>
            <li><strong>usehooks-ts</strong> - TypeScript 版本的常用 Hooks</li>
            <li><strong>ahooks</strong> - 国内团队开发，中文文档友好</li>
          </ul>
        </div>
      </section>
    </div>
  );
}