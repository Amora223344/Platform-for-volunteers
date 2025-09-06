
import React from "react"; 
import { Link } from "react-router-dom";
export default function OrganizationDashboard() 
 { 
  return( 
  <><div className="container mt-5"><h2>لوحة المؤسسات</h2> 
     <p> مرحباً بك في لوحة التحكم الخاصة بالمؤسسة. من هنا يمكنك إدارة فرص التطوع الخاصة بك والتفاعل مع المتطوعين. </p> 
     <img src="/images/1.jpeg" alt="مؤسسة تطوعية" className="img-fluid rounded mb-3" style={{ maxHeight: "250px" }} /> 
     <Link to="/opportunities" className="btn btn-success m-3">إدارة الفرص التطوعية</Link>
 </div> </>
 ); 
}
