/**
 * ========================================
 * 06. 条件渲染 - 根据条件显示不同内容
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * 条件渲染 = 根据状态决定渲染什么
 *
 * 类比后端：
 * - 类似 Java 的三元运算符：condition ? a : b
 * - 类似 Thymeleaf 的 th:if
 * - 类似 Vue 的 v-if
 * - 类似 SQL 的 CASE WHEN
 *
 * React 中的条件渲染方式：
 * 1. if 语句（在 JSX 外部）
 * 2. 三元运算符 ? :
 * 3. 逻辑与 &&（短路求值）
 * 4. 逻辑或 ||（提供默认值）
 * 5. 提前 return
 */

import { useState } from 'react';

// ============================================
// 示例 1: if 语句条件渲染
// ============================================

function IfStatementRender() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: '张三', role: 'admin' });

  // 在 JSX 外部使用 if 语句
  let greeting;
  if (isLoggedIn) {
    greeting = <h3>欢迎回来，{user.name}！</h3>;
  } else {
    greeting = <h3>请先登录</h3>;
  }

  return (
    <div className="counter-demo">
      <h4>if 语句条件渲染</h4>

      {/* 渲染变量 */}
      {greeting}

      {/* 另一种方式：函数内部判断 */}
      {(() => {
        if (isLoggedIn && user.role === 'admin') {
          return <button className="admin-btn">管理员面板</button>;
        }
        return null;
      })()}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? '退出登录' : '登录'}
      </button>

      <p className="tip">💡 if 语句适合复杂的条件逻辑</p>
    </div>
  );
}

// ============================================
// 示例 2: 三元运算符
// ============================================

