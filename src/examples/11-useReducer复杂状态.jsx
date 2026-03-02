/**
 * ========================================
 * 11. useReducer - 复杂状态管理
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * useReducer = Redux 的简化版，适合管理复杂状态逻辑
 *
 * 类比后端：
 * - 类似 Redux：状态 + action + reducer 模式
 * - 类似状态机：当前状态 + 事件 = 下一个状态
 * - 类似命令模式：发送命令，改变状态
 *
 * 核心概念：
 * 1. state - 当前状态
 * 2. action - 描述要做什么（对象，通常有 type 属性）
 * 3. reducer - 纯函数，根据 state 和 action 返回新 state
 *
 * 什么时候用 useReducer 而不是 useState：
 * - 状态逻辑复杂（多个子值）
 * - 下个状态依赖前一个状态
 * - 需要优化性能（可以派生 action）
 */

import { useReducer, useState } from 'react';

// ============================================
// 示例 1: 基础用法 - 计数器
// ============================================

function BasicReducer() {
  // 定义 reducer 函数
  // reducer(state, action) => newState
  const reducer = (state, action) => {
    switch (action.type) {
      case 'increment':
        return { count: state.count + 1 };
      case 'decrement':
        return { count: state.count - 1 };
      case 'incrementBy':
        return { count: state.count + action.payload };
      case 'reset':
        return { count: 0 };
      default:
        throw new Error(`Unknown action: ${action.type}`);
    }
  };

  // useReducer 返回 [state, dispatch]
  // dispatch：发送 action，触发状态更新
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="counter-demo">
      <h4>基础 useReducer - 计数器</h4>

      <p className="count-display">计数：{state.count}</p>

      <div className="button-group">
        {/* dispatch(action) - 发送 action 对象 */}
        <button onClick={() => dispatch({ type: 'decrement' })}>
          -1
        </button>
        <button onClick={() => dispatch({ type: 'reset' })}>
          重置
        </button>
        <button onClick={() => dispatch({ type: 'increment' })}>
          +1
        </button>
        <button onClick={() => dispatch({ type: 'incrementBy', payload: 5 })}>
          +5
        </button>
      </div>

      <p className="tip">
        💡 reducer 是纯函数，根据 action.type 决定如何更新状态
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 复杂状态 - Todo List
// ============================================

// Action 类型常量（避免拼写错误）
const TODO_ACTIONS = {
  ADD: 'ADD_TODO',
  TOGGLE: 'TOGGLE_TODO',
  DELETE: 'DELETE_TODO',
  EDIT: 'EDIT_TODO',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
  SET_FILTER: 'SET_FILTER'
};

// 初始状态
const initialTodoState = {
  todos: [
    { id: 1, text: '学习 React', completed: false },
    { id: 2, text: '写代码', completed: true },
  ],
  filter: 'all' // all, active, completed
};

// Todo Reducer
function todoReducer(state, action) {
  switch (action.type) {
    case TODO_ACTIONS.ADD:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload.text,
            completed: false
          }
        ]
      };

    case TODO_ACTIONS.TOGGLE:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };

    case TODO_ACTIONS.DELETE:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload.id)
      };

    case TODO_ACTIONS.EDIT:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, text: action.payload.text }
            : todo
        )
      };

    case TODO_ACTIONS.CLEAR_COMPLETED:
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };

    case TODO_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload.filter
      };

    default:
      return state;
  }
}

