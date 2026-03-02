/**
 * ========================================
 * 15. React.memo - 组件记忆化
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * React.memo = 缓存组件，避免不必要的重新渲染
 *
 * 类比后端：
 * - 类似缓存：缓存计算结果
 * - 类似 @Cacheable：方法结果缓存
 * - 类似只读事务：输入不变则输出不变
 * - 类似幂等性：相同输入产生相同输出
 *
 * 核心概念：
 * 1. 是一个高阶组件（HOC），包装函数组件
 * 2. 对 props 进行浅比较
 * 3. props 不变时跳过渲染，复用上次结果
 *
 * 使用场景：
 * - 纯展示组件（相同 props 渲染相同结果）
 * - 经常重新渲染的大型组件树
 * - 作为性能优化的最后手段
 */

import { useState, memo, useMemo, useCallback } from 'react';

// ============================================
// 示例 1: 基础 React.memo
// ============================================

// ❌ 没有优化：每次父组件渲染都会渲染
function RegularChild({ name }) {
  console.log('😰 RegularChild 渲染了');
  return <div className="child-box">普通组件：{name}</div>;
}

// ✅ 使用 React.memo：props 不变时跳过渲染
const MemoizedChild = memo(function MemoizedChild({ name }) {
  console.log('😊 MemoizedChild 渲染了');
  return <div className="child-box memoized">优化组件：{name}</div>;
});

function BasicMemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-demo">
      <h4>基础 React.memo</h4>

      <div className="demo-controls">
        <button onClick={() => setCount(count + 1)}>
          增加计数（{count}）
        </button>
      </div>

      <div className="children-container">
        <RegularChild name="子组件A" />
        <MemoizedChild name="子组件B" />
      </div>

      <p className="tip">
        💡 打开控制台：每次点击按钮，普通组件都会渲染，但优化组件不会
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 对象 props 的问题
// ============================================

// 模拟一个昂贵的子组件
const ExpensiveComponent = memo(function ExpensiveComponent({ user }) {
  console.log('💰 ExpensiveComponent 渲染了');

  // 模拟渲染开销
  const startTime = Date.now();
  while (Date.now() - startTime < 50) {
    // 故意延迟
  }

  return (
    <div className="expensive-component">
      <h5>昂贵组件</h5>
      <p>姓名：{user.name}</p>
      <p>年龄：{user.age}</p>
    </div>
  );
});

