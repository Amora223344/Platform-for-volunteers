


import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function VolunteerDashboard() {
  const [points, setPoints] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchPoints = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/user/points");
      setPoints(response.data.points);
    } catch (error) {
      setErrorMsg("تعذر جلب النقاط، حاول لاحقاً");
      console.error("Error fetching points", error);
    }
  };

  useEffect(() => {
    fetchPoints();
  }, []);

  const handleVolunteer = async () => {
    try {
      await axios.post("http://localhost:8000/api/user/volunteer");
      fetchPoints();
    } catch (error) {
      setErrorMsg("حدث خطأ أثناء التطوع، حاول لاحقاً");
      console.error("Error volunteering", error);
    }
  };

  return (
    <div className="container mt-5">
      <h2>لوحة المتطوع</h2>
      <p>شكراً لانضمامك إلى مجتمع المتطوعين! مساهمتك تُحدث فرقًا كبيرًا في حياة الآخرين.</p>
      <img
        src="/images/4.jpeg"
        alt="تطوع - يد مساعدة"
        className="img-fluid rounded mb-3"
        style={{ maxHeight: "250px" }}
      />
      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
      <h5 className="mt-3">
        نقاطك الحالية: <span className="badge bg-success">{points}</span>
      </h5>
      <button onClick={handleVolunteer} className="btn btn-warning mt-3">تطوع الآن</button>
      <Link to="/opportunities" className="btn btn-info mt-3 ms-2">عرض الفرص</Link>
      <section className="mt-4">
        <h4>لماذا تستمر بالتطوع؟</h4>
        <p>
          التطوع ليس فقط خدمة للآخرين، بل هو أيضًا رحلة نمو شخصية وثقافية تعزز من مهاراتك وتفتح آفاق جديدة.
        </p>
        <ul>
          <li>تكتسب خبرات عملية ومهارات اجتماعية.</li>
          <li>تساهم في بناء مجتمع أكثر تلاحماً.</li>
          <li>تشعر بالسعادة والرضا النفسي.</li>
        </ul>
      </section>
    </div>
  );
}

export default VolunteerDashboard;
