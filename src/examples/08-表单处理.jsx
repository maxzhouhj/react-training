/**
 * ========================================
 * 08. 表单处理 - 用户输入处理
 * ========================================
 *
 * 【后端程序员理解指南】
 *
 * 表单处理 = 管理用户输入的交互状态
 *
 * 类比后端：
 * - 类似 Spring 的 @ModelAttribute 绑定
 * - 类似表单验证注解（@NotNull、@Size）
 * - 类似 DTO 对象封装请求参数
 *
 * 两种方式：
 * 1. 受控组件（推荐）：React 状态管理输入值
 * 2. 非受控组件：使用 DOM 引用获取输入值
 */

import { useState, useRef, useEffect } from 'react';

// ============================================
// 示例 1: 受控组件 - 单个输入
// ============================================

function ControlledInput() {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="counter-demo">
      <h4>受控组件 - 单个输入</h4>

      <input
        type="text"
        value={value}  // React 状态控制
        onChange={handleChange}  // 更新状态
        placeholder="输入内容..."
      />

      <div className="input-preview">
        <p>输入值：<strong>{value || '(空)'}</strong></p>
        <p>长度：{value.length} 字符</p>
      </div>

      <p className="tip">
        💡 受控组件：value 由 state 控制，是 React 推荐的方式
      </p>
    </div>
  );
}

// ============================================
// 示例 2: 受控组件 - 表单
// ============================================

function ControlledForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    age: '',
    gender: '',
    hobbies: [],
    country: 'china',
    agreement: false
  });

  const [errors, setErrors] = useState({});

  // 通用输入处理
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' || type === 'radio' ? checked : value
    }));

    // 清除该字段的错误
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // 多选框处理
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      hobbies: checked
        ? [...prev.hobbies, value]
        : prev.hobbies.filter(h => h !== value)
    }));
  };

  // 表单验证
  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = '用户名不能为空';
    } else if (formData.username.length < 3) {
      newErrors.username = '用户名至少 3 个字符';
    }

    if (!formData.email.trim()) {
      newErrors.email = '邮箱不能为空';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '邮箱格式不正确';
    }

    if (!formData.age) {
      newErrors.age = '请选择年龄';
    }

    if (!formData.agreement) {
      newErrors.agreement = '请同意用户协议';
    }

    return newErrors;
  };

  // 表单提交
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log('提交的表单数据：', formData);
    alert('表单提交成功！\n' + JSON.stringify(formData, null, 2));
  };

  // 重置表单
  const handleReset = () => {
    setFormData({
      username: '',
      email: '',
      age: '',
      gender: '',
      hobbies: [],
      country: 'china',
      agreement: false
    });
    setErrors({});
  };

  return (
    <div className="counter-demo">
      <h4>受控组件 - 完整表单</h4>

      <form onSubmit={handleSubmit} className="complete-form">
        {/* 文本输入 */}
        <div className="form-group">
          <label>用户名：</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={errors.username ? 'error' : ''}
          />
          {errors.username && <span className="error-message">{errors.username}</span>}
        </div>

        {/* 邮箱输入 */}
        <div className="form-group">
          <label>邮箱：</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        {/* 数字输入 */}
        <div className="form-group">
          <label>年龄：</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            min="1"
            max="120"
          />
          {errors.age && <span className="error-message">{errors.age}</span>}
        </div>

        {/* 单选按钮 */}
        <div className="form-group">
          <label>性别：</label>
          <label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={formData.gender === 'male'}
              onChange={handleChange}
            />
            男
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="female"
              checked={formData.gender === 'female'}
              onChange={handleChange}
            />
            女
          </label>
        </div>

        {/* 多选框 */}
        <div className="form-group">
          <label>爱好：</label>
          {['reading', 'gaming', 'sports', 'music'].map(hobby => (
            <label key={hobby}>
              <input
                type="checkbox"
                value={hobby}
                checked={formData.hobbies.includes(hobby)}
                onChange={handleCheckboxChange}
              />
              {hobby === 'reading' ? '阅读' :
               hobby === 'gaming' ? '游戏' :
               hobby === 'sports' ? '运动' : '音乐'}
            </label>
          ))}
        </div>

        {/* 下拉选择 */}
        <div className="form-group">
          <label>国家/地区：</label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
          >
            <option value="china">中国</option>
            <option value="usa">美国</option>
            <option value="japan">日本</option>
            <option value="other">其他</option>
          </select>
        </div>

        {/* 文本域 */}
        <div className="form-group">
          <label>个人简介：</label>
          <textarea
            name="bio"
            value={formData.bio || ''}
            onChange={handleChange}
            rows="3"
            placeholder="介绍一下自己..."
          />
        </div>

        {/* 协议复选框 */}
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="agreement"
              checked={formData.agreement}
              onChange={handleChange}
            />
            我同意用户协议
          </label>
          {errors.agreement && <span className="error-message">{errors.agreement}</span>}
        </div>

        {/* 按钮 */}
        <div className="form-actions">
          <button type="submit">提交</button>
          <button type="button" onClick={handleReset}>重置</button>
        </div>
      </form>

      <div className="form-data-preview">
        <h5>表单数据（实时）：</h5>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

// ============================================
// 示例 3: 非受控组件 - useRef
// ============================================

function UncontrolledForm() {
  // 使用 useRef 创建 DOM 引用
  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 直接从 DOM 获取值
    const data = {
      username: usernameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value
    };

    console.log('非受控表单数据：', data);
    alert('提交成功！\n' + JSON.stringify(data, null, 2));

    // 重置表单
    usernameRef.current.value = '';
    emailRef.current.value = '';
    passwordRef.current.value = '';
  };

  return (
    <div className="counter-demo">
      <h4>非受控组件（useRef）</h4>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>用户名：</label>
          <input
            type="text"
            ref={usernameRef}  // 绑定 ref
            defaultValue="默认值"  // 非 value
          />
        </div>

        <div className="form-group">
          <label>邮箱：</label>
          <input
            type="email"
            ref={emailRef}
          />
        </div>

        <div className="form-group">
          <label>密码：</label>
          <input
            type="password"
            ref={passwordRef}
          />
        </div>

        <button type="submit">提交</button>
      </form>

      <p className="tip">
        💡 非受控组件：使用 ref 直接访问 DOM 值，适合简单表单
      </p>
    </div>
  );
}

