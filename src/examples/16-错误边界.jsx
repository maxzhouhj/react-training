/**
 * ========================================
 * 16. 错误边界 - 捕获组件错误
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * 错误边界 = 捕获组件树中的 JavaScript 错误
 *
 * 类比后端：
 * - 类似 try-catch：捕获异常
 * - 类似全局异常处理器：@ControllerAdvice
 * - 类似熔断器：防止错误扩散
 * - 类似降级策略：错误时显示备用内容
 *
 * 核心概念：
 * 1. 是一个类组件（不能用函数组件）
 * 2. 使用 static getDerivedStateFromError() 捕获错误
 * 3. 使用 componentDidCatch() 记录错误
 * 4. 只能捕获子组件错误，不能捕获自身错误
 *
 * 使用场景：
 * - 防止整个应用崩溃
 * - 提供友好的错误提示
 * - 记录错误日志
 * - 降级显示
 */

import { Component } from 'react';

// ============================================
// 示例 1: 基础错误边界
// ============================================

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // 捕获错误并更新状态
  static getDerivedStateFromError(error) {
    console.error('🚨 ErrorBoundary 捕获到错误：', error);
    return { hasError: true, error };
  }

  // 记录错误信息（可以发送到日志服务）
  componentDidCatch(error, errorInfo) {
    console.error('错误详情：', error, errorInfo);

    // 可以在这里发送错误到监控服务
    // logErrorToService(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // 降级 UI
      return (
        <div className="error-boundary-fallback">
          <h2>😔 出错了</h2>
          <p>抱歉，页面遇到了一些问题</p>
          <details>
            <summary>错误详情（开发模式）</summary>
            <pre>{this.state.error?.toString()}</pre>
          </details>
          <button onClick={() => window.location.reload()}>
            刷新页面
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// 会出错的子组件
function BuggyComponent({ shouldError }) {
  if (shouldError) {
    throw new Error('这是一个故意的错误！');
  }
  return <div className="success-box">✅ 组件正常工作</div>;
}

function BasicErrorBoundary() {
  const [shouldError, setShouldError] = useState(false);

  return (
    <div className="counter-demo">
      <h4>基础错误边界</h4>

      <button onClick={() => setShouldError(!shouldError)}>
        {shouldError ? '恢复正常' : '触发错误'}
      </button>

      <ErrorBoundary>
        <BuggyComponent shouldError={shouldError} />
      </ErrorBoundary>

      <p className="tip">
        💡 错误被捕获，不会导致整个应用崩溃
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 多个错误边界
// ============================================

function Section1() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error('区域 1 出错了！');
  }

  return (
    <div className="error-section">
      <h5>区域 1</h5>
      <p>这是第一个区域</p>
      <button onClick={() => setHasError(true)}>触发错误</button>
    </div>
  );
}

function Section2() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    throw new Error('区域 2 出错了！');
  }

  return (
    <div className="error-section">
      <h5>区域 2</h5>
      <p>这是第二个区域</p>
      <button onClick={() => setHasError(true)}>触发错误</button>
    </div>
  );
}

