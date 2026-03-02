/**
 * ========================================
 * 07. 列表渲染 - 渲染多个相似元素
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * 列表渲染 = 循环渲染多个组件
 *
 * 类比后端：
 * - 类似 Java 的 for-each 循环
 * - 类似 Python 的列表推导式
 * - 类似 SQL 的游标遍历
 * - 类似模板引擎的 each 指令
 *
 * 关键点：
 * 1. 使用 map() 方法（不是 for 循环）
 * 2. 必须设置唯一的 key 属性
 * 3. key 帮助 React 识别哪些元素改变了
 */

import { useState } from 'react';

// ============================================
// 示例 1: 基础列表渲染
// ============================================

function BasicList() {
  // 数据源：通常来自 API 或 props
  const fruits = ['苹果', '香蕉', '橙子', '葡萄', '草莓'];

  return (
    <div className="counter-demo">
      <h4>基础列表渲染</h4>

      <ul className="fruit-list">
        {fruits.map((fruit) => (
          // 💡 key 必须是唯一的、稳定的
          <li key={fruit}>
            <span>🍎</span>
            {fruit}
          </li>
        ))}
      </ul>

      <p className="tip">
        💡 使用 map() 返回 JSX 数组，每个元素需要唯一的 key
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 渲染对象数组
// ============================================

function ObjectArray() {
  const [users, setUsers] = useState([
    { id: 1, name: '张三', age: 25, role: '开发者' },
    { id: 2, name: '李四', age: 30, role: '设计师' },
    { id: 3, name: '王五', age: 28, role: '产品经理' },
  ]);

  return (
    <div className="counter-demo">
      <h4>对象数组渲染</h4>

      <div className="user-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
              alt={user.name}
              className="user-avatar"
            />
            <h5>{user.name}</h5>
            <p>年龄：{user.age}</p>
            <p>角色：{user.role}</p>
          </div>
        ))}
      </div>

      <p className="tip">💡 对象数组通常使用 id 作为 key</p>
    </div>
  );
}

// ============================================
// 示例 3: 带索引的列表
// ============================================

function ListWithIndex() {
  const tasks = ['需求分析', '设计原型', '前端开发', '后端开发', '测试'];

  return (
    <div className="counter-demo">
      <h4>带索引的列表</h4>

      <ol className="task-list">
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="task-number">#{index + 1}</span>
            {task}
          </li>
        ))}
      </ol>

      {/* 使用索引作为 key（仅当列表静态时） */}
      <ul className="warning-list">
        {['警告1', '警告2'].map((warning, index) => (
          <li key={index}>⚠️ {warning}</li>
        ))}
      </ul>

      <p className="tip">
        💡 静态列表可以用索引作为 key，动态列表必须用唯一 ID
      </p>
    </div>
  );
}

// ============================================
// 示例 4: key 的重要性
// ============================================

function KeyImportance() {
  const [items, setItems] = useState([
    { id: 1, text: '项目 A' },
    { id: 2, text: '项目 B' },
    { id: 3, text: '项目 C' },
  ]);

  // 添加新项目到开头
  const addItem = () => {
    const newId = Date.now();
    setItems([{ id: newId, text: `项目 ${String.fromCharCode(65 + items.length)}` }, ...items]);
  };

  // 删除项目
  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // 反转数组
  const reverseItems = () => {
    setItems([...items].reverse());
  };

  return (
    <div className="counter-demo">
      <h4>key 的重要性演示</h4>

      <div className="button-group">
        <button onClick={addItem}>添加到开头</button>
        <button onClick={reverseItems}>反转列表</button>
      </div>

      <div className="key-demo-list">
        {items.map((item) => (
          <div key={item.id} className="key-demo-item">
            <input type="text" defaultValue={item.text} />
            <button onClick={() => removeItem(item.id)}>删除</button>
            <small>ID: {item.id}</small>
          </div>
        ))}
      </div>

      <p className="tip">
        💡 正确的 key 让 React 能准确识别每个元素，保持组件状态
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 过滤和搜索
// ============================================

function FilteredList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, active, completed

  const todos = [
    { id: 1, text: '学习 React', completed: true },
    { id: 2, text: '学习 Vue', completed: false },
    { id: 3, text: '学习 Angular', completed: false },
    { id: 4, text: '写项目', completed: true },
    { id: 5, text: '部署上线', completed: false },
  ];

  // 过滤逻辑
  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterType === 'all' ? true :
      filterType === 'active' ? !todo.completed :
      todo.completed;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="counter-demo">
      <h4>过滤和搜索列表</h4>

      <div className="filter-controls">
        <input
          type="text"
          placeholder="搜索待办..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="filter-buttons">
          <button
            className={filterType === 'all' ? 'active' : ''}
            onClick={() => setFilterType('all')}
          >
            全部 ({todos.length})
          </button>
          <button
            className={filterType === 'active' ? 'active' : ''}
            onClick={() => setFilterType('active')}
          >
            未完成 ({todos.filter(t => !t.completed).length})
          </button>
          <button
            className={filterType === 'completed' ? 'active' : ''}
            onClick={() => setFilterType('completed')}
          >
            已完成 ({todos.filter(t => t.completed).length})
          </button>
        </div>
      </div>

      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input type="checkbox" checked={todo.completed} readOnly />
            <span>{todo.text}</span>
            {todo.completed && <span className="badge">已完成</span>}
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p className="empty-message">📭 没有找到匹配的待办事项</p>
      )}

      <p className="tip">💡 先过滤数据，再渲染列表</p>
    </div>
  );
}

// ============================================
// 示例 6: 嵌套列表
// ============================================