// ============================================
// 示例 4: 表单元素类型全覆盖
// ============================================

function AllInputTypes() {
  const [formData, setFormData] = useState({
    text: '',
    password: '',
    number: 0,
    date: '',
    color: '#000000',
    range: 50,
    url: '',
    tel: '',
    search: ''
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' || type === 'range' ? Number(value) : value
    }));
  };

  return (
    <div className="counter-demo">
      <h4>各种输入类型</h4>

      <div className="all-inputs">
        <div className="form-group">
          <label>文本 (text)：</label>
          <input type="text" name="text" value={formData.text} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>密码 (password)：</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>数字 (number)：</label>
          <input type="number" name="number" value={formData.number} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>日期 (date)：</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>颜色 (color)：</label>
          <input type="color" name="color" value={formData.color} onChange={handleChange} />
          <span className="color-preview" style={{ backgroundColor: formData.color }}></span>
        </div>

        <div className="form-group">
          <label>滑块 (range)：</label>
          <input type="range" name="range" min="0" max="100" value={formData.range} onChange={handleChange} />
          <span>{formData.range}</span>
        </div>

        <div className="form-group">
          <label>URL (url)：</label>
          <input type="url" name="url" value={formData.url} onChange={handleChange} placeholder="https://" />
        </div>

        <div className="form-group">
          <label>电话 (tel)：</label>
          <input type="tel" name="tel" value={formData.tel} onChange={handleChange} placeholder="手机号" />
        </div>

        <div className="form-group">
          <label>搜索 (search)：</label>
          <input type="search" name="search" value={formData.search} onChange={handleChange} />
        </div>
      </div>

      <div className="input-preview">
        <h5>当前值：</h5>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}

// ============================================
// 示例 5: 自定义表单 Hook
// ============================================

