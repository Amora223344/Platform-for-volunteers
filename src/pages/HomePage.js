import React from "react";
import { Link } from "react-router-dom";
import Carousel from 'react-bootstrap/Carousel';

function HomePage() {
  return (
    <div className="container mt-4">

      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/images/2.jpeg"
            alt="فرصة تطوعية 1"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>ساهم في خدمة مجتمعك</h3>
            <p>فرص تطوعية متنوعة بانتظارك</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/images/3.jpeg"
            alt="فرصة تطوعية 2"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>كن جزءاً من التغيير</h3>
            <p>انضم إلى فرق التطوع وساعد في بناء مستقبل أفضل</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/images/5.jpeg"
            alt="فرصة تطوعية 3"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>تطوع وساعد الناس</h3>
            <p>معاً نبني مجتمعاً قوياً ومتعاوناً</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <div className="text-center mt-4">
        <h1 className="mb-4">مرحبًا بك في منصة المتطوعين</h1>
        <p className="lead">منصة إلكترونية لربط المتطوعين بالفرص التطوعية</p>
        <Link to="/login" className="btn btn-primary m-2">تسجيل الدخول</Link>
        <Link to="/register" className="btn btn-outline-primary m-2">إنشاء حساب</Link>
      </div>

    </div>
  );
}

export default HomePage;
