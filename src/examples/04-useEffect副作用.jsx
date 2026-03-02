/**
 * ========================================
 * 04. useEffect - 副作用处理 Hook
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * useEffect = 处理"副作用"的地方
 *
 * 什么是"副作用"（Side Effect）？
 * - 数据获取（API 调用）
 * - 订阅（WebSocket、事件监听）
 * - 手动修改 DOM
 * - 定时器（setTimeout、setInterval）
 * - localStorage/sessionStorage 操作
 *
 * 类比后端：
 * - 类似 AOP（面向切面编程）中的 @After、@Before
 * - 类似数据库触发器
 * - 类像中间件的拦截器
 *
 * 生命周期对比：
 * useEffect 可以替代类组件的所有生命周期方法：
 * - componentDidMount → useEffect(() => {}, [])
 * - componentDidUpdate → useEffect(() => {}, [deps])
 * - componentWillUnmount → useEffect(() => { return cleanup }, [])
 */

import { useState, useEffect, useRef } from 'react';

// ============================================
// 示例 1: 每次渲染后执行
// ============================================

function EveryRenderEffect() {
  const [count, setCount] = useState(0);

  // 💡 没有依赖数组时，每次渲染后都会执行
  useEffect(() => {
    console.log('🔄 组件渲染了，或状态更新了');
    // 类比：@After 每次方法执行后都触发
  });

  return (
    <div className="counter-demo">
      <h4>每次渲染后执行</h4>
      <p>计数：<strong className="count-display">{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>增加</button>
      <p className="tip">💡 打开控制台查看，每次点击都会触发 useEffect</p>
    </div>
  );
}

// ============================================
// 示例 2: 只在挂载时执行一次（componentDidMount）
// ============================================

function MountOnceEffect() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 💡 空依赖数组 [] 表示只在组件挂载时执行一次
  useEffect(() => {
    console.log('🚀 组件挂载，执行一次（类似 componentDidMount）');

    // 模拟 API 调用
    setTimeout(() => {
      setData({ id: 1, name: '张三', role: '开发者' });
      setLoading(false);
    }, 1000);

    // 注意：这里没有返回清理函数，因为只需要执行一次
  }, []); // 空数组 = 永远不重新执行

  return (
    <div className="counter-demo">
      <h4>挂载时执行一次（模拟 API 调用）</h4>
      {loading ? (
        <p>⏳ 加载中...</p>
      ) : (
        <div className="user-display">
          <p><strong>ID：</strong>{data.id}</p>
          <p><strong>姓名：</strong>{data.name}</p>
          <p><strong>角色：</strong>{data.role}</p>
        </div>
      )}
      <p className="tip">💡 空依赖数组 [] = 只执行一次，适合初始化操作</p>
    </div>
  );
}

// ============================================
// 示例 3: 依赖变化时执行（componentDidUpdate）
// ============================================

function DependentEffect() {
  const [userId, setUserId] = useState(1);
  const [userInfo, setUserInfo] = useState(null);

  // 💡 当 userId 变化时，重新获取用户信息
  useEffect(() => {
    console.log(`📡 用户 ID 变化：${userId}，重新获取数据`);

    // 模拟根据 userId 获取用户信息
    const users = {
      1: { name: '张三', email: 'zhang@example.com' },
      2: { name: '李四', email: 'li@example.com' },
      3: { name: '王五', email: 'wang@example.com' },
    };

    setUserInfo(users[userId]);
  }, [userId]); // 依赖数组：只有 userId 变化时才重新执行

  return (
    <div className="counter-demo">
      <h4>依赖变化时执行</h4>
      <div className="button-group">
        {[1, 2, 3].map(id => (
          <button
            key={id}
            onClick={() => setUserId(id)}
            className={userId === id ? 'active' : ''}
          >
            用户 {id}
          </button>
        ))}
      </div>
      {userInfo && (
        <div className="user-display">
          <p><strong>姓名：</strong>{userInfo.name}</p>
          <p><strong>邮箱：</strong>{userInfo.email}</p>
        </div>
      )}
      <p className="tip">💡 [userId] 表示只有 userId 变化时才执行</p>
    </div>
  );
}

// ============================================
// 示例 4: 清理副作用（componentWillUnmount）
// ============================================

function CleanupEffect() {
  const [isVisible, setIsVisible] = useState(true);
  const [seconds, setSeconds] = useState(0);

  // 子组件：演示清理
  function Timer() {
    useEffect(() => {
      console.log('⏰ 计时器启动');

      const timerId = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);

      // 💡 返回清理函数，组件卸载时执行
      // 类比：try { ... } finally { cleanup }
      // 类比：@PreDestroy 注解的方法
      return () => {
        console.log('🧹 清理：停止计时器');
        clearInterval(timerId);
      };
    }, []);

    return <p>⏱️ 运行时间：{seconds} 秒</p>;
  }

  return (
    <div className="counter-demo">
      <h4>清理副作用（定时器）</h4>
      {isVisible && <Timer />}
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? '卸载组件（会清理定时器）' : '重新挂载'}
      </button>
      <p className="tip">
        💡 返回清理函数，组件卸载时自动调用，避免内存泄漏
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 多个 useEffect 的组织
// ============================================

