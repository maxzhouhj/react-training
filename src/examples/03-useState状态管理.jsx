/**
 * ========================================
 * 03. useState - 状态管理基础 Hook
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * useState = 组件的"内存"，用于存储会变化的数据
 *
 * 类比后端概念：
 * - 就像类的实例变量
 * - 就像 Redis 中的缓存值
 * - 就像 Session 中的数据
 *
 * 重要概念：
 * 1. State 是组件内部的"私有数据"
 * 2. State 变化会触发组件重新渲染
 * 3. setState 是异步的（批量更新）
 * 4. State 不可直接修改（必须用 setter）
 */

import { useState } from 'react';

// ============================================
// 示例 1: 基础用法
// ============================================

function BasicCounter() {
  // useState 返回一个数组：[当前值, 更新函数]
  // 类似于：let count = 0; const setCount = (newValue) => { count = newValue; render(); }
  const [count, setCount] = useState(0);

  return (
    <div className="counter-demo">
      <h4>基础计数器</h4>
      <p>当前值：<strong className="count-display">{count}</strong></p>
      <div className="button-group">
        <button onClick={() => setCount(count - 1)}>-1</button>
        <button onClick={() => setCount(0)}>重置</button>
        <button onClick={() => setCount(count + 1)}>+1</button>
      </div>
      <p className="tip">💡 每次调用 setCount 都会触发重新渲染</p>
    </div>
  );
}

// ============================================
// 示例 2: 函数式更新（解决闭包陷阱）
// ============================================

function FunctionalUpdate() {
  const [count, setCount] = useState(0);

  // ❌ 错误示例：连续点击会出问题
  // 3 次 setCount(count + 1) 会基于同一个 count 值，最终只 +1
  const handleBadIncrement = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    // 结果：count + 1（而不是 +3）
  };

  // ✅ 正确示例：使用函数式更新
  // 每次 setCount 都会基于最新的值
  const handleGoodIncrement = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    // 结果：count + 3
  };

  return (
    <div className="counter-demo">
      <h4>函数式更新 vs 普通更新</h4>
      <p>当前值：<strong className="count-display">{count}</strong></p>
      <div className="button-group">
        <button onClick={handleBadIncrement}>
          ❌ 连续 +1（实际只加1次）
        </button>
        <button onClick={handleGoodIncrement} className="success">
          ✅ 连续 +1（正确加3次）
        </button>
      </div>
      <p className="tip">
        💡 setState(prev =&gt; prev + 1) 基于最新值，避免闭包问题
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 对象 State
// ============================================

function ObjectState() {
  // 管理对象类型的 state
  const [user, setUser] = useState({
    name: '张三',
    age: 25,
    email: 'zhangsan@example.com'
  });

  // ✅ 正确：使用展开运算符保留其他字段
  const updateName = () => {
    setUser({ ...user, name: '李四' });
  };

  const updateAge = () => {
    setUser(prevUser => ({ ...prevUser, age: prevUser.age + 1 }));
  };

  // ❌ 错误：直接修改会失败
  // const wrongUpdate = () => {
  //   user.name = '王五';  // 这行不会触发重新渲染！
  // };

  return (
    <div className="counter-demo">
      <h4>对象 State</h4>
      <div className="user-display">
        <p><strong>姓名：</strong>{user.name}</p>
        <p><strong>年龄：</strong>{user.age}</p>
        <p><strong>邮箱：</strong>{user.email}</p>
      </div>
      <div className="button-group">
        <button onClick={updateName}>改名</button>
        <button onClick={updateAge}>长大一岁</button>
      </div>
      <p className="tip">
        💡 <code>{'State 不可变修改：使用 {...obj, key: value} 创建新对象'}</code>
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 数组 State
// ============================================

function ArrayState() {
  const [todos, setTodos] = useState([
    { id: 1, text: '学习 React', done: false },
    { id: 2, text: '写代码', done: true },
  ]);
  const [inputValue, setInputValue] = useState('');

  // 添加
  const addTodo = () => {
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      done: false
    };
    setTodos([...todos, newTodo]);  // 添加到末尾
    setInputValue('');
  };

  // 删除
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 切换状态
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  return (
    <div className="counter-demo">
      <h4>数组 State（待办事项）</h4>
      <div className="todo-input">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="输入待办事项..."
        />
        <button onClick={addTodo}>添加</button>
      </div>
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              删除
            </button>
          </li>
        ))}
      </ul>
      <p className="tip">
        💡 数组操作：添加用 [...arr, item]，删除用 filter()，修改用 map()
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 多个 State vs 单个对象 State
// ============================================

function MultipleStates() {
  // 方式 1：多个独立的 state（推荐）
  // 当状态之间没有关联时
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);

  // 方式 2：单个对象 state
  // 当状态之间有关联，或者需要一起更新时
  const [form, setForm] = useState({
    username: '',
    password: '',
    rememberMe: false
  });

  const handleFormChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="counter-demo">
      <h4>多 State 的组织方式</h4>

      <div className="form-group">
        <h5>方式 1：独立 State</h5>
        <input
          type="text"
          placeholder="姓名"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="邮箱"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p>姓名：{name || '-'}</p>
      </div>

      <div className="form-group">
        <h5>方式 2：对象 State</h5>
        <input
          type="text"
          placeholder="用户名"
          value={form.username}
          onChange={(e) => handleFormChange('username', e.target.value)}
        />
        <div>
          <label>
            <input
              type="checkbox"
              checked={form.rememberMe}
              onChange={(e) => handleFormChange('rememberMe', e.target.checked)}
            />
            记住我
          </label>
        </div>
      </div>

      <p className="tip">
        💡 状态独立 → 分开存储；状态关联 → 合并成对象
      </p>
    </div>
  );
}