function NestedList() {
  const categories = [
    {
      id: 1,
      name: '前端开发',
      items: ['React', 'Vue', 'Angular', 'Svelte']
    },
    {
      id: 2,
      name: '后端开发',
      items: ['Node.js', 'Python', 'Java', 'Go']
    },
    {
      id: 3,
      name: '数据库',
      items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis']
    },
  ];

  return (
    <div className="counter-demo">
      <h4>嵌套列表渲染</h4>

      <div className="nested-list">
        {categories.map(category => (
          <div key={category.id} className="category">
            <h5>📁 {category.name}</h5>
            <ul>
              {category.items.map((item, index) => (
                <li key={`${category.id}-${index}`}>
                  📄 {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="tip">💡 嵌套列表的 key 要组合使用父级 ID 和索引</p>
    </div>
  );
}

// ============================================
// 示例 7: 动态列表操作
// ============================================

function DynamicList() {
  const [items, setItems] = useState([
    { id: 1, name: '默认项目 1' },
    { id: 2, name: '默认项目 2' },
  ]);
  const [newItemName, setNewItemName] = useState('');

  // 添加
  const addItem = () => {
    if (!newItemName.trim()) return;
    setItems([
      ...items,
      { id: Date.now(), name: newItemName }
    ]);
    setNewItemName('');
  };

  // 更新
  const updateItem = (id, newName) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, name: newName } : item
    ));
  };

  // 删除
  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="counter-demo">
      <h4>动态列表操作</h4>

      <div className="add-item-form">
        <input
          type="text"
          placeholder="新项目名称"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addItem()}
        />
        <button onClick={addItem}>添加</button>
      </div>

      <ul className="dynamic-list">
        {items.map(item => (
          <li key={item.id}>
            <input
              type="text"
              value={item.name}
              onChange={(e) => updateItem(item.id, e.target.value)}
            />
            <button
              className="delete-btn"
              onClick={() => deleteItem(item.id)}
            >
              删除
            </button>
          </li>
        ))}
      </ul>

      <p className="tip">
        💡 列表操作核心：添加用 [...arr, item]，删除用 filter()，修改用 map()
      </p>
    </div>
  );
}

// ============================================
// 示例 8: 虚拟化列表概念（简化版）
// ============================================

function LargeListDemo() {
  // 模拟大量数据
  const [visibleCount, setVisibleCount] = useState(20);
  const totalItems = 10000;
  const items = Array.from({ length: totalItems }, (_, i) => ({
    id: i,
    name: `项目 ${i + 1}`,
    value: Math.random().toFixed(2)
  }));

  // 只渲染可见的项目（简化版虚拟化）
  const visibleItems = items.slice(0, visibleCount);

  return (
    <div className="counter-demo">
      <h4>大量数据渲染（虚拟化概念）</h4>

      <p>
        总数据：<strong>{totalItems.toLocaleString()}</strong> 条，
        当前渲染：<strong>{visibleCount}</strong> 条
      </p>

      <div className="button-group">
        <button onClick={() => setVisibleCount(Math.min(visibleCount + 20, totalItems))}>
          加载更多
        </button>
        <button onClick={() => setVisibleCount(20)}>
          重置
        </button>
      </div>

      <div className="large-list-container" style={{ maxHeight: '200px', overflow: 'auto' }}>
        {visibleItems.map(item => (
          <div key={item.id} className="list-item">
            <span>{item.name}</span>
            <span className="value">{item.value}</span>
          </div>
        ))}
      </div>

      <p className="tip">
        💡 真实项目中使用 react-window 或 react-virtual 库处理大量数据
      </p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function ListRendering() {
  return (
    <div className="example-container">
      <h2>📋 列表渲染</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础列表渲染</h3>
        <BasicList />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 对象数组渲染</h3>
        <ObjectArray />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 带索引的列表</h3>
        <ListWithIndex />
      </section>

      <section className="demo-section">
        <h3>4️⃣ key 的重要性</h3>
        <KeyImportance />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 过滤和搜索</h3>
        <FilteredList />
      </section>

      <section className="demo-section">
        <h3>6️⃣ 嵌套列表</h3>
        <NestedList />
      </section>

      <section className="demo-section">
        <h3>7️⃣ 动态列表操作</h3>
        <DynamicList />
      </section>

      <section className="demo-section">
        <h3>8️⃣ 大量数据渲染</h3>
        <LargeListDemo />
      </section>

      <section className="demo-section">
        <h3>📌 列表渲染最佳实践</h3>
        <div className="demo-box tips-box">
          <h4>关于 key：</h4>
          <ul>
            <li>✅ key 必须在兄弟元素之间唯一</li>
            <li>✅ 优先使用数据 ID 作为 key</li>
            <li>✅ 静态列表可以用索引，动态列表必须用唯一 ID</li>
            <li>❌ 不要用随机数（Math.random()）作为 key</li>
            <li>❌ 不要在渲染中生成 key（会每次都变）</li>
          </ul>

          <h4>性能优化：</h4>
          <ul>
            <li>✅ 大列表考虑虚拟化（react-window）</li>
            <li>✅ 分页或懒加载减少初始渲染数量</li>
            <li>✅ 过滤和排序在渲染前完成</li>
            <li>❌ 避免在 map() 中创建复杂组件</li>
          </ul>

          <h4>代码组织：</h4>
          <ul>
            <li>✅ 将列表项抽取为独立组件</li>
            <li>✅ 复杂列表逻辑抽取为自定义 Hook</li>
            <li>✅ 保持 map() 内的 JSX 简洁</li>
          </ul>
        </div>
      </section>
    </div>
  );
}