function MultipleEffects() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Effect 1：同步标题
  useEffect(() => {
    document.title = `计数：${count}`;
  }, [count]);

  // Effect 2：同步主题
  useEffect(() => {
    if (theme === 'dark') {
      document.body.style.backgroundColor = '#333';
      document.body.style.color = '#fff';
    } else {
      document.body.style.backgroundColor = '#fff';
      document.body.style.color = '#333';
    }
  }, [theme]);

  // Effect 3：监听窗口大小（带清理）
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="counter-demo">
      <h4>多个 useEffect（关注点分离）</h4>
      <div>
        <button onClick={() => setCount(count + 1)}>计数：{count}</button>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          切换主题：{theme}
        </button>
      </div>
      <p>窗口宽度：{windowWidth}px</p>
      <p>查看页面标题和背景变化</p>
      <p className="tip">💡 不同副作用分开写，代码更清晰</p>
    </div>
  );
}

// ============================================
// 示例 6: 实际场景 - 表单验证
// ============================================

function FormValidationEffect() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  // 💡 当表单字段变化时，实时验证
  useEffect(() => {
    const newErrors = {};

    // 邮箱验证
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    // 密码验证
    if (password && password.length < 6) {
      newErrors.password = '密码至少需要 6 个字符';
    }

    setErrors(newErrors);
  }, [email, password]); // 两个输入都监听

  const isValid = email && password && Object.keys(errors).length === 0;

  return (
    <div className="counter-demo">
      <h4>实时表单验证</h4>
      <div className="form-group">
        <input
          type="email"
          placeholder="邮箱"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div className="form-group">
        <input
          type="password"
          placeholder="密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
      <button disabled={!isValid} className={!isValid ? 'disabled' : 'success'}>
        {isValid ? '✅ 可以提交' : '❌ 请完善表单'}
      </button>
      <p className="tip">💡 useEffect 监听输入变化，实时验证表单</p>
    </div>
  );
}

// ============================================
// 示例 7: 防抖搜索（实际应用）
// ============================================

function DebouncedSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // 如果输入为空，不搜索
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsSearching(true);

    // 💡 防抖：使用 setTimeout 延迟执行
    const debounceTimer = setTimeout(() => {
      console.log(`🔍 搜索：${query}`);
      // 模拟搜索 API
      const mockResults = [
        `${query} - 结果 1`,
        `${query} - 结果 2`,
        `${query} - 结果 3`,
      ];
      setResults(mockResults);
      setIsSearching(false);
    }, 500); // 500ms 后才执行搜索

    // 💡 清理函数：如果用户在 500ms 内又输入了，取消上次的定时器
    return () => {
      console.log('❌ 取消上次搜索');
      clearTimeout(debounceTimer);
    };
  }, [query]); // 每次 query 变化都会触发

  return (
    <div className="counter-demo">
      <h4>防抖搜索</h4>
      <input
        type="text"
        placeholder="输入搜索内容..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {isSearching && <p>⏳ 搜索中...</p>}
      {results.length > 0 && (
        <ul className="search-results">
          {results.map((result, i) => <li key={i}>{result}</li>)}
        </ul>
      )}
      <p className="tip">💡 防抖：停止输入 500ms 后才执行搜索，减少请求次数</p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function UseEffectDemo() {
  return (
    <div className="example-container">
      <h2>⚡ useEffect - 副作用处理</h2>

      <section className="demo-section">
        <h3>1️⃣ 每次渲染后执行</h3>
        <EveryRenderEffect />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 只在挂载时执行（API 调用）</h3>
        <MountOnceEffect />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 依赖变化时执行</h3>
        <DependentEffect />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 清理副作用（定时器/事件监听）</h3>
        <CleanupEffect />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 多个 useEffect（关注点分离）</h3>
        <MultipleEffects />
      </section>

      <section className="demo-section">
        <h3>6️⃣ 实际场景：表单验证</h3>
        <FormValidationEffect />
      </section>

      <section className="demo-section">
        <h3>7️⃣ 实际场景：防抖搜索</h3>
        <DebouncedSearch />
      </section>

      <section className="demo-section">
        <h3>📌 useEffect 最佳实践</h3>
        <div className="demo-box tips-box">
          <ul>
            <li>✅ 根据副作用类型拆分成多个 useEffect</li>
            <li>✅ 依赖数组要准确，避免漏写或写多</li>
            <li>✅ 有订阅/监听器时一定要返回清理函数</li>
            <li>✅ ESLint 插件会自动检查依赖数组，相信它</li>
            <li>❌ 不要在 useEffect 中修改它依赖的 state（会导致无限循环）</li>
            <li>❌ 不要在渲染中直接调用副作用</li>
          </ul>
        </div>
      </section>
    </div>
  );
}