// ============================================
// 示例 6: 惰性初始化
// ============================================

function LazyInit() {
  // 💡 useState 的参数可以是函数，只在初始化时执行一次
  // 适用于初始化开销大的场景（如从 localStorage 读取、复杂计算）
  const [data] = useState(() => {
    console.log('只在初始化时执行一次');
    // 模拟从 localStorage 读取
    const saved = localStorage.getItem('userPrefs');
    return saved ? JSON.parse(saved) : { theme: 'light', fontSize: 16 };
  });

  return (
    <div className="counter-demo">
      <h4>惰性初始化</h4>
      <p>主题：<strong>{data.theme}</strong></p>
      <p>字号：<strong>{data.fontSize}px</strong></p>
      <p className="tip">
        💡 useState(() =&gt; expensiveFunc()) 避免每次渲染都重新计算
      </p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function UseStateDemo() {
  return (
    <div className="example-container">
      <h2>📊 useState - 状态管理</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础用法</h3>
        <BasicCounter />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 函数式更新（重要！）</h3>
        <FunctionalUpdate />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 对象 State</h3>
        <ObjectState />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 数组 State</h3>
        <ArrayState />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 多 State 组织方式</h3>
        <MultipleStates />
      </section>

      <section className="demo-section">
        <h3>6️⃣ 惰性初始化</h3>
        <LazyInit />
      </section>

      <section className="demo-section">
        <h3>📌 useState 最佳实践</h3>
        <div className="demo-box tips-box">
          <ul>
            <li>✅ State 尽量精简，避免冗余数据（可用计算派生的就不存）</li>
            <li>✅ 相关状态可以合并成一个对象</li>
            <li>✅ 更新对象/数组时总是创建新的（不可变原则）</li>
            <li>✅ 连续更新时使用函数式更新 setState(prev =&gt; ...)</li>
            <li>❌ 不要在渲染中直接修改 state</li>
            <li>❌ 不要在 state 中存储 props（可以派生的数据）</li>
          </ul>
        </div>
      </section>
    </div>
  );
}