function TodoApp() {
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const [inputValue, setInputValue] = useState('');

  // 计算属性：根据 filter 过滤 todos
  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: state.todos.length,
    active: state.todos.filter(t => !t.completed).length,
    completed: state.todos.filter(t => t.completed).length
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch({ type: TODO_ACTIONS.ADD, payload: { text: inputValue } });
      setInputValue('');
    }
  };

  return (
    <div className="counter-demo">
      <h4>复杂状态 - Todo 应用</h4>

      {/* 添加 Todo 表单 */}
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="添加新的待办事项..."
        />
        <button type="submit">添加</button>
      </form>

      {/* 过滤器 */}
      <div className="todo-filters">
        {['all', 'active', 'completed'].map(filter => (
          <button
            key={filter}
            onClick={() => dispatch({ type: TODO_ACTIONS.SET_FILTER, payload: { filter } })}
            className={state.filter === filter ? 'active' : ''}
          >
            {filter === 'all' ? '全部' : filter === 'active' ? '未完成' : '已完成'}
            ({filter === 'all' ? stats.total : filter === 'active' ? stats.active : stats.completed})
          </button>
        ))}
        {stats.completed > 0 && (
          <button onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_COMPLETED })}>
            清除已完成
          </button>
        )}
      </div>

      {/* Todo 列表 */}
      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: TODO_ACTIONS.TOGGLE, payload: { id: todo.id } })}
            />
            <span>{todo.text}</span>
            <button
              className="delete-btn"
              onClick={() => dispatch({ type: TODO_ACTIONS.DELETE, payload: { id: todo.id } })}
            >
              删除
            </button>
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p className="empty-message">
          {state.filter === 'active' ? '🎉 没有待办事项！' :
           state.filter === 'completed' ? '还没有完成的待办' :
           '📝 添加一个待办事项开始吧！'}
        </p>
      )}

      <p className="tip">
        💡 useReducer 让状态更新逻辑集中管理，更容易维护
      </p>
    </div>
  );
}

// ============================================
// 示例 3: 表单状态管理
// ============================================

const FORM_ACTIONS = {
  SET_VALUE: 'SET_VALUE',
  SET_ERROR: 'SET_ERROR',
  SET_TOUCHED: 'SET_TOUCHED',
  RESET: 'RESET',
  SET_ERRORS: 'SET_ERRORS'
};

function createFormReducer(initialValues, validationRules) {
  return function formReducer(state, action) {
    switch (action.type) {
      case FORM_ACTIONS.SET_VALUE:
        return {
          ...state,
          values: { ...state.values, [action.field]: action.value }
        };

      case FORM_ACTIONS.SET_ERROR:
        return {
          ...state,
          errors: { ...state.errors, [action.field]: action.error }
        };

      case FORM_ACTIONS.SET_TOUCHED:
        return {
          ...state,
          touched: { ...state.touched, [action.field]: true }
        };

      case FORM_ACTIONS.SET_ERRORS:
        return {
          ...state,
          errors: action.errors
        };

      case FORM_ACTIONS.RESET:
        return {
          values: { ...initialValues },
          errors: {},
          touched: {}
        };

      default:
        return state;
    }
  };
}

