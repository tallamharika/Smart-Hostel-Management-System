import React,{useCallback,useEffect,useState} from "react";
import {FiCalendar,FiArrowRight,FiClock,FiRefreshCw} from "react-icons/fi";
import axiosInstance from "../utils/axiosInstance";
import {dateLabel,money,Field,Dialog,Details,Notice,Loading,Empty,Status} from "../customerUI/CustomerUI";
import "./Bookings.css";

export default function Bookings({onView}){
 const [bookings,setBookings]=useState([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [success,setSuccess]=useState("");
 const [details,setDetails]=useState(null);
 const [extend,setExtend]=useState(null);
 const [date,setDate]=useState("");
 const [saving,setSaving]=useState(false);
 const [modalError,setModalError]=useState("");
 const userId=localStorage.getItem("userId");
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  try{const r=await axiosInstance.get("/customer-bookings/"+userId);setBookings(Array.isArray(r.data)?r.data:[]);}
  catch(e){setError(e.response?.data?.message||"Could not load your bookings.");}
  finally{setLoading(false);}
 },[userId]);
 useEffect(()=>{if(userId)load();},[userId,load]);
 const save=async e=>{
  e.preventDefault();
  if(extend.checkOutDate&&date<=String(extend.checkOutDate).slice(0,10)){setModalError("Choose a date after your current check-out.");return;}
  setSaving(true);setModalError("");
  try{await axiosInstance.put("/customer-bookings/extend/"+extend._id,{checkOutDate:date});setExtend(null);setSuccess("Your booking check-out date was updated.");load();}
  catch(e){setModalError(e.response?.data?.message||"Could not extend this booking.");}
  finally{setSaving(false);}
 };
 return <div className="hqc-page">
  <section className="hqc-page-banner hqc-banner-bookings"><div><h1>Your stays, organised.</h1><p>Review room assignments, booking details and your upcoming check-out dates.</p></div></section>
  <Notice message={success} success/><Notice message={error}/>
  <div className="hqc-section-title"><h2>My bookings {loading?"": "("+bookings.length+")"}</h2><button type="button" className="hqc-text-button" onClick={load} disabled={loading}><FiRefreshCw/> Refresh</button></div>
  {loading?<Loading text="Loading your bookings…"/>:error?null:!bookings.length?<Empty title="No bookings yet" text="Once you book a hostel, your stay details will appear here."><button type="button" className="hqc-button" onClick={()=>onView("hostels")}>Explore hostels <FiArrowRight/></button></Empty>:<div className="hqc-booking-grid">{bookings.map(b=><article key={b._id} className="hqc-booking-card"><div className="hqc-booking-top"><span className="hqc-icon"><FiCalendar/></span><Status value={b.status}/></div><h3>{b.hostelName}</h3><p className="hqc-muted">Room {b.roomNumber||"—"}</p><div className="hqc-dates"><div><small>Check-in</small><strong>{dateLabel(b.moveInDate)}</strong></div><FiArrowRight/><div><small>Check-out</small><strong>{dateLabel(b.checkOutDate)}</strong></div></div><div className="hqc-booking-actions"><button type="button" className="hqc-outline" onClick={()=>setDetails(b)}>View details</button><button type="button" className="hqc-button" onClick={()=>{setExtend(b);setDate("");setModalError("");}}><FiClock/> Extend booking</button></div></article>)}</div>}
  {details&&<Dialog title="Booking details" subtitle={details.hostelName} onClose={()=>setDetails(null)} wide><Details items={[["Name",[details.firstName,details.lastName].filter(Boolean).join(" ")],["Email",details.email],["Phone",details.phone],["College",details.college],["Address",details.address],["Aadhaar",details.aadhaar],["Room",details.roomNumber],["Status",<Status value={details.status}/>],["Check-in",dateLabel(details.moveInDate)],["Check-out",dateLabel(details.checkOutDate)],["Monthly rent",money(details.monthlyRent)],["Security deposit",money(details.securityDeposit)],["Total amount",money(details.totalAmount)]]}/><div className="hqc-form-actions"><button type="button" className="hqc-button" onClick={()=>setDetails(null)}>Done</button></div></Dialog>}
  {extend&&<Dialog title="Extend booking" subtitle={extend.hostelName+" · Room "+(extend.roomNumber||"—")} onClose={()=>!saving&&setExtend(null)}><form onSubmit={save}><p className="hqc-muted">Current check-out: {dateLabel(extend.checkOutDate)}</p><Field label="New check-out date" name="checkOutDate" type="date" required value={date} onChange={e=>setDate(e.target.value)}/><Notice message={modalError}/><div className="hqc-form-actions"><button type="button" className="hqc-outline" disabled={saving} onClick={()=>setExtend(null)}>Cancel</button><button className="hqc-button" disabled={saving} type="submit">{saving?"Updating…":"Update booking"}</button></div></form></Dialog>}
 </div>;
}
