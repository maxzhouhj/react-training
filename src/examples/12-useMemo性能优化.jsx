/**
 * ========================================
 * 12. useMemo - 缓存计算结果
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * useMemo = 缓存计算结果，避免重复计算
 *
 * 类比后端：
 * - 类似 Redis 缓存：第一次计算，之后直接返回缓存
 * - 类似 @Cacheable 注解：缓存方法执行结果
 * - 类似 Memoization 模式：记忆化计算
 * - 类似数据库查询缓存
 *
 * 核心概念：
 * 1. 依赖数组不变，返回缓存值
 * 2. 依赖数组变化，重新计算
 * 3. 避免每次渲染都执行昂贵计算
 *
 * 使用场景：
 * - 昂贵的计算（排序、过滤、大数据处理）
 * - 引用相等性判断（保持对象引用稳定）
 * - 避免子组件不必要的重新渲染
 */

import { useState, useMemo, useEffect } from 'react';

// ============================================
// 示例 1: 基础用法 - 缓存计算结果
// ============================================

function BasicMemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('张三');

  // ❌ 没有 useMemo：每次渲染都会计算
  // const expensiveValue = computeExpensiveValue(count);

  // ✅ 使用 useMemo：只有 count 变化才重新计算
  const expensiveValue = useMemo(() => {
    console.log('🔢 执行昂贵计算...');
    let result = 0;
    // 模拟昂贵计算
    for (let i = 0; i < count * 1000; i++) {
      result += i;
    }
    return result;
  }, [count]); // 依赖：只有 count 变化才重新计算

  return (
    <div className="counter-demo">
      <h4>基础 useMemo - 缓存计算结果</h4>

      <div className="memo-display">
        <p><strong>输入：</strong>{count}</p>
        <p><strong>计算结果：</strong>{expensiveValue.toLocaleString()}</p>
        <p><strong>姓名：</strong>{name}</p>
      </div>

      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>增加计数（触发计算）</button>
        <button onClick={() => setName(name === '张三' ? '李四' : '张三')}>
          改变姓名（不触发计算）
        </button>
      </div>

      <p className="tip">
        💡 打开控制台观察：改变姓名不会重新计算，只有改变计数才会
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 列表过滤和排序
// ============================================

function ListFiltering() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [count, setCount] = useState(0); // 不相关的状态

  // 模拟大量数据
  const allUsers = [
    { id: 1, name: '张三', age: 25, score: 85 },
    { id: 2, name: '李四', age: 30, score: 92 },
    { id: 3, name: '王五', age: 28, score: 78 },
    { id: 4, name: '赵六', age: 22, score: 95 },
    { id: 5, name: '钱七', age: 35, score: 88 },
  ];

  // ✅ 使用 useMemo 缓存过滤和排序结果
  const filteredAndSortedUsers = useMemo(() => {
    console.log('🔄 重新过滤和排序...');

    let result = [...allUsers];

    // 过滤
    if (searchTerm) {
      result = result.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 排序
    result.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'zh');
      if (sortBy === 'age') return a.age - b.age;
      if (sortBy === 'score') return b.score - a.score; // 分数降序
      return 0;
    });

    return result;
  }, [searchTerm, sortBy]); // 只依赖 searchTerm 和 sortBy

  return (
    <div className="counter-demo">
      <h4>列表过滤和排序</h4>

      <div className="filter-controls">
        <input
          type="text"
          placeholder="搜索姓名..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">按姓名排序</option>
          <option value="age">按年龄排序</option>
          <option value="score">按分数排序</option>
        </select>
      </div>

      <div className="user-list">
        <table>
          <thead>
            <tr>
              <th>姓名</th>
              <th>年龄</th>
              <th>分数</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedUsers.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="unrelated-state">
        <p>不相关状态：{count}</p>
        <button onClick={() => setCount(count + 1)}>增加（不会重新排序）</button>
      </div>

      <p className="tip">
        💡 只有 searchTerm 或 sortBy 变化才重新过滤排序，count 变化不影响
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 复杂对象计算
// ============================================

function ComplexObjectMemo() {
  const [userId, setUserId] = useState(1);
  const [theme, setTheme] = useState('light');

  // 模拟用户数据
  const users = {
    1: { name: '张三', preferences: { language: 'zh', notifications: true } },
    2: { name: '李四', preferences: { language: 'en', notifications: false } },
    3: { name: '王五', preferences: { language: 'zh', notifications: true } },
  };

  // ✅ 计算派生状态
  const userProfile = useMemo(() => {
    console.log('🔧 计算用户资料...');
    const user = users[userId];

    if (!user) return null;

    return {
      ...user,
      displayName: user.name + (user.preferences.language === 'zh' ? ' 先生' : ' Mr.'),
      settings: {
        ...user.preferences,
        theme: theme,
        computedAt: new Date().toLocaleTimeString()
      }
    };
  }, [userId, theme]); // 只依赖 userId 和 theme

  return (
    <div className="counter-demo">
      <h4>复杂对象计算</h4>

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
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          切换主题
        </button>
      </div>

      {userProfile && (
        <div className="user-profile-card">
          <h5>{userProfile.displayName}</h5>
          <p>语言：{userProfile.preferences.language}</p>
          <p>通知：{userProfile.preferences.notifications ? '开启' : '关闭'}</p>
          <p>主题：{userProfile.settings.theme}</p>
          <p className="compute-time">计算时间：{userProfile.settings.computedAt}</p>
        </div>
      )}

      <p className="tip">
        💡 useMemo 可以缓存复杂对象，避免每次渲染都创建新对象
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 避免子组件不必要的渲染
// ============================================

// 模拟一个渲染开销大的子组件
function ExpensiveChild({ data, onClick }) {
  console.log('😰 ExpensiveChild 渲染了！');

  // 模拟渲染开销
  const startTime = performance.now();
  while (performance.now() - startTime < 50) {
    // 故意延迟
  }

  return (
    <div className="expensive-child">
      <h5>子组件</h5>
      <p>数据：{JSON.stringify(data)}</p>
      <button onClick={onClick}>点击我</button>
    </div>
  );
}

function PreventRerender() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('张三');

  // ❌ 每次渲染都创建新对象，子组件每次都会渲染
  // const data = { name, count };

  // ✅ 使用 useMemo 保持对象引用稳定
  const data = useMemo(() => ({ name, count }), [name, count]);

  // ✅ 缓存函数（使用 useCallback 更好，这里演示）
  const handleClick = useMemo(() => () => {
    console.log('按钮被点击了');
  }, []);

  return (
    <div className="counter-demo">
      <h4>避免子组件不必要的渲染</h4>

      <div className="parent-controls">
        <p>计数：{count}</p>
        <button onClick={() => setCount(count + 1)}>增加计数</button>
        <button onClick={() => setName(name === '张三' ? '李四' : '张三')}>
          改变姓名
        </button>
      </div>

      <ExpensiveChild data={data} onClick={handleClick} />

      <p className="tip">
        💡 打开控制台：只有 name 或 count 变化时子组件才渲染
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 性能对比
// ============================================

function PerformanceComparison() {
  const [number, setNumber] = useState(10);
  const [unused, setUnused] = useState(0);

  // 昂贵计算函数
  const fibonacci = (n) => {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  };

  // ❌ 没有 useMemo：每次渲染都计算
  const withoutMemo = fibonacci(number);

  // ✅ 使用 useMemo：只有 number 变化才计算
  const withMemo = useMemo(() => fibonacci(number), [number]);

  return (
    <div className="counter-demo">
      <h4>性能对比：fibonacci 数列</h4>

      <div className="comparison">
        <div className="comparison-item">
          <h5>输入数字</h5>
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
            min="1"
            max="35"
          />
        </div>

        <div className="comparison-item">
          <h5>结果（两者相同）</h5>
          <p className="result">{withMemo.toLocaleString()}</p>
        </div>
      </div>

      <button onClick={() => setUnused(unused + 1)}>
        不相关状态更新（{unused}）
      </button>

      <p className="tip">
        💡 小心！fibonacci(35) 需要计算很久。使用 useMemo 只在 number 变化时计算。
      </p>
    </div>
  );
}

// ============================================
// 示例 6: 常见陷阱
// ============================================

function CommonPitfalls() {
  const [items, setItems] = useState([1, 2, 3]);
  const [filter, setFilter] = useState('');

  // ❌ 陷阱 1：依赖数组中的引用类型
  // 每次渲染 options 都是新数组，导致 useMemo 失效
  const options = ['all', 'active', 'completed'];
  const filteredBad = useMemo(() => {
    return items.filter(item => {
      // 这里只是演示，实际不会这样用
      return item.toString().includes(filter);
    });
  }, [filter, items]); // ⚠️ options 不在依赖中，但也没问题因为它是常量

  // ✅ 正确：把常量放在组件外部或使用 useState
  const filteredGood = useMemo(() => {
    return items.filter(item => item.toString().includes(filter));
  }, [filter, items]);

  // ❌ 陷阱 2：忘记依赖
  // const sumBad = useMemo(() => items.reduce((a, b) => a + b, 0), []); // 缺少 items

  // ✅ 正确：包含所有依赖
  const sumGood = useMemo(() => {
    console.log('计算总和...');
    return items.reduce((a, b) => a + b, 0);
  }, [items]);

  return (
    <div className="counter-demo">
      <h4>常见陷阱</h4>

      <div className="pitfalls-demo">
        <p><strong>数组：</strong>{JSON.stringify(items)}</p>
        <p><strong>总和：</strong>{sumGood}</p>

        <input
          type="text"
          placeholder="过滤..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        <button onClick={() => setItems([...items, items.length + 1])}>
          添加项
        </button>
      </div>

      <div className="tips-box">
        <h5>记住：</h5>
        <ul>
          <li>✅ 依赖数组中包含所有使用的变量</li>
          <li>✅ 使用 ESLint 的 react-hooks 插件检查依赖</li>
          <li>❌ 不要在依赖数组中写函数/组件（除非用了 useCallback/useMemo）</li>
        </ul>
      </div>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function UseMemoDemo() {
  return (
    <div className="example-container">
      <h2>⚡ useMemo - 性能优化</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础用法 - 缓存计算结果</h3>
        <BasicMemo />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 列表过滤和排序</h3>
        <ListFiltering />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 复杂对象计算</h3>
        <ComplexObjectMemo />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 避免子组件不必要的渲染</h3>
        <PreventRerender />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 性能对比</h3>
        <PerformanceComparison />
      </section>

      <section className="demo-section">
        <h3>6️⃣ 常见陷阱</h3>
        <CommonPitfalls />
      </section>

      <section className="demo-section">
        <h3>📌 useMemo 最佳实践</h3>
        <div className="demo-box tips-box">
          <h4>何时使用 useMemo：</h4>
          <ul>
            <li>✅ 昂贵的计算（排序、过滤、大数据处理）</li>
            <li>✅ 需要保持引用相等（对象、数组）</li>
            <li>✅ 避免子组件不必要的渲染（配合 React.memo）</li>
            <li>✅ 计算派生状态（可以从现有 state 计算得出）</li>
          </ul>

          <h4>何时不使用 useMemo：</h4>
          <ul>
            <li>❌ 简单计算（useMemo 的开销可能比计算本身大）</li>
            <li>❌ 每次渲染值都会变（缓存没有意义）</li>
            <li>❌ 过早优化（先测量，再优化）</li>
          </ul>

          <h4>代码模式：</h4>
          <pre>{`
// 基础用法
const memoizedValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]); // 依赖：只有 a 或 b 变化才重新计算

// 过滤列表
const filteredItems = useMemo(() => {
  return items.filter(item => item.active);
}, [items]); // 只有 items 变化才重新过滤

// 复杂对象
const config = useMemo(() => ({
  url: baseUrl + endpoint,
  headers: { Authorization: token }
}), [baseUrl, endpoint, token]);
          `}</pre>

          <h4>⚠️ 注意事项：</h4>
          <ul>
            <li>依赖数组要准确，使用 ESLint react-hooks 插件检查</li>
            <li>不要为了用而用，先测量性能再决定是否优化</li>
            <li>useMemo 本身有开销，简单计算可能不需要</li>
          </ul>
        </div>
      </section>
    </div>
  );
}