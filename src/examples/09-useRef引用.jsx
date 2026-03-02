/**
 * ========================================
 * 09. useRef - 引用 Hook
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * useRef = 创建一个"引用"，可以：
 * 1. 访问 DOM 元素
 * 2. 保存不会触发重新渲染的可变值
 *
 * 类比后端：
 * - 类似 C/C++ 的指针
 * - 类似 Java 的引用变量
 * - 类似缓存：存储不参与渲染的数据
 *
 * 关键特点：
 * 1. 返回一个可变对象 { current: xxx }
 * 2. 改变 .current 不会触发重新渲染
 * 3. 在组件整个生命周期内保持不变
 *
 * 常见用途：
 * - 访问 DOM 元素（focus、scroll、测量）
 * - 保存定时器 ID
 * - 保存上一次的值
 * - 存储不需要渲染的计算结果
 */

import { useState, useRef, useEffect } from 'react';

// ============================================
// 示例 1: 访问 DOM 元素 - focus
// ============================================

function DomFocus() {
  const inputRef = useRef(null);

  const handleClick = () => {
    // 直接操作 DOM，让 input 获得焦点
    inputRef.current.focus();
    inputRef.current.select(); // 还可以选中文本
  };

  return (
    <div className="counter-demo">
      <h4>访问 DOM - 焦点控制</h4>

      <input
        ref={inputRef}
        type="text"
        placeholder="点击按钮让这里获得焦点"
      />
      <button onClick={handleClick}>聚焦输入框</button>

      <p className="tip">
        💡 ref.current 直接指向 DOM 元素，可以调用原生 DOM 方法
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 访问 DOM 元素 - scroll
// ============================================

function DomScroll() {
  const scrollRef = useRef(null);
  const [messages, setMessages] = useState([
    '消息 1: 欢迎来到聊天室',
    '消息 2: 今天天气不错',
    '消息 3: React 学习中...',
  ]);

  const addMessage = () => {
    const newMessage = `消息 ${messages.length + 1}: 新消息 ${Date.now().toString().slice(-4)}`;
    setMessages([...messages, newMessage]);
  };

  // 添加消息后自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="counter-demo">
      <h4>访问 DOM - 滚动控制</h4>

      <div
        ref={scrollRef}
        className="chat-container"
        style={{
          height: '150px',
          overflow: 'auto',
          border: '1px solid #ddd',
          padding: '10px',
          marginBottom: '10px'
        }}
      >
        {messages.map((msg, i) => (
          <p key={i}>{msg}</p>
        ))}
      </div>

      <button onClick={addMessage}>添加消息（自动滚动到底部）</button>

      <p className="tip">
        💡 使用 ref 控制 DOM 滚动、尺寸测量等
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 访问 DOM 元素 - 测量尺寸
// ============================================

function DomMeasure() {
  const boxRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const measure = () => {
    if (boxRef.current) {
      const { offsetWidth, offsetHeight } = boxRef.current;
      setDimensions({ width: offsetWidth, height: offsetHeight });
    }
  };

  // 监听窗口大小变化
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <div className="counter-demo">
      <h4>访问 DOM - 尺寸测量</h4>

      <div
        ref={boxRef}
        className="measurable-box"
        style={{
          width: '80%',
          height: '100px',
          backgroundColor: '#61dafb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          borderRadius: '8px'
        }}
      >
        拖动窗口改变我的大小
      </div>

      <p>宽度：{dimensions.width}px</p>
      <p>高度：{dimensions.height}px</p>

      <p className="tip">
        💡 使用 ref 获取 DOM 元素的尺寸、位置等信息
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 保存定时器 ID
// ============================================

function TimerRef() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // 保存定时器 ID，避免闭包问题
  const timerRef = useRef(null);

  const start = () => {
    if (isRunning) return;

    setIsRunning(true);

    // 保存定时器 ID 到 ref
    timerRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };

  const stop = () => {
    setIsRunning(false);

    // 使用 ref 中的定时器 ID 清除定时器
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const reset = () => {
    stop();
    setCount(0);
  };

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="counter-demo">
      <h4>保存定时器 ID</h4>

      <div className="timer-display">
        <span className="count">{count}</span> 秒
      </div>

      <div className="button-group">
        <button onClick={start} disabled={isRunning}>开始</button>
        <button onClick={stop} disabled={!isRunning}>暂停</button>
        <button onClick={reset}>重置</button>
      </div>

      <p className="tip">
        💡 ref 可以保存定时器 ID，确保正确清理，避免内存泄漏
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 保存上一次的值
// ============================================

function PreviousValue() {
  const [count, setCount] = useState(0);

  // 用 ref 保存上一次的值
  const prevCountRef = useRef(count);

  // 每次 count 变化后，更新 prevCountRef
  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  return (
    <div className="counter-demo">
      <h4>保存上一次的值</h4>

      <p>当前值：<strong className="count-display">{count}</strong></p>
      <p>上一次的值：<strong>{prevCountRef.current}</strong></p>

      <button onClick={() => setCount(count + 1)}>增加</button>
      <button onClick={() => setCount(0)}>重置</button>

      <p className="tip">
        💡 ref 可以保存上一次的 props 或 state，不触发重新渲染
      </p>
    </div>
  );
}

// ============================================
// 示例 6: ref 转发（ForwardRef）
// ============================================

// 内部组件
const FancyInput = React.forwardRef((props, ref) => (
  <div className="fancy-input-wrapper">
    <input
      ref={ref}
      type="text"
      placeholder="我是被转发的 ref"
      style={{ padding: '8px', fontSize: '16px' }}
    />
    <span>✨</span>
  </div>
));

function RefForwarding() {
  const inputRef = useRef(null);

  return (
    <div className="counter-demo">
      <h4>Ref 转发（ForwardRef）</h4>

      <FancyInput ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>
        聚焦子组件的输入框
      </button>

      <p className="tip">
        💡 forwardRef 可以将 ref 传递给子组件的 DOM 元素
      </p>
    </div>
  );
}

// ============================================
// 示例 7: 多个 ref 的使用
// ============================================

function MultipleRefs() {
  const refs = useRef({});

  const setRef = (key) => (element) => {
    refs.current[key] = element;
  };

  const highlightFirst = () => {
    if (refs.current.first) {
      refs.current.first.style.backgroundColor = '#ffd700';
    }
  };

  const resetStyles = () => {
    Object.values(refs.current).forEach(el => {
      if (el) el.style.backgroundColor = '';
    });
  };

  return (
    <div className="counter-demo">
      <h4>多个 Ref 的管理</h4>

      <div ref={setRef('first')} className="ref-box">第一个盒子</div>
      <div ref={setRef('second')} className="ref-box">第二个盒子</div>
      <div ref={setRef('third')} className="ref-box">第三个盒子</div>

      <div className="button-group">
        <button onClick={highlightFirst}>高亮第一个</button>
        <button onClick={resetStyles}>重置样式</button>
      </div>

      <p className="tip">💡 可以用对象或数组存储多个 ref</p>
    </div>
  );
}

// ============================================
// 示例 8: useRef vs useState
// ============================================

function RefVsState() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);

  const incrementState = () => {
    console.log('触发重新渲染');
    setStateCount(c => c + 1);
  };

  const incrementRef = () => {
    console.log('不触发重新渲染，但值变了');
    refCount.current += 1;
    // 强制显示（只是演示，实际不会这样用）
    console.log('ref 当前值：', refCount.current);
  };

  const forceUpdate = () => {
    setStateCount(c => c);
  };

  return (
    <div className="counter-demo">
      <h4>useRef vs useState</h4>

      <div className="comparison-box">
        <div className="state-example">
          <h5>useState（会触发渲染）</h5>
          <p className="count-display">{stateCount}</p>
          <button onClick={incrementState}>增加（会渲染）</button>
        </div>

        <div className="ref-example">
          <h5>useRef（不触发渲染）</h5>
          <p className="count-display">{refCount.current}</p>
          <button onClick={incrementRef}>增加（不渲染）</button>
        </div>
      </div>

      <button onClick={forceUpdate}>强制刷新（查看 ref 真实值）</button>

      <p className="tip">
        💡 useState 管理渲染状态，useRef 存储不需要渲染的数据
      </p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function UseRefDemo() {
  return (
    <div className="example-container">
      <h2>🎯 useRef - 引用 Hook</h2>

      <section className="demo-section">
        <h3>1️⃣ 访问 DOM - 焦点控制</h3>
        <DomFocus />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 访问 DOM - 滚动控制</h3>
        <DomScroll />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 访问 DOM - 尺寸测量</h3>
        <DomMeasure />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 保存定时器 ID</h3>
        <TimerRef />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 保存上一次的值</h3>
        <PreviousValue />
      </section>

      <section className="demo-section">
        <h3>6️⃣ Ref 转发</h3>
        <RefForwarding />
      </section>

      <section className="demo-section">
        <h3>7️⃣ 多个 Ref 管理</h3>
        <MultipleRefs />
      </section>

      <section className="demo-section">
        <h3>8️⃣ useRef vs useState</h3>
        <RefVsState />
      </section>

      <section className="demo-section">
        <h3>📌 useRef 使用场景总结</h3>
        <div className="demo-box tips-box">
          <h4>应该使用 useRef 的场景：</h4>
          <ul>
            <li>✅ 访问 DOM 元素（focus、scroll、测量）</li>
            <li>✅ 保存定时器 ID、WebSocket 连接等</li>
            <li>✅ 保存上一次的 props/state 值</li>
            <li>✅ 存储不需要触发渲染的数据</li>
            <li>✅ 与第三方 DOM 库集成</li>
          </ul>

          <h4>不应该使用 useRef 的场景：</h4>
          <ul>
            <li>❌ 需要根据值变化触发渲染 → 用 useState</li>
            <li>❌ 需要派生计算状态 → 用 useMemo</li>
          </ul>

          <h4>useRef 的特点：</h4>
          <ul>
            <li>📌 返回 { current: value } 对象</li>
            <li>📌 改变 .current 不会触发重新渲染</li>
            <li>📌 在组件整个生命周期内保持不变</li>
            <li>📌 可以存储任意值（DOM、对象、函数等）</li>
          </ul>
        </div>
      </section>
    </div>
  );
}