function MultipleErrorBoundaries() {
  return (
    <div className="counter-demo">
      <h4>多个错误边界</h4>

      <div className="boundaries-container">
        <ErrorBoundary key="boundary1">
          <Section1 />
        </ErrorBoundary>

        <ErrorBoundary key="boundary2">
          <Section2 />
        </ErrorBoundary>
      </div>

      <p className="tip">
        💡 每个错误边界独立捕获错误，一个出错不影响另一个
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 自定义错误页面
// ============================================

class CustomErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      const { fallback, fallbackComponent } = this.props;

      // 使用自定义降级组件
      if (fallbackComponent) {
        return fallbackComponent;
      }

      // 使用自定义降级函数
      if (fallback) {
        return fallback(this.state.error, this.state.errorInfo);
      }

      // 默认降级 UI
      return (
        <div className="custom-error-page">
          <div className="error-content">
            <span className="error-emoji">🤕</span>
            <h2>哎呀，出错了</h2>
            <p>页面遇到了意外问题，我们正在努力修复</p>
            <div className="error-actions">
              <button onClick={() => window.location.reload()}>
                刷新页面
              </button>
              <button onClick={() => this.setState({ hasError: false })}>
                返回上一页
              </button>
            </div>
            {process.env.NODE_ENV === 'development' && (
              <details className="error-details">
                <summary>错误详情（仅开发环境）</summary>
                <pre>{this.state.error?.stack}</pre>
                {this.state.errorInfo && (
                  <pre>{this.state.errorInfo.componentStack}</pre>
                )}
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function CustomFallbackExample() {
  const [shouldError, setShouldError] = useState(false);
  const [count, setCount] = useState(0);

  if (shouldError) {
    throw new Error('这是一个测试错误！');
  }

  const CustomFallback = () => (
    <div className="custom-fallback">
      <h3>⚠️ 自定义错误页面</h3>
      <p>这是自定义的降级 UI</p>
      <button onClick={() => window.location.reload()}>重试</button>
    </div>
  );

  return (
    <div className="counter-demo">
      <h4>自定义错误页面</h4>

      <button onClick={() => setShouldError(true)}>触发错误</button>
      <button onClick={() => setCount(count + 1)}>计数：{count}</button>

      <CustomErrorBoundary fallbackComponent={<CustomFallback />}>
        <div className="normal-content">
          <p>正常内容显示在这里</p>
          <p>计数：{count}</p>
        </div>
      </CustomErrorBoundary>
    </div>
  );
}

// ============================================
// 示例 4: 错误边界 + 重试
// ============================================

class RetryableErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  retry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="retryable-error">
          <h4>⚠️ 加载失败</h4>
          <p>无法加载此内容</p>
          <button onClick={this.retry} className="retry-button">
            🔄 重试
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function DataFetchingComponent() {
  const [shouldFail, setShouldFail] = useState(false);

  // 模拟数据获取
  if (shouldFail) {
    throw new Error('数据获取失败');
  }

  return (
    <div className="data-content">
      <h5>数据内容</h5>
      <p>数据加载成功！</p>
      <button onClick={() => setShouldFail(true)}>模拟失败</button>
    </div>
  );
}

function RetryExample() {
  const [key, setKey] = useState(0);

  return (
    <div className="counter-demo">
      <h4>错误边界 + 重试</h4>

      <div className="retry-demo">
        <button onClick={() => setKey(key + 1)}>重置组件</button>

        <RetryableErrorBoundary key={key}>
          <DataFetchingComponent />
        </RetryableErrorBoundary>
      </div>

      <p className="tip">
        💡 点击"重试"按钮可以重新尝试渲染组件
      </p>
    </div>
  );
}

// ============================================
// 示例 5: 错误边界最佳实践
// ============================================

function SafeImage({ src, alt, fallback }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="image-fallback">
          <span>🖼️</span>
          <p>图片加载失败</p>
        </div>
      }
    >
      <img
        src={src}
        alt={alt}
        onError={(e) => {
          e.target.src = fallback;
        }}
      />
    </ErrorBoundary>
  );
}

function BestPracticesExample() {
  return (
    <div className="counter-demo">
      <h4>错误边界最佳实践</h4>

      <div className="practices-grid">
        <div className="practice-item">
          <h5>1. 顶层错误边界</h5>
          <p>包裹整个应用，防止白屏</p>
        </div>

        <div className="practice-item">
          <h5>2. 组件级错误边界</h5>
          <p>包裹独立的 UI 区域</p>
        </div>

        <div className="practice-item">
          <h5>3. 友好的错误提示</h5>
          <p>提供清晰的错误信息和操作</p>
        </div>

        <div className="practice-item">
          <h5>4. 错误上报</h5>
          <p>将错误发送到监控服务</p>
        </div>
      </div>

      <div className="code-example">
        <h5>典型的错误边界结构：</h5>
        <pre>{`
<ErrorBoundary>
  <Header />
</ErrorBoundary>

<main>
  <ErrorBoundary>
    <Sidebar />
  </ErrorBoundary>

  <ErrorBoundary>
    <Content />
  </ErrorBoundary>
</main>

<ErrorBoundary>
  <Footer />
</ErrorBoundary>
        `}</pre>
      </div>

      <p className="tip">
        💡 将错误边界放置在关键位置，确保局部错误不会影响整个应用
      </p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function ErrorBoundaryDemo() {
  return (
    <div className="example-container">
      <h2>🛡️ 错误边界 - 错误捕获</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础错误边界</h3>
        <BasicErrorBoundary />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 多个错误边界</h3>
        <MultipleErrorBoundaries />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 自定义错误页面</h3>
        <CustomFallbackExample />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 错误边界 + 重试</h3>
        <RetryExample />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 最佳实践</h3>
        <BestPracticesExample />
      </section>

      <section className="demo-section">
        <h3>📌 错误边界注意事项</h3>
        <div className="demo-box tips-box">
          <h4>✅ 错误边界能捕获：</h4>
          <ul>
            <li>组件渲染期间的错误</li>
            <li>生命周期方法中的错误</li>
            <li>构造函数中的错误</li>
            <li>子组件树中的错误</li>
          </ul>

          <h4>❌ 错误边界不能捕获：</h4>
          <ul>
            <li>事件处理器中的错误（需要 try-catch）</li>
            <li>异步代码中的错误（如 setTimeout、Promise）</li>
            <li>服务端渲染（SSR）中的错误</li>
            <li>错误边界自身的错误</li>
          </ul>

          <h4>事件处理器错误处理：</h4>
          <pre>{`
function Button() {
  const handleClick = () => {
    try {
      // 可能出错的代码
      riskyOperation();
    } catch (error) {
      console.error('处理错误：', error);
      // 显示错误提示
      showErrorToast('操作失败，请重试');
    }
  };

  return <button onClick={handleClick}>点击</button>;
}
          `}</pre>

          <h4>异步错误处理：</h4>
          <pre>{`
// 使用 useEffect + try-catch
useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await api.getData();
      setData(data);
    } catch (error) {
      console.error('请求失败：', error);
      setError(error);
    }
  };

  fetchData();
}, []);

// 或使用 .catch()
fetch('/api/data')
  .then(res => res.json())
  .catch(error => {
    console.error('请求失败：', error);
  });
          `}</pre>

          <h4>推荐工具：</h4>
          <ul>
            <li><strong>react-error-boundary</strong> - 开源错误边界库</li>
            <li><strong>Sentry</strong> - 错误监控和上报平台</li>
            <li><strong>Bugsnag</strong> - 错误跟踪服务</li>
          </ul>
        </div>
      </section>
    </div>
  );
}