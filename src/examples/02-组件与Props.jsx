/**
 * ========================================
 * 02. 组件与 Props - React 的基本单元
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * 组件 (Component) = 可复用的 UI 单元，就像后端的：
 * - 函数/方法：接收输入（Props），返回输出（JSX）
 * - 类/模块：封装了状态和逻辑
 *
 * Props (Properties) = 组件的输入参数，就像：
 * - 函数参数
 * - 方法传参
 * - 配置对象
 *
 * 组件类型：
 * 1. 函数组件（推荐）：现代 React 的标准写法
 * 2. 类组件（旧式）：了解即可，新项目不推荐
 */

import { useState } from 'react';

// ============================================
// 示例 1: 基础 Props 传递
// ============================================

/**
 * 用户卡片组件 - 接收 props 参数
 * @param {Object} props - 组件属性对象
 * @param {string} props.name - 用户名
 * @param {number} props.age - 年龄
 * @param {string} props.avatar - 头像 URL
 */
function UserCard(props) {
  // props 是只读的（immutable），就像函数参数
  // ❌ 不要这样写：props.name = '新名字' 会报错

  return (
    <div className="user-card">
      <img src={props.avatar} alt={props.name} className="user-avatar" />
      <div className="user-info">
        <h4>{props.name}</h4>
        <p>{props.age} 岁</p>
      </div>
    </div>
  );
}

// ============================================
// 示例 2: 解构 Props（推荐写法）
// ============================================

/**
 * 产品卡片组件 - 使用解构语法
 * 更简洁，直接看到需要哪些 props
 */
function ProductCard({ title, price, inStock, tags = [] }) {
  // 默认值：tags = [] 表示如果没有传就用空数组

  return (
    <div className={`product-card ${inStock ? 'in-stock' : 'out-stock'}`}>
      <h4>{title}</h4>
      <p className="price">¥{price.toFixed(2)}</p>
      <p className="stock">
        {inStock ? '✅ 有货' : '❌ 缺货'}
      </p>
      {tags.length > 0 && (
        <div className="tags">
          {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
      )}
    </div>
  );
}

// ============================================
// 示例 3: children 特殊 Prop
// ============================================

/**
 * 容器组件 - children 是特殊 prop
 * 类似于 Vue 的 slot，或 HTML 的标签内容
 */
function CardContainer({ title, children, footer }) {
  return (
    <div className="card-container">
      <div className="card-header">{title}</div>
      <div className="card-body">
        {/* children 是开始和结束标签之间的内容 */}
        {children}
      </div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

// ============================================
// 示例 4: Props 验证（使用 TypeScript 更佳）
// ============================================

/**
 * 评分组件 - 展示如何处理可选 props
 */
function Rating({ value = 0, max = 5, showLabel = true }) {
  // 计算星星百分比
  const percentage = (value / max) * 100;

  return (
    <div className="rating">
      <div className="stars-filled" style={{ width: `${percentage}%` }}>
        {'★'.repeat(max)}
      </div>
      <div className="stars-empty">
        {'★'.repeat(max)}
      </div>
      {showLabel && <span className="rating-label">{value}/{max}</span>}
    </div>
  );
}

// ============================================
// 主组件 - 演示所有用法
// ============================================

export default function ComponentsAndProps() {
  // 本地状态，用于动态演示
  const [userName] = useState('李四');

  return (
    <div className="example-container">
      <h2>🧩 组件与 Props</h2>

      {/* 1. 基础 Props 传递 */}
      <section className="demo-section">
        <h3>1️⃣ 基础 Props 传递</h3>
        <div className="demo-box">
          {/* 传递字符串：用引号 */}
          {/* 传递数字/布尔值：用 {} */}
          <UserCard
            name="王五"
            age={25}
            avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
          />
          <UserCard
            name={userName}
            age={30}
            avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka"
          />
        </div>
        <p className="tip">
          💡 Props 类似函数参数，是只读的。父组件传值，子组件接收。
        </p>
      </section>

      {/* 2. 解构 Props + 默认值 */}
      <section className="demo-section">
        <h3>2️⃣ 解构 Props + 默认值</h3>
        <div className="demo-box">
          <ProductCard
            title="机械键盘"
            price={299.99}
            inStock={true}
            tags={["办公", "游戏"]}
          />
          <ProductCard
            title="无线鼠标"
            price={89.5}
            inStock={false}
            tags={["办公"]}
          />
          {/* tags 没传，使用默认值 [] */}
          <ProductCard
            title="USB 转换器"
            price={19.9}
            inStock={true}
          />
        </div>
      </section>

      {/* 3. children 特殊 Prop */}
      <section className="demo-section">
        <h3>3️⃣ children 特殊 Prop（类似 slot）</h3>
        <div className="demo-box">
          <CardContainer
            title="欢迎信息"
            footer={<button>了解更多</button>}
          >
            <p>这是通过 children 传入的内容</p>
            <p>可以放任意 JSX：文字、标签、组件...</p>
          </CardContainer>

          <CardContainer title="嵌套示例">
            <UserCard
              name="嵌套用户"
              age={20}
              avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Test"
            />
          </CardContainer>
        </div>
      </section>

      {/* 4. 动态 Props */}
      <section className="demo-section">
        <h3>4️⃣ 动态 Props 传递（展开运算符）</h3>
        <div className="demo-box">
          {/* 使用展开运算符 ... 传递对象的所有属性 */}
          {[
            { title: "iPhone", price: 5999, inStock: true },
            { title: "iPad", price: 3999, inStock: false }
          ].map(product => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>
        <p className="tip">
          💡 <code>{' {...product} '}</code> 相当于 <code>{'title={product.title} price={product.price}...'}</code>
        </p>
      </section>

      {/* 5. 组件组合 */}
      <section className="demo-section">
        <h3>5️⃣ 组件组合（Composition）</h3>
        <div className="demo-box">
          <CardContainer
            title="商品评价"
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>有用 123</span>
                <span>回复 45</span>
              </div>
            }
          >
            <Rating value={4} max={5} />
            <p style={{ marginTop: '10px' }}>
              这个商品非常好用，性价比很高！
            </p>
          </CardContainer>
        </div>
      </section>

      {/* 6. Props 最佳实践 */}
      <section className="demo-section">
        <h3>📌 Props 最佳实践</h3>
        <div className="demo-box tips-box">
          <ul>
            <li>✅ Props 是只读的，子组件不能修改</li>
            <li>✅ 使用解构语法，清晰声明需要的 props</li>
            <li>✅ 给 props 设置合理的默认值</li>
            <li>✅ Props 名要有意义，避免 data、info 等模糊名称</li>
            <li>✅ 复杂对象考虑传递 ID，让子组件自己去获取数据</li>
            <li>❌ 避免传递过多 props（考虑拆分组件或使用 context）</li>
          </ul>
        </div>
      </section>
    </div>
  );
}