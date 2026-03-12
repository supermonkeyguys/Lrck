import { useState } from "react";
import { css } from "styled-system/css";
import { useNavigate } from "react-router-dom";
import request from "@/lib/request";
import { useUserStore } from "@/stores";

// 定义接口，约束请求/响应类型（TypeScript 必做）
interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload extends LoginPayload {
  name: string;
}

interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { setToken, setUser } = useUserStore();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 表单状态
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // 客户端输入验证（提前拦截无效请求）
  const validateInput = (): boolean => {
    setError("");
    // 注册时验证姓名
    if (!isLogin && !name.trim()) {
      setError("姓名不能为空");
      return false;
    }
    // 邮箱格式验证
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(email)) {
      setError("请输入有效的邮箱地址");
      return false;
    }
    // 密码长度验证
    if (password.length < 6) {
      setError("密码长度不能少于6位");
      return false;
    }
    return true;
  };

  // 核心：处理表单提交（发起请求）
  const handleSubmit = async (e: React.FormEvent) => {
    // 1. 阻止浏览器默认的表单提交（避免页面刷新！！！）
    e.preventDefault();

    // 2. 清空之前的错误，标记加载中
    setError("");
    setLoading(true);

    // 3. 客户端验证，不通过则直接返回
    if (!validateInput()) {
      setLoading(false);
      return;
    }

    try {
      // 4. 确定请求地址和参数
      const url = isLogin ? "/auth/login" : "/auth/register";
      const payload = isLogin 
        ? { email, password } as LoginPayload 
        : { email, password, name } as RegisterPayload;

      // 5. 发起 POST 请求（核心步骤）
      // request.post<响应类型>(请求地址, 请求体)
      const res = await request.post<any, AuthResponse>(url, payload);

      // 6. 请求成功：保存 token 和用户信息
      setToken(res.token);
      setUser(res.user);
      // 也可以存到 localStorage，防止页面刷新丢失
      localStorage.setItem("token", res.token);

      // 7. 跳转到首页
      navigate("/home", { replace: true });
    } catch (err: any) {
      // 8. 请求失败：显示错误信息（关键：不要 throw new Error！！！）
      setError(
        err.response?.data?.message || // 后端返回的错误信息
        "网络异常，请稍后重试"       // 兜底提示
      );
    } finally {
      // 9. 无论成功/失败，结束加载状态
      setLoading(false);
    }
  };

  // 页面渲染部分（和之前一致，仅确保切换按钮加了 type="button"）
  return (
    <div className={css({ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" })}>
      <div className={css({ width: "360px", padding: "32px", boxShadow: "lg", borderRadius: "8px" })}>
        <h2>{isLogin ? "登录" : "注册"}</h2>
        
        {/* 错误提示 */}
        {error && <div style={{ color: "red", margin: "10px 0" }}>{error}</div>}

        {/* 表单 */}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="姓名"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: "8px", margin: "8px 0" }}
            />
          )}
          <input
            type="email"
            placeholder="邮箱"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "8px 0" }}
          />
          <input
            type="password"
            placeholder="密码"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "8px 0" }}
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            style={{ width: "100%", padding: "8px", margin: "8px 0", backgroundColor: "#1677ff", color: "white", border: "none", borderRadius: "4px" }}
          >
            {loading ? "提交中..." : isLogin ? "登录" : "注册"}
          </button>
        </form>

        {/* 切换登录/注册（关键：type="button" 避免触发表单提交） */}
        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          style={{ background: "none", border: "none", color: "#1677ff", marginTop: "10px" }}
        >
          {isLogin ? "没有账号？去注册" : "已有账号？去登录"}
        </button>
      </div>
    </div>
  );
}