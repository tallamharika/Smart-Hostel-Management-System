import React,{useEffect,useRef,useState} from "react";
import {FiArrowRight,FiCalendar,FiCreditCard,FiUser,FiPlay,FiPause,FiCheckCircle,FiClock,FiRefreshCw} from "react-icons/fi";
import {FaBuilding} from "react-icons/fa";
import axiosInstance from "../utils/axiosInstance";
import {money} from "./CustomerUI";

function WelcomeVideo(){
 const ref=useRef(null);
 const [playing,setPlaying]=useState(false);
 useEffect(()=>{
  const v=ref.current;
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  if(!media.matches)v.play().catch(()=>{});
  const stop=e=>{if(e.matches)v.pause();};
  media.addEventListener?.("change",stop);
  return()=>media.removeEventListener?.("change",stop);
 },[]);
 const toggle=()=>ref.current.paused?ref.current.play().catch(()=>{}):ref.current.pause();
 return <div className="hqc-hero-media">
  <video ref={ref} muted loop playsInline preload="metadata" poster="/customer-media/dormitory.jpg" aria-label="A motion montage of hostel living spaces" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}><source src="/customer-media/customer-motion.mp4" type="video/mp4"/></video>
  <div className="hqc-video-shade"/>
  <div className="hqc-video-caption"><span>Hostel life</span><button type="button" className="hqc-video-toggle" onClick={toggle} aria-label={playing?"Pause hostel video":"Play hostel video"}>{playing?<FiPause/>:<FiPlay/>}</button></div>
 </div>;
}
export default function CustomerHome({name,onView}){
 const [stats,setStats]=useState({bookings:null,paid:null,pending:null});
 const [loading,setLoading]=useState(true);
 const [revision,setRevision]=useState(0);
 const userId=localStorage.getItem("userId");
 useEffect(()=>{
  let active=true;setLoading(true);
  Promise.allSettled([axiosInstance.get("/customer-bookings/"+userId),axiosInstance.get("/customer/fees/"+userId)]).then(([b,f])=>{
    if(!active)return;
    setStats({bookings:b.status==="fulfilled"&&Array.isArray(b.value.data)?b.value.data.length:null,paid:f.status==="fulfilled"?f.value.data.totalPaid:null,pending:f.status==="fulfilled"?f.value.data.pending:null});setLoading(false);
  });
  return()=>{active=false;};
 },[userId,revision]);
 const tiles=[
  {title:"My bookings",value:stats.bookings??"—",icon:FiCalendar,view:"bookings",theme:"blue"},
  {title:"Total paid",value:money(stats.paid),icon:FiCheckCircle,view:"feetracking",theme:"green"},
  {title:"Pending dues",value:money(stats.pending),icon:FiClock,view:"feetracking",theme:"amber"},
 ];
 const actions=[
  {title:"Find a hostel",desc:"Browse available rooms and make your next booking.",img:"/customer-media/dormitory.jpg",icon:FaBuilding,view:"hostels"},
  {title:"Manage your stay",desc:"Check booking details and extend your stay.",img:"/customer-media/bunks.jpg",icon:FiCalendar,view:"bookings"},
  {title:"Your account",desc:"Update personal details and emergency contacts.",img:"/customer-media/room.jpg",icon:FiUser,view:"profile"}
 ];
 return <div className="hqc-page">
  <section className="hqc-hero">
   <div className="hqc-hero-copy"><span className="hqc-hero-kicker"><span/> YOUR HOSTEL WORKSPACE</span><h1>Welcome{name?", "+name.trim().split(/\s+/)[0]:""}<span>!</span></h1><p>Find your next room, manage your bookings and stay on top of hostel fees — all in one place.</p><button type="button" className="hqc-button" onClick={()=>onView("hostels")}>Explore hostels <FiArrowRight/></button><button type="button" className="hqc-hero-link" onClick={()=>onView("bookings")}>My bookings <FiArrowRight/></button></div>
   <WelcomeVideo/>
  </section>
  <div className="hqc-section-title"><h2>Your account at a glance</h2><button type="button" className="hqc-text-button" onClick={()=>setRevision(v=>v+1)} disabled={loading}><FiRefreshCw/> Refresh</button></div>
  <div className="hqc-stats">{tiles.map(({title,value,icon:Icon,view,theme})=><button key={title} type="button" className="hqc-stat" onClick={()=>onView(view)}><span className={"hqc-icon hqc-icon-"+theme}><Icon/></span><div><small>{title}</small><strong>{loading?"…":value}</strong></div><FiArrowRight className="hqc-stat-arrow"/></button>)}</div>
  {!loading&&(stats.bookings==null||stats.paid==null||stats.pending==null)&&<p className="hqc-data-note">Some account information could not be loaded. Select Refresh to try again.</p>}
  <div className="hqc-section-title"><h2>Explore your workspace</h2></div>
  <div className="hqc-action-grid">{actions.map(({title,desc,img,icon:Icon,view})=><button key={view} type="button" className="hqc-action-card" onClick={()=>onView(view)}><img src={img} alt="" loading="lazy"/><div className="hqc-action-content"><span className="hqc-icon"><Icon/></span><div><h3>{title}</h3><p>{desc}</p></div><FiArrowRight className="hqc-action-arrow"/></div></button>)}</div>
  <div className="hqc-help-strip"><span className="hqc-icon"><FiCreditCard/></span><div><strong>Keep your fee records organised</strong><p>Review dues, receipts and your recorded payments.</p></div><button type="button" className="hqc-outline" onClick={()=>onView("feetracking")}>Fee tracking <FiArrowRight/></button></div>
 </div>;
}