function TernaryOperator() {
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [data, setData] = useState(null);

  const fetchData = () => {
    setIsLoading(true);
    setHasError(false);

    // 模拟数据获取
    setTimeout(() => {
      if (Math.random() > 0.3) {
        setData(['项目1', '项目2', '项目3']);
        setHasError(false);
      } else {
        setHasError(true);
        setData(null);
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="counter-demo">
      <h4>三元运算符 ? : （最常用）</h4>

      <button onClick={fetchData}>获取数据</button>

      {/* 三元运算符：条件 ? 真值 : 假值 */}
      <div className="render-result">
        {isLoading ? (
          <p className="loading">⏳ 加载中...</p>
        ) : hasError ? (
          <p className="error">❌ 加载失败，请重试</p>
        ) : data ? (
          <ul>
            {data.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        ) : (
          <p className="empty">📭 暂无数据，点击按钮获取</p>
        )}
      </div>

      <p className="tip">💡 三元运算符适合简单的二选一场景</p>
    </div>
  );
}

// ============================================
// 示例 3: 逻辑与 &&（短路求值）
// ============================================

function LogicalAnd() {
  const [notifications, setNotifications] = useState([
    { id: 1, text: '新消息1', read: false },
    { id: 2, text: '新消息2', read: false },
  ]);
  const [showWarning, setShowWarning] = useState(true);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="counter-demo">
      <h4>逻辑与 &&（条件为真时渲染）</h4>

      {/* notifications.length > 0 && xxx */}
      {/* 只有当左边为 true 时，才渲染右边 */}
      {notifications.length > 0 && (
        <div className="notification-badge">
          🔔 {notifications.length} 条通知
        </div>
      )}

      {/* 显示未读标记 */}
      {unreadCount > 0 && (
        <span className="unread-badge">{unreadCount}</span>
      )}

      {/* 带条件的组件渲染 */}
      {unreadCount > 5 && (
        <button onClick={() => setNotifications([])}>
          清空所有通知
        </button>
      )}

      <div className="toggle-section">
        <label>
          <input
            type="checkbox"
            checked={showWarning}
            onChange={(e) => setShowWarning(e.target.checked)}
          />
          显示警告信息
        </label>

        {/* 只有 showWarning 为 true 时才渲染 */}
        {showWarning && (
          <div className="warning-box">
            ⚠️ 这是一条警告信息（勾选后显示）
          </div>
        )}
      </div>

      <button onClick={() => setNotifications([])}>
        清除通知
      </button>
      <button onClick={() => setNotifications([
        { id: Date.now(), text: '新消息', read: false }
      ])}>
        添加通知
      </button>

      <p className="tip">💡 && 适合"条件为真时才渲染"的场景</p>
    </div>
  );
}

// ============================================
// 示例 4: 逻辑或 ||（提供默认值）
// ============================================

function LogicalOr() {
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('');

  return (
    <div className="counter-demo">
      <h4>逻辑或 ||（提供默认值）</h4>

      <div className="user-profile">
        {/* 如果 avatar 为空，使用默认头像 */}
        <img
          src={avatar || 'https://via.placeholder.com/80'}
          alt="用户头像"
          className="user-avatar"
        />

        {/* 如果 username 为空，显示默认名称 */}
        <h4>{username || '匿名用户'}</h4>

        {/* 如果没有简介，显示默认文案 */}
        <p>{username || '这位用户很懒，什么都没写'}</p>
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="输入用户名"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <p className="tip">💡 || 适合提供默认值的场景</p>
    </div>
  );
}

// ============================================
// 示例 5: 提前 return
// ============================================

function EarlyReturn() {
  const [view, setView] = useState('home'); // home, profile, settings
  const [isLoading, setIsLoading] = useState(false);

  // 提前 return：不满足条件就提前退出
  if (isLoading) {
    return <div className="loading-page">⏳ 加载中...</div>;
  }

  // 根据视图返回不同内容
  if (view === 'home') {
    return (
      <div className="counter-demo">
        <h4>提前 return 模式</h4>
        <p>🏠 首页内容</p>
        <button onClick={() => setView('profile')}>去个人资料</button>
        <button onClick={() => setView('settings')}>去设置</button>
        <button onClick={() => setIsLoading(true)}>模拟加载</button>
        <p className="tip">💡 提前 return 让代码更清晰</p>
      </div>
    );
  }

  if (view === 'profile') {
    return (
      <div className="counter-demo">
        <h4>个人资料页</h4>
        <p>👤 这里是个人资料</p>
        <button onClick={() => setView('home')}>返回首页</button>
      </div>
    );
  }

  // 默认返回设置页
  return (
    <div className="counter-demo">
      <h4>设置页</h4>
      <p>⚙️ 这里是设置</p>
      <button onClick={() => setView('home')}>返回首页</button>
    </div>
  );
}

// ============================================
// 示例 6: 复杂条件渲染（组合使用）
// ============================================

function ComplexConditions() {
  const [user, setUser] = useState({
    isLoggedIn: false,
    role: null, // null, 'guest', 'user', 'admin', 'superadmin'
    permissions: []
  });

  const loginAs = (role) => {
    setUser({
      isLoggedIn: true,
      role,
      permissions: role === 'admin' || role === 'superadmin'
        ? ['read', 'write', 'delete']
        : ['read']
    });
  };

  const logout = () => {
    setUser({ isLoggedIn: false, role: null, permissions: [] });
  };

  return (
    <div className="counter-demo">
      <h4>复杂条件渲染（多种方式组合）</h4>

      <div className="demo-actions">
        {!user.isLoggedIn ? (
          <>
            <button onClick={() => loginAs('user')}>普通用户登录</button>
            <button onClick={() => loginAs('admin')}>管理员登录</button>
            <button onClick={() => loginAs('superadmin')}>超管登录</button>
          </>
        ) : (
          <button onClick={logout}>退出登录</button>
        )}
      </div>

      {/* 根据用户状态显示不同内容 */}
      <div className="user-dashboard">
        {!user.isLoggedIn ? (
          <div className="guest-view">
            <h5>👋 游客视图</h5>
            <p>请登录以查看更多内容</p>
          </div>
        ) : (
          <>
            <h5>🎉 欢迎，{user.role}</h5>

            {/* 根据角色显示不同功能 */}
            {user.role === 'superadmin' && (
              <div className="role-badge superadmin">👑 超级管理员</div>
            )}
            {user.role === 'admin' && user.role !== 'superadmin' && (
              <div className="role-badge admin">🛡️ 管理员</div>
            )}
            {user.role === 'user' && (
              <div className="role-badge user">👤 普通用户</div>
            )}

            {/* 权限按钮 */}
            <div className="permissions">
              {user.permissions.includes('read') && (
                <button>📖 阅读</button>
              )}
              {user.permissions.includes('write') && (
                <button>✏️ 编辑</button>
              )}
              {user.permissions.includes('delete') && (
                <button className="danger">🗑️ 删除</button>
              )}
            </div>
          </>
        )}
      </div>

      <p className="tip">💡 复杂场景可以组合使用多种条件渲染方式</p>
    </div>
  );
}

// ============================================
// 示例 7: 防止渲染 null/undefined
// ============================================

function NullSafety() {
  const [items, setItems] = useState([1, 2, 3]);
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="counter-demo">
      <h4>防止渲染 null/undefined</h4>

      <div className="item-selector">
        {items.map(item => (
          <button
            key={item}
            onClick={() => setSelectedItem(item)}
            className={selectedItem === item ? 'active' : ''}
          >
            项目 {item}
          </button>
        ))}
      </div>

      {/* 方式 1：可选链 + 空值合并 */}
      <p>选中项目：<strong>{selectedItem ?? '未选择'}</strong></p>

      {/* 方式 2：条件渲染 */}
      {selectedItem !== null && (
        <p>你选择了项目 {selectedItem}</p>
      )}

      {/* 方式 3：三元运算符 */}
      <div>
        {selectedItem ? (
          <span className="selected">✅ 已选择</span>
        ) : (
          <span className="unselected">❌ 未选择</span>
        )}
      </div>

      <button onClick={() => setItems([...items, items.length + 1])}>
        添加项目
      </button>

      <p className="tip">💡 使用 ?? 运算符提供默认值</p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function ConditionalRendering() {
  return (
    <div className="example-container">
      <h2>🔀 条件渲染</h2>

      <section className="demo-section">
        <h3>1️⃣ if 语句</h3>
        <IfStatementRender />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 三元运算符 ? : </h3>
        <TernaryOperator />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 逻辑与 &&</h3>
        <LogicalAnd />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 逻辑或 || （默认值）</h3>
        <LogicalOr />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 提前 return</h3>
        <EarlyReturn />
      </section>

      <section className="demo-section">
        <h3>6️⃣ 复杂条件组合</h3>
        <ComplexConditions />
      </section>

      <section className="demo-section">
        <h3>7️⃣ null 安全</h3>
        <NullSafety />
      </section>

      <section className="demo-section">
        <h3>📌 条件渲染最佳实践</h3>
        <div className="demo-box tips-box">
          <ul>
            <li>✅ 简单条件用三元运算符 <code>condition ? a : b</code></li>
            <li>✅ "为真才渲染"用逻辑与 <code>{'condition && <Component />'}</code></li>
            <li>✅ 复杂逻辑用 if 语句或提前 return</li>
            <li>✅ 提供默认值用 ?? 或 ||</li>
            <li>✅ 将条件逻辑抽取成单独的组件</li>
            <li>❌ 避免嵌套过深（超过 3 层考虑重构）</li>
            <li>❌ 不要在 JSX 中写复杂的逻辑表达式</li>
          </ul>

          <h4>选择指南：</h4>
          <table className="guide-table">
            <thead>
              <tr>
                <th>场景</th>
                <th>推荐方式</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>二选一（显示 A 或 B）</td>
                <td>三元运算符 ? :</td>
              </tr>
              <tr>
                <td>为真时才显示</td>
                <td>逻辑与 &&</td>
              </tr>
              <tr>
                <td>复杂多分支</td>
                <td>if/else 或 提前 return</td>
              </tr>
              <tr>
                <td>提供默认值</td>
                <td>?? 或 ||</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}