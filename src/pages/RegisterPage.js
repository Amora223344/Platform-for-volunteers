


import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await axios.post("http://localhost:8000/api/register", data);
      alert("تم التسجيل بنجاح");
      navigate("/login");
    } catch (error) {
      alert("خطأ في التسجيل");
    }
  };

  return (
    <div className="container mt-5">
      <h2>إنشاء حساب جديد</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label>الاسم الكامل</label>
          <input className="form-control" {...register("name", { required: true })} />
          {errors.name && <small className="text-danger">الاسم مطلوب</small>}
        </div>
        <div className="mb-3">
          <label>البريد الإلكتروني</label>
          <input
            type="email"
            className="form-control"
            {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
          />
          {errors.email && <small className="text-danger">البريد الإلكتروني غير صالح</small>}
        </div>
        <div className="mb-3">
          <label>كلمة المرور</label>
          <input
            type="password"
            className="form-control"
            {...register("password", { required: true, minLength: 6 })}
          />
          {errors.password && <small className="text-danger">كلمة المرور يجب أن تكون 6 أحرف على الأقل</small>}
        </div>
        <button className="btn btn-success" type="submit">إنشاء حساب</button>
      </form>
    </div>
  );
}

export default RegisterPage;
