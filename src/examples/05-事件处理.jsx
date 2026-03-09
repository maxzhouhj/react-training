/**
 * ========================================
 * 05. 事件处理 - 用户交互
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * React 事件处理 vs 原生 DOM 事件：
 * - 命名：camelCase（onClick）不是 lowercase（onclick）
 * - 传递函数：{handleClick} 不是字符串 {"handleClick()"}
 * - 默认行为：用 e.preventDefault() 而不是 return false
 *
 * React 事件是合成的（SyntheticEvent）：
 * - 跨浏览器兼容
 * - 与原生事件接口相同
 * - 性能更好（事件委托）
 *
 * 类比后端：
 * - 类似 Controller 的方法：@PostMapping("/submit")
 * - 事件监听器：观察者模式
 */

import { useState } from 'react';

// ============================================
// 示例 1: 基础事件处理
// ============================================

function BasicEvents() {
  const [message, setMessage] = useState('');

  // 事件处理器函数
  const handleClick = () => {
    setMessage('按钮被点击了！');
  };

  const handleDoubleClick = () => {
    setMessage('双击了！');
  };

  const handleMouseOver = () => {
    setMessage('鼠标悬停了');
  };

  return (
    <div className="counter-demo">
      <h4>基础鼠标事件</h4>
      <div className="button-group">
        <button onClick={handleClick}>点击我</button>
        <button onDoubleClick={handleDoubleClick}>双击我</button>
        <button onMouseOver={handleMouseOver}>悬停我</button>
      </div>
      {message && <p className="event-message">{message}</p>}
      <p className="tip">💡 onClick 传入函数引用，不要加 ()</p>
    </div>
  );
}

// ============================================
// 示例 2: 内联事件处理
// ============================================

function InlineEvents() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-demo">
      <h4>内联事件处理</h4>
      {/* 方式 1：箭头函数 */}
      <button onClick={() => setCount(count + 1)}>
        箭头函数：+1
      </button>

      {/* 方式 2：直接传函数 */}
      <button onClick={() => setCount(count + 10)}>
        +10
      </button>

      {/* 方式 3：带参数的箭头函数 */}
      <button onClick={() => alert(`当前计数：${count}`)}>
        显示当前值
      </button>

      {/* ❌ 错误示例：会立即执行 */}
      {/* <button onClick={alert('错误！')}>错误示例</button> */}

      <p>计数：{count}</p>
      <p className="tip">
        💡 <code>{'onClick={handler} 不是 onClick={handler()}'}</code>
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 事件对象
// ============================================

function EventObject() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [keyInfo, setKeyInfo] = useState('');

  // 鼠标移动事件
  const handleMouseMove = (e) => {
    // e 是 SyntheticEvent 对象
    setMousePos({
      x: e.clientX,
      y: e.clientY
    });
  };

  // 键盘事件
  const handleKeyDown = (e) => {
    // 常用属性
    setKeyInfo(`按键：${e.key} | 代码：${e.code} | 是否按住Shift：${e.shiftKey}`);
  };

  // 获取输入值
  const handleInputChange = (e) => {
    const value = e.target.value;  // 获取输入值
    const name = e.target.name;    // 获取字段名
    console.log(`${name}: ${value}`);
  };

  return (
    <div className="counter-demo">
      <h4>事件对象</h4>

      <div
        onMouseMove={handleMouseMove}
        className="mouse-area"
      >
        <p>鼠标位置：X={mousePos.x}, Y={mousePos.y}</p>
        <p>（在此区域移动鼠标）</p>
      </div>

      <input
        type="text"
        placeholder="按任意键..."
        onKeyDown={handleKeyDown}
      />
      {keyInfo && <p className="event-message">{keyInfo}</p>}

      <input
        type="text"
        name="username"
        placeholder="输入用户名（查看控制台）"
        onChange={handleInputChange}
      />

      <p className="tip">
        💡 事件对象 e 包含：target（目标元素）、clientX/Y（坐标）、key（按键）等
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 表单事件
// ============================================

function FormEvents() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: '',
    subscribe: false
  });

  // 通用输入处理
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // 表单提交
  const handleSubmit = (e) => {
    e.preventDefault(); // 阻止默认提交行为
    console.log('表单数据：', formData);
    alert(`提交：${JSON.stringify(formData, null, 2)}`);
  };

  // 重置表单
  const handleReset = () => {
    setFormData({ username: '', email: '', bio: '', subscribe: false });
  };

  return (
    <div className="counter-demo">
      <h4>表单事件</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>用户名：</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>邮箱：</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>简介：</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
            />
            订阅更新
          </label>
        </div>

        <div className="button-group">
          <button type="submit">提交</button>
          <button type="button" onClick={handleReset}>重置</button>
        </div>
      </form>

      <div className="form-preview">
        <h5>表单数据预览：</h5>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

// ============================================
// 示例 5: 事件传播（冒泡与捕获）
// ============================================

function EventPropagation() {
  const [logs, setLogs] = useState([]);

  const addLog = (message) => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), message }]);
  };

  // 事件冒泡：从内到外
  const handleInnerClick = (e) => {
    e.stopPropagation(); // 停止冒泡
    addLog('🔵 内层点击（阻止了冒泡）');
  };

  const handleOuterClick = () => {
    addLog('🔴 外层点击');
  };

  return (
    <div className="counter-demo">
      <h4>事件传播（冒泡）</h4>

      {/* 外层 div */}
      <div
        className="outer-box"
        onClick={handleOuterClick}
      >
        <p>外层区域</p>

        {/* 内层 div */}
        <div className="inner-box" onClick={handleInnerClick}>
          内层区域（点击不会触发外层）
        </div>
      </div>

      <div className="event-logs">
        <h5>事件日志：</h5>
        {logs.map((log, i) => (
          <p key={i}>
            <small>[{log.time}]</small> {log.message}
          </p>
        ))}
      </div>

      <p className="tip">
        💡 e.stopPropagation() 阻止事件冒泡，e.preventDefault() 阻止默认行为
      </p>
    </div>
  );
}