// 自定义 Hook：管理表单状态
function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // 实时验证
    if (validate && touched[name]) {
      const newErrors = validate({ ...values, [name]: value });
      setErrors(newErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));

    if (validate) {
      const newErrors = validate(values);
      setErrors(newErrors);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return { values, errors, touched, handleChange, handleBlur, reset, setValues };
}

// 使用自定义 Hook 的表单组件
function CustomHookForm() {
  const initialValues = {
    username: '',
    email: '',
    password: ''
  };

  const validate = (values) => {
    const errors = {};
    if (!values.username) errors.username = '用户名不能为空';
    if (!values.email) errors.email = '邮箱不能为空';
    if (!values.password) errors.password = '密码不能为空';
    if (values.password && values.password.length < 6) {
      errors.password = '密码至少 6 位';
    }
    return errors;
  };

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    reset
  } = useForm(initialValues, validate);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      alert('请修正表单错误');
      return;
    }
    console.log('提交：', values);
    alert('提交成功！');
  };

  const getFieldProps = (fieldName) => ({
    name: fieldName,
    value: values[fieldName],
    onChange: handleChange,
    onBlur: handleBlur
  });

  return (
    <div className="counter-demo">
      <h4>自定义表单 Hook</h4>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>用户名：</label>
          <input
            type="text"
            {...getFieldProps('username')}
            className={touched.username && errors.username ? 'error' : ''}
          />
          {touched.username && errors.username && (
            <span className="error-message">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label>邮箱：</label>
          <input
            type="email"
            {...getFieldProps('email')}
            className={touched.email && errors.email ? 'error' : ''}
          />
          {touched.email && errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label>密码：</label>
          <input
            type="password"
            {...getFieldProps('password')}
            className={touched.password && errors.password ? 'error' : ''}
          />
          {touched.password && errors.password && (
            <span className="error-message">{errors.password}</span>
          )}
        </div>

        <div className="form-actions">
          <button type="submit">提交</button>
          <button type="button" onClick={reset}>重置</button>
        </div>
      </form>

      <p className="tip">💡 自定义 Hook 可以复用表单逻辑</p>
    </div>
  );
}

// ============================================
// 主组件
// ============================================

export default function FormHandling() {
  return (
    <div className="example-container">
      <h2>📝 表单处理</h2>

      <section className="demo-section">
        <h3>1️⃣ 受控组件 - 单个输入</h3>
        <ControlledInput />
      </section>

      <section className="demo-section">
        <h3>2️⃣ 受控组件 - 完整表单</h3>
        <ControlledForm />
      </section>

      <section className="demo-section">
        <h3>3️⃣ 非受控组件（useRef）</h3>
        <UncontrolledForm />
      </section>

      <section className="demo-section">
        <h3>4️⃣ 各种输入类型</h3>
        <AllInputTypes />
      </section>

      <section className="demo-section">
        <h3>5️⃣ 自定义表单 Hook</h3>
        <CustomHookForm />
      </section>

      <section className="demo-section">
        <h3>📌 表单处理最佳实践</h3>
        <div className="demo-box tips-box">
          <h4>受控 vs 非受控：</h4>
          <ul>
            <li>✅ 受控组件：适合大多数场景，便于验证和状态管理</li>
            <li>✅ 非受控组件：适合简单表单或集成第三方库</li>
          </ul>

          <h4>表单验证：</h4>
          <ul>
            <li>✅ 实时验证：onInput/onChange 时验证</li>
            <li>✅ 失焦验证：onBlur 时验证</li>
            <li>✅ 提交验证：onSubmit 时最终验证</li>
            <li>✅ 使用表单库：react-hook-form、Formik</li>
          </ul>

          <h4>性能优化：</h4>
          <ul>
            <li>✅ 大表单考虑使用 useReducer 管理状态</li>
            <li>✅ 防抖输入验证，减少验证次数</li>
            <li>✅ 抽取通用表单逻辑为自定义 Hook</li>
          </ul>

          <h4>推荐表单库：</h4>
          <ul>
            <li><strong>react-hook-form</strong> - 性能最好，API 简洁</li>
            <li><strong>Formik</strong> - 功能全面，文档完善</li>
            <li><strong>React Hook Form + Zod</strong> - 类型安全验证</li>
          </ul>
        </div>
      </section>
    </div>
  );
}