/**
 * ========================================
 * 13. useCallback - 缓存函数引用
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * useCallback = useMemo 的特殊情况，专门用于缓存函数
 *
 * 类比后端：
 * - 类似单例模式：保证函数引用不变
 * - 类似缓存函数对象，而不是函数执行结果
 * - 类比函数指针：保持指向不变
 *
 * 核心概念：
 * 1. 返回一个 memoized（记忆化）的函数
 * 2. 依赖数组不变，返回同一个函数引用
 * 3. 依赖数组变化，返回新函数
 *
 * 使用场景：
 * - 传递给优化过的子组件（React.memo）
 * - 作为其他 Hook 的依赖（useEffect、useMemo）
 * - 保持函数引用稳定，避免不必要的渲染
 */

import { useState, useCallback, useEffect, memo } from 'react';

// ============================================
// 示例 1: 基础用法
// ============================================

function BasicCallback() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('张三');

  // ❌ 没有 useCallback：每次渲染都创建新函数
  // const handleClick = () => {
  //   console.log('点击了，当前计数：', count);
  // };

  // ✅ 使用 useCallback：只有 count 变化才创建新函数
  const handleClick = useCallback(() => {
    console.log('点击了，当前计数：', count);
  }, [count]); // 依赖 count

  // ✅ 空依赖数组：函数永不改变
  const handleLog = useCallback(() => {
    console.log('这个函数引用永远不会变');
  }, []);

  return (
    <div className="counter-demo">
      <h4>基础 useCallback</h4>

      <div className="callback-display">
        <p><strong>计数：</strong>{count}</p>
        <p><strong>姓名：</strong>{name}</p>
      </div>

      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>
          增加计数（handleClick 会变）
        </button>
        <button onClick={handleLog}>
          打印日志（handleLog 不变）
        </button>
        <button onClick={() => setName(name === '张三' ? '李四' : '张三')}>
          改变姓名（不影响 handleClick）
        </button>
      </div>

      <p className="tip">
        💡 打开控制台：handleLog 的引用永远不变；handleClick 只有 count 变化才变
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 配合 React.memo 优化子组件
// ============================================

// 用 React.memo 包装的子组件
// 只有 props 变化时才重新渲染
const MemoizedChild = memo(function Child({ onClick, count }) {
  console.log('😊 MemoizedChild 渲染了！');
  useEffect(() => {
    console.log('⚡ MemoizedChild useEffect 执行了！');
  }, [onClick]);

  return (
    <div className="memoized-child">
      <h5>子组件（React.memo 优化）</h5>
      <p>从父组件接收的计数：{count}</p>
      <button onClick={onClick}>子组件按钮</button>
    </div>
  );
});

function WithReactMemo() {
  const [count, setCount] = useState(0);
  const [unused, setUnused] = useState(0);

  // ❌ 没有 useCallback：每次渲染创建新函数
  // 子组件每次都会渲染（因为 onClick 引用变了）
  const handleClickWithoutCallback = () => {
    console.log('没有 useCallback 的点击');
  };

  // ✅ 使用 useCallback：函数引用稳定
  // 子组件不会因为父组件重新渲染而渲染
  const handleClickWithCallback = useCallback(() => {
    console.log('有 useCallback 的点击');
  }, []); // 空依赖，函数永不变化

  return (
    <div className="counter-demo">
      <h4>配合 React.memo 优化子组件</h4>

      <div className="demo-controls">
        <button onClick={() => setCount(count + 1)}>更新计数（{count}）</button>
        <button onClick={() => setUnused(unused + 1)}>
          更新不相关状态（{unused}）
        </button>
      </div>

      <div className="children-container">
        <div className="child-section">
          <h5>❌ 不使用 useCallback</h5>
          <MemoizedChild
            onClick={handleClickWithoutCallback}
            count={count}
          />
          <p className="small">点击"更新不相关状态"，子组件会重新渲染</p>
        </div>

        <div className="child-section">
          <h5>✅ 使用 useCallback</h5>
          <MemoizedChild
            onClick={handleClickWithCallback}
            count={count}
          />
          <p className="small">点击"更新不相关状态"，子组件不会渲染</p>
        </div>
      </div>

      <p className="tip">
        💡 打开控制台观察：使用 useCallback 的子组件不会因为父组件其他状态变化而渲染
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 作为 useEffect 的依赖
// ============================================

function EffectDependency() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  // ❌ 问题：每次渲染都是新函数，useEffect 每次都执行
  // const logCount = () => {
  //   console.log('当前计数：', count);
  // };

  // ✅ 方案 1：useEffect 内部使用
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('计时器触发，当前步长：', step);
      setCount(c => c + step);
    }, 1000);

    return () => clearInterval(timer);
  }, [step]); // 依赖 step

  // ✅ 方案 2：useCallback + useEffect
  const logCount = useCallback(() => {
    console.log('当前计数：', count);
  }, [count]);

  useEffect(() => {
    console.log('logCount 函数变化了');
  }, [logCount]);

  return (
    <div className="counter-demo">
      <h4>作为 useEffect 的依赖</h4>

      <div className="callback-display">
        <p><strong>计数：</strong>{count}</p>
        <p><strong>步长：</strong>{step}</p>
      </div>

      <div className="button-group">
        <button onClick={() => setStep(step === 1 ? 5 : 1)}>
          切换步长（{step === 1 ? '1 → 5' : '5 → 1'}）
        </button>
        <button onClick={logCount}>手动打印计数</button>
      </div>

      <p className="tip">
        💡 useffect 依赖 useCallback 返回的函数，而不是每次创建新函数
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 事件处理器模式
// ============================================

function EventHandlerPatterns() {
  const [items, setItems] = useState([
    { id: 1, name: '项目 A', likes: 0 },
    { id: 2, name: '项目 B', likes: 0 },
    { id: 3, name: '项目 C', likes: 0 },
  ]);

  // 模式 1：带参数的处理器（推荐）
  // 使用高阶函数返回事件处理器
  const handleLike = useCallback((id) => {
    setItems(items => items.map(item =>
      item.id === id ? { ...item, likes: item.likes + 1 } : item
    ));
  }, []); // 空依赖，因为使用函数式更新

  // 模式 2：使用 data 属性
  const handleDelete = useCallback((e) => {
    const id = Number(e.target.dataset.id);
    setItems(items => items.filter(item => item.id !== id));
  }, []);

  // 模式 3：带额外参数的处理器
  const handleUpdate = useCallback((id, field, value) => {
    setItems(items => items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  }, []);

  return (
    <div className="counter-demo">
      <h4>事件处理器模式</h4>

      <div className="items-list">
        {items.map(item => (
          <div key={item.id} className="item-row">
            <span>{item.name}</span>
            <span>👍 {item.likes}</span>
            <div className="item-actions">
              {/* 模式 1：高阶函数 */}
              <button onClick={() => handleLike(item.id)}>
                点赞
              </button>
              {/* 模式 2：data 属性 */}
              <button data-id={item.id} onClick={handleDelete}>
                删除
              </button>
              {/* 模式 3：多个参数 */}
              <button onClick={() => handleUpdate(item.id, 'name', item.name + '!')}>
                更新名称
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="patterns-explanation">
        <h5>三种模式：</h5>
        <ul>
          <li><strong>高阶函数：</strong>onClick={() => handleLike(id)}</li>
          <li><strong>data 属性：</strong>data-id={id} + e.target.dataset.id</li>
          <li><strong>多参数：</strong>onClick={() => handleUpdate(id, field, value)}</li>
        </ul>
      </div>

      <p className="tip">
        💡 选择最适合你场景的模式，高阶函数最常用
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 实际场景 - API 请求
// ============================================

function ApiRequestCallback() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1);

  // ✅ useCallback 缓存请求函数
  const fetchUser = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      // 模拟 API 请求
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 模拟数据
      const mockData = {
        1: { id: 1, name: '张三', email: 'zhang@example.com', role: '开发者' },
        2: { id: 2, name: '李四', email: 'li@example.com', role: '设计师' },
        3: { id: 3, name: '王五', email: 'wang@example.com', role: '产品经理' },
      };

      const user = mockData[id];
      if (user) {
        setData(user);
      } else {
        setError('用户不存在');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []); // 空依赖，请求逻辑不变

  // userId 变化时重新请求
  useEffect(() => {
    fetchUser(userId);
  }, [userId, fetchUser]);

  return (
    <div className="counter-demo">
      <h4>实际场景 - API 请求</h4>

      <div className="user-selector">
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

      <div className="api-result">
        {loading && <p>⏳ 加载中...</p>}
        {error && <p className="error">❌ {error}</p>}
        {data && !loading && (
          <div className="user-card">
            <h5>{data.name}</h5>
            <p>邮箱：{data.email}</p>
            <p>角色：{data.role}</p>
          </div>
        )}
      </div>

      <p className="tip">
        💡 useCallback 确保请求函数引用稳定，配合 useEffect 使用
      </p>
    </div>
  );
}

// ============================================
// 示例 6: useCallback vs 直接定义函数
// ============================================

function CallbackComparison() {
  const [count, setCount] = useState(0);

  // 方式 1：直接定义函数（每次渲染都是新函数）
  const incrementDirect = () => {
    setCount(c => c + 1);
  };

  // 方式 2：useCallback（函数引用稳定）
  const incrementCallback = useCallback(() => {
    setCount(c => c + 1);
  }, []); // 空依赖

  // 方式 3：useCallback 带依赖
  const incrementBy = useCallback((amount) => {
    setCount(c => c + amount);
  }, []); // 使用函数式更新，不需要依赖 count

  return (
    <div className="counter-demo">
      <h4>useCallback vs 直接定义</h4>

      <div className="comparison">
        <div className="comparison-section">
          <h5>当前计数：{count}</h5>

          <div className="button-group">
            <button onClick={incrementDirect}>
              直接定义函数
            </button>
            <button onClick={incrementCallback}>
              useCallback
            </button>
          </div>

          <div className="button-group">
            <button onClick={() => incrementBy(1)}>+1</button>
            <button onClick={() => incrementBy(5)}>+5</button>
            <button onClick={() => incrementBy(10)}>+10</button>
          </div>
        </div>
      </div>

      <div className="tips-box">
        <h5>何时使用 useCallback：</h5>
        <ul>
          <li>✅ 传递给被 React.memo 包装的子组件</li>
          <li>✅ 作为其他 Hook 的依赖（useEffect、useMemo）</li>
          <li>✅ 需要保持函数引用稳定的场景</li>
        </ul>
        <h5>何时不必要：</h5>
        <ul>
          <li>❌ 只是简单的事件处理，不传给子组件</li>
          <li>❌ 函数每次都要变化（如依赖状态）</li>
        </ul>
      </div>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function UseCallbackDemo() {
  return (
    <div className="example-container">
      <h2>🔧 useCallback - 回调函数优化</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础用法</h3>
        <BasicCallback />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 配合 React.memo 优化子组件</h3>
        <WithReactMemo />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 作为 useEffect 的依赖</h3>
        <EffectDependency />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 事件处理器模式</h3>
        <EventHandlerPatterns />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 实际场景 - API 请求</h3>
        <ApiRequestCallback />
      </section>

      <section className="demo-section">
        <h3>6️⃣ useCallback vs 直接定义</h3>
        <CallbackComparison />
      </section>

      <section className="demo-section">
        <h3>📌 useCallback 最佳实践</h3>
        <div className="demo-box tips-box">
          <h4>useCallback vs useMemo：</h4>
          <pre>{`
// useCallback(fn, deps) 等价于
useMemo(() => fn, deps)

// useCallback 专门缓存函数
const memoizedFn = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

// useMemo 缓存任意值
const memoizedValue = useMemo(() => {
  return computeExpensive(a, b);
}, [a, b]);
          `}</pre>

          <h4>何时使用 useCallback：</h4>
          <ul>
            <li>✅ 传递给被 React.memo 包装的子组件</li>
            <li>✅ 作为 useEffect、useMemo 等的依赖</li>
            <li>✅ 需要引用相等性判断的场景</li>
          </ul>

          <h4>何时不必要：</h4>
          <ul>
            <li>❌ 简单事件处理，不涉及性能优化</li>
            <li>❌ 函数每次都变（依赖经常变化的状态）</li>
            <li>❌ 过早优化（先测量性能）</li>
          </ul>

          <h4>常见模式：</h4>
          <pre>{`
// 1. 空依赖：函数永不变化
const stableFn = useCallback(() => {
  console.log('stable');
}, []);

// 2. 带依赖：依赖变化时创建新函数
const dependentFn = useCallback(() => {
  console.log(value);
}, [value]);

// 3. 高阶函数：传递参数
const handleItemClick = useCallback((id) => {
  // 使用函数式更新，避免依赖 items
  setItems(items => items.filter(item => item.id !== id));
}, []);

// 4. 在事件中使用
onClick={() => handleItemClick(item.id)}
          `}</pre>

          <h4>⚠️ 注意事项：</h4>
          <ul>
            <li>useCallback 本身有开销，不要滥用</li>
            <li>确保依赖数组准确，使用 ESLint 检查</li>
            <li>配合 React.memo 使用效果最佳</li>
            <li>考虑使用函数式更新减少依赖</li>
          </ul>
        </div>
      </section>
    </div>
  );
}