// ============================================
// 示例 6: 自定义事件参数传递
// ============================================

function CustomEventParams() {
  const [selectedColor, setSelectedColor] = useState('');

  // 通过高阶函数传递参数
  const handleColorSelect = (color) => () => {
    setSelectedColor(color);
  };

  // 使用 data 属性
  const handleButtonClick = (e) => {
    const color = e.target.dataset.color;
    setSelectedColor(color);
  };

  const colors = [
    { name: '红色', value: '#ff4444' },
    { name: '绿色', value: '#44ff44' },
    { name: '蓝色', value: '#4444ff' },
  ];

  return (
    <div className="counter-demo">
      <h4>传递自定义参数</h4>

      <div className="color-section">
        <h5>方式 1：高阶函数</h5>
        <div className="button-group">
          {colors.map(color => (
            <button
              key={color.value}
              onClick={handleColorSelect(color.value)}
              style={{ backgroundColor: color.value }}
            >
              {color.name}
            </button>
          ))}
        </div>
      </div>

      <div className="color-section">
        <h5>方式 2：data 属性</h5>
        <div className="button-group">
          {colors.map(color => (
            <button
              key={color.value}
              data-color={color.value}
              onClick={handleButtonClick}
              style={{ backgroundColor: color.value }}
            >
              {color.name}
            </button>
          ))}
        </div>
      </div>

      {selectedColor && (
        <div className="selected-color">
          <p>已选择：</p>
          <div
            className="color-preview"
            style={{ backgroundColor: selectedColor }}
          >
            {selectedColor}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function EventHandling() {
  return (
    <div className="example-container">
      <h2>🖱️ 事件处理</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础事件</h3>
        <BasicEvents />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 内联事件处理</h3>
        <InlineEvents />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 事件对象</h3>
        <EventObject />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 表单事件</h3>
        <FormEvents />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 事件传播</h3>
        <EventPropagation />
      </section>

      <section className="demo-section">
        <h3>6️⃣ 传递自定义参数</h3>
        <CustomEventParams />
      </section>

      <section className="demo-section">
        <h3>📌 常用事件列表</h3>
        <div className="demo-box tips-box">
          <h4>鼠标事件</h4>
          <ul>
            <li>onClick - 点击</li>
            <li>onDoubleClick - 双击</li>
            <li>onMouseEnter / onMouseLeave - 进入/离开（不冒泡）</li>
            <li>onMouseOver / onMouseOut - 悬停/离开（冒泡）</li>
          </ul>

          <h4>键盘事件</h4>
          <ul>
            <li>onKeyDown - 按下按键</li>
            <li>onKeyUp - 松开按键</li>
            <li>onKeyPress - 按下字符键（已废弃）</li>
          </ul>

          <h4>表单事件</h4>
          <ul>
            <li>onChange - 值变化</li>
            <li>onSubmit - 表单提交</li>
            <li>onInput - 输入内容</li>
            <li>onFocus / onBlur - 获得失去焦点</li>
          </ul>

          <h4>其他事件</h4>
          <ul>
            <li>onScroll - 滚动</li>
            <li>onLoad / onError - 加载成功/失败</li>
            <li>onCut / onCopy / onPaste - 剪切板</li>
          </ul>
        </div>
      </section>
    </div>
  );
}