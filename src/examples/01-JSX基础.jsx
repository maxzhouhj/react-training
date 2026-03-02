/**
 * ========================================
 * 01. JSX 基础 - React 的模板语法
 * ========================================
 *
 * 【后端程序员理解指南】
 * JSX = JavaScript + XML（HTML）
 * 就像你在写 HTML，但实际上是在写 JavaScript
 *
 * 关键点：
 * 1. className 代替 class（class 是 JS 保留字）
 * 2. 属性名用 camelCase（如 onClick，不是 onclick）
 * 3. 单标签必须自闭合（如 <img />，不是 <img>）
 * 4. {} 内写 JavaScript 表达式
 * 5. /* * / 用来写注释（只能在 JSX 内部）
 * 6. Fragment (<></> 或 <Fragment>) 用于包裹多个元素
 */

export default function JsxBasic() {
  // === 变量与表达式 ===
  const name = "张三";
  const age = 28;
  const isOnline = true;
  const user = { role: "管理员", level: 5 };

  return (
    <div className="example-container">
      <h2>📝 JSX 基础语法</h2>

      {/* 1. 变量插值：用 {} 包裹变量 */}
      <section className="demo-section">
        <h3>1️⃣ 变量插值（类似模板字符串 `${}`）</h3>
        <div className="demo-box">
          <p>姓名：<strong>{name}</strong></p>
          <p>年龄：<strong>{age}</strong></p>
          <p>状态：<span className={isOnline ? "online" : "offline"}>
            {isOnline ? "在线" : "离线"}
          </span></p>
          <p>角色：{user.role}（等级 {user.level}）</p>
        </div>
      </section>

      {/* 2. 属性绑定：属性值也用 {} */}
      <section className="demo-section">
        <h3>2️⃣ 属性绑定</h3>
        <div className="demo-box">
          <img
            src="https://via.placeholder.com/100"
            alt="示例图片"
            className="avatar"
          />
          <input
            type="text"
            placeholder="请输入用户名"
            disabled={false}  // 布尔值可以直接写，不用 {}
          />
          <button disabled={false}>可点击</button>
          <button disabled={true}>禁用按钮</button>
        </div>
      </section>

      {/* 3. JavaScript 表达式计算 */}
      <section className="demo-section">
        <h3>3️⃣ 表达式计算（支持任意 JS 表达式）</h3>
        <div className="demo-box">
          <p>明年年龄：{age + 1} 岁</p>
          <p>双倍年龄：{age * 2} 岁</p>
          <p>三元运算：{age >= 18 ? "已成年" : "未成年"}</p>
          <p>函数调用：{name.toUpperCase()}</p>
          <p>数组方法：{["苹果", "香蕉", "橙子"].join("、")}</p>
        </div>
      </section>

      {/* 4. 样式绑定 */}
      <section className="demo-section">
        <h3>4️⃣ 样式绑定</h3>
        <div className="demo-box">
          {/* 内联样式：对象形式，属性名用 camelCase */}
          <div style={{
            backgroundColor: '#61dafb',
            color: 'white',
            padding: '10px',
            borderRadius: '8px',
            fontSize: '16px'
          }}>
            内联样式示例
          </div>

          {/* 动态 class */}
          <div className={`status-box ${isOnline ? 'active' : 'inactive'}`}>
            动态 className：当前状态 {isOnline ? '激活' : '未激活'}
          </div>
        </div>
      </section>

      {/* 5. 渲染特殊值 */}
      <section className="demo-section">
        <h3>5️⃣ 特殊值处理</h3>
        <div className="demo-box">
          <p>布尔值 false 不渲染：{false}</p>
          <p>布尔值 true 不渲染：{true}</p>
          <p>null 不渲染：{null}</p>
          <p>undefined 不渲染：{undefined}</p>
          <p>数字 0 会渲染：{0}</p>
          <p>空字符串会渲染：{""}(空的)</p>
        </div>
        <p className="tip">💡 提示：利用这个特性可以做条件渲染</p>
      </section>

      {/* 6. Fragment - 包裹多个元素但不产生额外 DOM */}
      <section className="demo-section">
        <h3>6️⃣ Fragment（片段）</h3>
        <div className="demo-box">
          {/* 相当于 Vue 的 <template> */}
          <>
            <p>这段文字</p>
            <p>和这段文字</p>
            <p>被 Fragment 包裹，但不会产生额外 div</p>
          </>
        </div>
      </section>
    </div>
  );
}