function FormWithReducer() {
  const initialValues = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  const validationRules = {
    username: (value) => value.length < 3 ? '用户名至少3个字符' : '',
    email: (value) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '邮箱格式不正确' : '',
    password: (value) => value.length < 6 ? '密码至少6个字符' : '',
    confirmPassword: (value, allValues) => value !== allValues.password ? '两次密码不一致' : ''
  };

  const reducer = createFormReducer(initialValues, validationRules);

  const [formState, dispatch] = useReducer(reducer, {
    values: { ...initialValues },
    errors: {},
    touched: {}
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: FORM_ACTIONS.SET_VALUE, field: name, value });

    // 实时验证
    if (validationRules[name]) {
      const error = validationRules[name](value, formState.values);
      dispatch({ type: FORM_ACTIONS.SET_ERROR, field: name, error });
    }
  };

  const handleBlur = (e) => {
    dispatch({ type: FORM_ACTIONS.SET_TOUCHED, field: e.target.name });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 验证所有字段
    const errors = {};
    Object.entries(validationRules).forEach(([field, validator]) => {
      const error = validator(formState.values[field], formState.values);
      if (error) errors[field] = error;
    });

    dispatch({ type: FORM_ACTIONS.SET_ERRORS, errors });

    if (Object.keys(errors).length === 0) {
      console.log('提交表单：', formState.values);
      alert('表单提交成功！');
    }
  };

  const getFieldProps = (fieldName) => ({
    name: fieldName,
    value: formState.values[fieldName],
    onChange: handleChange,
    onBlur: handleBlur
  });

  return (
    <div className="counter-demo">
      <h4>表单状态管理 - useReducer</h4>

      <form onSubmit={handleSubmit} className="complete-form">
        <div className="form-group">
          <label>用户名：</label>
          <input
            type="text"
            {...getFieldProps('username')}
            className={formState.touched.username && formState.errors.username ? 'error' : ''}
          />
          {formState.touched.username && formState.errors.username && (
            <span className="error-message">{formState.errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label>邮箱：</label>
          <input
            type="email"
            {...getFieldProps('email')}
            className={formState.touched.email && formState.errors.email ? 'error' : ''}
          />
          {formState.touched.email && formState.errors.email && (
            <span className="error-message">{formState.errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label>密码：</label>
          <input
            type="password"
            {...getFieldProps('password')}
            className={formState.touched.password && formState.errors.password ? 'error' : ''}
          />
          {formState.touched.password && formState.errors.password && (
            <span className="error-message">{formState.errors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label>确认密码：</label>
          <input
            type="password"
            {...getFieldProps('confirmPassword')}
            className={formState.touched.confirmPassword && formState.errors.confirmPassword ? 'error' : ''}
          />
          {formState.touched.confirmPassword && formState.errors.confirmPassword && (
            <span className="error-message">{formState.errors.confirmPassword}</span>
          )}
        </div>

        <div className="form-actions">
          <button type="submit">提交</button>
          <button type="button" onClick={() => dispatch({ type: FORM_ACTIONS.RESET })}>
            重置
          </button>
        </div>
      </form>

      <p className="tip">💡 useReducer 适合管理复杂的表单状态和验证逻辑</p>
    </div>
  );
}

// ============================================
// 示例 4: useReducer + useContext（全局状态）
// ============================================

import { createContext } from 'react';

// Action 类型
const CART_ACTIONS = {
  ADD: 'ADD_TO_CART',
  REMOVE: 'REMOVE_FROM_CART',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR: 'CLEAR_CART'
};

// Cart Context
const CartContext = createContext();

// Cart Reducer
function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD:
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };

    case CART_ACTIONS.REMOVE:
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload.id)
      };

    case CART_ACTIONS.UPDATE_QUANTITY:
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0)
      };

    case CART_ACTIONS.CLEAR:
      return { items: [] };

    default:
      return state;
  }
}

// Cart Provider
function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, { items: [] });

  // 计算总价
  const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const cartValue = {
    cart,
    dispatch,
    total,
    itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
  };

  return (
    <CartContext.Provider value={cartValue}>
      {children}
    </CartContext.Provider>
  );
}

// 购物车应用
function ShoppingCartApp() {
  const products = [
    { id: 1, name: '机械键盘', price: 299 },
    { id: 2, name: '无线鼠标', price: 89 },
    { id: 3, name: '显示器', price: 1299 },
    { id: 4, name: '耳机', price: 199 },
  ];

  return (
    <div className="counter-demo">
      <h4>useReducer + useContext - 购物车</h4>

      <CartProvider>
        <ShopContent products={products} />
      </CartProvider>

      <p className="tip">💡 useReducer + useContext = 简易版 Redux</p>
    </div>
  );
}

