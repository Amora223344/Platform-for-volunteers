


import React, { useEffect, useState } from "react";
import axios from "axios";

function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/opportunities");
        setOpportunities(response.data);
      } catch (error) {
        setErrorMsg("تعذر جلب الفرص، حاول لاحقاً");
        console.error("Error fetching opportunities", error);
      }
    };
    fetchOpportunities();
  }, []);

  return (
    <div className="container mt-5">
      <h2>الفرص التطوعية المتاحة</h2>
      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
      {opportunities.length === 0 && !errorMsg && <p>لا توجد فرص حالياً.</p>}
      <div className="row">
        {opportunities.map((opp) => (
          <div key={opp.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img
                src={opp.image ||"1.jpeg"}
                className="card-img-top"
                alt={opp.title}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{opp.title}</h5>
                <p className="card-text">{opp.description}</p>
              </div>
              <div className="card-footer">
                <small className="text-muted">الموقع: {opp.location}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OpportunitiesPage; 

