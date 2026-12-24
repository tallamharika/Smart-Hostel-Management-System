import React,{useState} from "react";
import {useLocation,useNavigate} from "react-router-dom";
import "./CustomerDashboard.css";
import Hostels from "../components/Hostels";
import Bookings from "../components/Bookings";
import FeeTracking from "../components/FeeTracking";
import CustomerWorkspace from "../customerUI/CustomerWorkspace";
import CustomerHome from "../customerUI/CustomerHome";

const views=["dashboard","hostels","bookings","feetracking"];
export default function CustomerDashboard({setIsLoggedIn,setRole}){
 const location=useLocation();
 const navigate=useNavigate();
 const [view,setView]=useState(()=>views.includes(location.state?.view)?location.state.view:"dashboard");
 const changeView=next=>next==="profile"?navigate("/profile"):setView(next);
 return <CustomerWorkspace view={view} onView={changeView} setIsLoggedIn={setIsLoggedIn} setRole={setRole}>
  {name=><>
   {view==="dashboard"&&<CustomerHome name={name} onView={changeView}/>}
   {view==="hostels"&&<Hostels onView={changeView}/>}
   {view==="bookings"&&<Bookings onView={changeView}/>}
   {view==="feetracking"&&<FeeTracking/>}
  </>}
 </CustomerWorkspace>;
}