function ShopContent({ products }) {
  const { cart, dispatch, total, itemCount } = useContext(CartContext);

  return (
    <>
      {/* 商品列表 */}
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h5>{product.name}</h5>
            <p className="price">¥{product.price}</p>
            <button onClick={() => dispatch({ type: CART_ACTIONS.ADD, payload: product })}>
              加入购物车
            </button>
          </div>
        ))}
      </div>

      {/* 购物车 */}
      <div className="cart-section">
        <h5>🛒 购物车 ({itemCount} 件)</h5>

        {cart.items.length === 0 ? (
          <p>购物车是空的</p>
        ) : (
          <>
            {cart.items.map(item => (
              <div key={item.id} className="cart-item">
                <span>{item.name}</span>
                <div className="cart-controls">
                  <button
                    onClick={() => dispatch({
                      type: CART_ACTIONS.UPDATE_QUANTITY,
                      payload: { id: item.id, quantity: item.quantity - 1 }
                    })}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => dispatch({
                      type: CART_ACTIONS.UPDATE_QUANTITY,
                      payload: { id: item.id, quantity: item.quantity + 1 }
                    })}
                  >
                    +
                  </button>
                </div>
                <span>¥{item.price * item.quantity}</span>
                <button
                  className="delete-btn"
                  onClick={() => dispatch({ type: CART_ACTIONS.REMOVE, payload: { id: item.id } })}
                >
                  删除
                </button>
              </div>
            ))}
            <div className="cart-total">
              <strong>总计：¥{total}</strong>
              <button className="checkout-btn">结算</button>
              <button onClick={() => dispatch({ type: CART_ACTIONS.CLEAR })}>
                清空购物车
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

// ============================================
// 示例 5: 惰性初始化
// ============================================

function LazyInitReducer() {
  // init 函数只在初始渲染时执行
  const init = (initialState) => {
    return {
      count: initialState.count,
      timestamp: Date.now()
    };
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case 'increment':
        return { ...state, count: state.count + 1 };
      case 'decrement':
        return { ...state, count: state.count - 1 };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, { count: 0 }, init);

  return (
    <div className="counter-demo">
      <h4>惰性初始化</h4>

      <p>计数：{state.count}</p>
      <p>初始化时间：{new Date(state.timestamp).toLocaleTimeString()}</p>

      <div className="button-group">
        <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
        <button onClick={() => dispatch({ type: 'decrement' })}>-1</button>
      </div>

      <p className="tip">
        💡 useReducer(reducer, initialArg, init) - init 函数只在初始化时执行
      </p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function UseReducerDemo() {
  return (
    <div className="example-container">
      <h2>🔄 useReducer - 复杂状态管理</h2>

      <section className="demo-section">
        <h3>1️⃣ 基础用法 - 计数器</h3>
        <BasicReducer />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 复杂状态 - Todo 应用</h3>
        <TodoApp />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 表单状态管理</h3>
        <FormWithReducer />
      </section>

      <section className="demo-section">
        <h3>4️⃣ useReducer + useContext（全局状态）</h3>
        <ShoppingCartApp />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 惰性初始化</h3>
        <LazyInitReducer />
      </section>

      <section className="demo-section">
        <h3>📌 useState vs useReducer</h3>
        <div className="demo-box tips-box">
          <h4>何时使用 useState：</h4>
          <ul>
            <li>✅ 简单的独立状态（字符串、数字、布尔值）</li>
            <li>✅ 状态更新逻辑简单</li>
            <li>✅ 状态之间没有关联</li>
          </ul>

          <h4>何时使用 useReducer：</h4>
          <ul>
            <li>✅ 复杂的状态对象（多个相关字段）</li>
            <li>✅ 下一个状态依赖前一个状态</li>
            <li>✅ 状态更新逻辑复杂，多种更新方式</li>
            <li>✅ 需要优化性能（可以派生 dispatch）</li>
            <li>✅ 想要可预测的状态更新（类似 Redux）</li>
          </ul>

          <h4>useReducer 优点：</h4>
          <ul>
            <li>📌 状态更新逻辑集中，易于维护</li>
            <li>📌 易于测试（reducer 是纯函数）</li>
            <li>📌 方便追踪状态变化（action 都是对象）</li>
            <li>📌 配合 useContext 可实现全局状态管理</li>
          </ul>

          <h4>代码模式对比：</h4>
          <pre>{`
// useState - 简单直接
const [count, setCount] = useState(0);
setCount(count + 1);

// useReducer - 结构化更新
const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: 'INCREMENT' });
dispatch({ type: 'INCREMENT_BY', payload: 5 });
          `}</pre>
        </div>
      </section>
    </div>
  );
}
