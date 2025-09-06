


import React, { useEffect, useState } from "react";

function BlogPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {

    setPosts([
      {
        id: 1,
        title: "أهمية التطوع في بناء المجتمع",
        date: "2025-06-01",
        summary:
          "التطوع هو ركيزة أساسية لتقوية الروابط الاجتماعية ونشر الخير بين الناس...",
      },
      {
        id: 2,
        title: "كيف تختار الفرصة التطوعية المناسبة لك؟",
        date: "2025-05-25",
        summary:
          "اختيار الفرصة التطوعية الملائمة يساعدك على تحقيق أهدافك الشخصية والمجتمعية...",
      },
      {
        id: 3,
        title: "قصص نجاح ملهمة من متطوعين حول العالم",
        date: "2025-05-15",
        summary:
          "تعرف على قصص أشخاص غيروا حياتهم وحياة من حولهم من خلال التطوع...",
      },
    ]);
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">قسم الأخبار والمدونة</h2>
      {posts.length === 0 ? (
        <p>لا توجد مقالات لعرضها حالياً.</p>
      ) : (
        <div className="row">
          {posts.map((post) => (
            <div key={post.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{post.title}</h5>
                  <small className="text-muted mb-2">{post.date}</small>
                  <p className="card-text flex-grow-1">{post.summary}</p>
                  <button className="btn btn-success mt-auto" >
                    اقرأ المزيد
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlogPage;
