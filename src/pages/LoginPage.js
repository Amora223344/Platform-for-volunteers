


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
    const response = await axios.post("http://127.0.0.1:8000/api/login", { email, password });

      const user = response.data;
      if (user.role === "organization") {
        navigate("/org-dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setErrorMsg("خطأ في بيانات الدخول، حاول مرة أخرى");
      console.error("Login error", error);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">تسجيل الدخول</h2>
      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">البريد الإلكتروني</label>
          <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">كلمة المرور</label>
          <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-success">دخول</button>
      </form>
    </div>
  );
}

export default LoginPage;