function ObjectPropsProblem() {
  const [count, setCount] = useState(0);

  // ❌ 问题：每次渲染都创建新对象，导致子组件每次都渲染
  const user = { name: '张三', age: 25 };

  // ✅ 解决：使用 useMemo 保持对象引用稳定
  const stableUser = useMemo(() => ({ name: '张三', age: 25 }), []);

  return (
    <div className="counter-demo">
      <h4>对象 props 的问题</h4>

      <div className="demo-controls">
        <button onClick={() => setCount(count + 1)}>
          更新计数（{count}）
        </button>
      </div>

      <div className="children-container">
        <div className="child-section">
          <h5>❌ 不使用 useMemo</h5>
          <ExpensiveComponent user={user} />
          <p className="small">每次都会渲染（对象引用变了）</p>
        </div>

        <div className="child-section">
          <h5>✅ 使用 useMemo</h5>
          <ExpensiveComponent user={stableUser} />
          <p className="small">只渲染一次（对象引用不变）</p>
        </div>
      </div>

      <p className="tip">
        💡 对象/数组 props 需要用 useMemo 稳定引用
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 函数 props 的问题
// ============================================

const ButtonComponent = memo(function ButtonComponent({ onClick, label }) {
  console.log(`🔘 ButtonComponent (${label}) 渲染了`);
  return (
    <button onClick={onClick} className="memo-button">
      {label}
    </button>
  );
});

function FunctionPropsProblem() {
  const [count, setCount] = useState(0);

  // ❌ 问题：每次渲染都创建新函数
  const handleClickWithoutCallback = () => {
    console.log('按钮被点击了');
  };

  // ✅ 解决：使用 useCallback 稳定函数引用
  const handleClickWithCallback = useCallback(() => {
    console.log('按钮被点击了');
  }, []);

  return (
    <div className="counter-demo">
      <h4>函数 props 的问题</h4>

      <div className="demo-controls">
        <button onClick={() => setCount(count + 1)}>
          更新计数（{count}）
        </button>
      </div>

      <div className="children-container">
        <div className="child-section">
          <h5>❌ 不使用 useCallback</h5>
          <ButtonComponent
            onClick={handleClickWithoutCallback}
            label="按钮A"
          />
          <p className="small">每次都会渲染（函数引用变了）</p>
        </div>

        <div className="child-section">
          <h5>✅ 使用 useCallback</h5>
          <ButtonComponent
            onClick={handleClickWithCallback}
            label="按钮B"
          />
          <p className="small">只渲染一次（函数引用不变）</p>
        </div>
      </div>

      <p className="tip">
        💡 函数 props 需要用 useCallback 稳定引用
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 自定义比较函数
// ============================================

// 自定义比较函数
function arePropsEqual(prevProps, nextProps) {
  // 只比较 id，忽略其他属性
  return prevProps.user.id === nextProps.user.id;
}

const CustomCompareComponent = memo(function CustomCompareComponent({ user, timestamp }) {
  console.log('📝 CustomCompareComponent 渲染了');
  return (
    <div className="custom-component">
      <h5>{user.name}</h5>
      <p>ID: {user.id}</p>
      <p>时间戳: {timestamp}</p>
    </div>
  );
}, arePropsEqual);

function CustomComparison() {
  const [user, setUser] = useState({ id: 1, name: '张三' });
  const [timestamp, setTimestamp] = useState(Date.now());

  return (
    <div className="counter-demo">
      <h4>自定义比较函数</h4>

      <div className="demo-controls">
        <button onClick={() => setUser({ ...user, name: user.name === '张三' ? '李四' : '张三' })}>
          改变姓名（不会触发渲染）
        </button>
        <button onClick={() => setUser({ id: user.id === 1 ? 2 : 1, name: user.name })}>
          改变 ID（会触发渲染）
        </button>
        <button onClick={() => setTimestamp(Date.now())}>
          更新时间戳（不会触发渲染）
        </button>
      </div>

      <CustomCompareComponent user={user} timestamp={timestamp} />

      <p className="tip">
        💡 自定义比较函数只比较 id，其他属性变化不会触发渲染
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 列表渲染优化
// ============================================

const ListItem = memo(function ListItem({ item, onToggle, onDelete }) {
  console.log(`📋 ListItem ${item.id} 渲染了`);

  return (
    <div className={`list-item ${item.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
      />
      <span>{item.text}</span>
      <button onClick={() => onDelete(item.id)}>删除</button>
    </div>
  );
});

function ListOptimization() {
  const [items, setItems] = useState([
    { id: 1, text: '学习 React', completed: false },
    { id: 2, text: '写代码', completed: true },
    { id: 3, text: '测试', completed: false },
  ]);

  // ✅ 使用 useCallback 稳定函数引用
  const handleToggle = useCallback((id) => {
    setItems(items => items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  }, []);

  const handleDelete = useCallback((id) => {
    setItems(items => items.filter(item => item.id !== id));
  }, []);

  return (
    <div className="counter-demo">
      <h4>列表渲染优化</h4>

      <div className="optimized-list">
        {items.map(item => (
          <ListItem
            key={item.id}
            item={item}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <button onClick={() => setItems([...items, {
        id: Date.now(),
        text: `新项目 ${items.length + 1}`,
        completed: false
      }])}>
        添加项目
      </button>

      <p className="tip">
        💡 切换一个项目的完成状态，其他项目不会重新渲染
      </p>
    </div>
  );
}

// ============================================
// 示例 6: 完整优化示例
// ============================================

// 用户卡片组件
const UserCard = memo(function UserCard({ user, onEdit, onDelete }) {
  console.log(`👤 UserCard ${user.id} 渲染了`);

  return (
    <div className="user-card-memo">
      <h5>{user.name}</h5>
      <p>邮箱：{user.email}</p>
      <p>角色：{user.role}</p>
      <div className="card-actions">
        <button onClick={() => onEdit(user.id)}>编辑</button>
        <button onClick={() => onDelete(user.id)}>删除</button>
      </div>
    </div>
  );
});

function FullOptimizationExample() {
  const [users, setUsers] = useState([
    { id: 1, name: '张三', email: 'zhang@example.com', role: '开发者' },
    { id: 2, name: '李四', email: 'li@example.com', role: '设计师' },
    { id: 3, name: '王五', email: 'wang@example.com', role: '产品经理' },
  ]);
  const [filter, setFilter] = useState('');
  const [count, setCount] = useState(0); // 不相关的状态

  // ✅ 使用 useMemo 缓存过滤结果
  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      user.name.toLowerCase().includes(filter.toLowerCase()) ||
      user.role.toLowerCase().includes(filter.toLowerCase())
    );
  }, [users, filter]);

  // ✅ 使用 useCallback 稳定函数引用
  const handleEdit = useCallback((id) => {
    console.log('编辑用户：', id);
  }, []);

  const handleDelete = useCallback((id) => {
    setUsers(users => users.filter(user => user.id !== id));
  }, []);

  return (
    <div className="counter-demo">
      <h4>完整优化示例</h4>

      <div className="demo-controls">
        <input
          type="text"
          placeholder="搜索用户..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <button onClick={() => setCount(count + 1)}>
          不相关状态（{count}）
        </button>
      </div>

      <div className="users-grid">
        {filteredUsers.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <p className="tip">
        💡 多种优化组合：React.memo + useMemo + useCallback
      </p>
    </div>
  );
}

// ============================================
// 示例 7: 何时不需要 React.memo
// ============================================

function SimpleComponent({ value }) {
  return <div>简单值：{value}</div>;
}

function UnnecessaryMemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('张三');

  return (
    <div className="counter-demo">
      <h4>何时不需要 React.memo</h4>

      <div className="demo-controls">
        <button onClick={() => setCount(count + 1)}>计数：{count}</button>
        <button onClick={() => setName(name === '张三' ? '李四' : '张三')}>
          改变姓名
        </button>
      </div>

      {/* 简单组件不需要 memo，渲染开销很小 */}
      <SimpleComponent value={name} />

      <div className="tips-box">
        <h5>不需要 memo 的情况：</h5>
        <ul>
          <li>✅ 组件很简单，渲染开销很小</li>
          <li>✅ props 经常变化，memo 没有意义</li>
          <li>✅ 组件总是需要重新渲染</li>
        </ul>
        <h5>适合 memo 的情况：</h5>
        <ul>
          <li>✅ 纯展示组件（相同 props = 相同输出）</li>
          <li>✅ 渲染开销大的组件</li>
          <li>✅ 作为大型组件树的一部分</li>
          <li>✅ props 经常不变，但父组件经常渲染</li>
        </ul>
      </div>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function ReactMemoDemo() {
  return (
    <div className="example-container">
      <h2>🧠 React.memo - 组件记忆化</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础用法</h3>
        <BasicMemo />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 对象 props 的问题</h3>
        <ObjectPropsProblem />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 函数 props 的问题</h3>
        <FunctionPropsProblem />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 自定义比较函数</h3>
        <CustomComparison />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 列表渲染优化</h3>
        <ListOptimization />
      </section>

      <section className="demo-section">
        <h3>6️⃣ 完整优化示例</h3>
        <FullOptimizationExample />
      </section>

      <section className="demo-section">
        <h3>7️⃣ 何时不需要 React.memo</h3>
        <UnnecessaryMemo />
      </section>

      <section className="demo-section">
        <h3>📌 React.memo 最佳实践</h3>
        <div className="demo-box tips-box">
          <h4>配合使用：</h4>
          <pre>{`
// React.memo + useMemo
const MyComponent = memo(function MyComponent({ data }) {
  return <div>{data.value}</div>;
});

function Parent() {
  const data = useMemo(() => ({ value: 'hello' }), []);
  return <MyComponent data={data} />;
}

// React.memo + useCallback
const Button = memo(function Button({ onClick }) {
  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);

  return <Button onClick={handleClick} />;
}
          `}</pre>

          <h4>性能优化金字塔：</h4>
          <ol>
            <li>1️⃣ 减少不必要的 state</li>
            <li>2️⃣ 提升 state 到合适的位置</li>
            <li>3️⃣ 使用列表 key</li>
            <li>4️⃣ useMemo/useCallback 缓存值和函数</li>
            <li>5️⃣ React.memo 跳过不必要的渲染</li>
          </ol>

          <h4>⚠️ 注意事项：</h4>
          <ul>
            <li>React.memo 进行浅比较，复杂对象需要注意引用相等</li>
            <li>memo 本身有开销，不要过度使用</li>
            <li>先测量性能，再决定是否优化</li>
            <li>配合 React DevTools 的 Profiler 分析性能</li>
          </ul>

          <h4>常见陷阱：</h4>
          <ul>
            <li>❌ 传递对象字面量：<Comp data={{ ... }} /> → 用 useMemo</li>
            <li>❌ 传递箭头函数：<Comp onClick={() => {}} /> → 用 useCallback</li>
            <li>❌ 期望深度比较：React.memo 只做浅比较</li>
          </ul>
        </div>
      </section>
    </div>
  );
}