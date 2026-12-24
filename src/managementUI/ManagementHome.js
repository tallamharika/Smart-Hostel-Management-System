import React,{useEffect,useState} from "react";
import {FiArrowRight,FiUsers,FiGrid,FiCheckCircle,FiBriefcase,FiRefreshCw,FiPlus,FiCreditCard,FiPieChart} from "react-icons/fi";
import {api,Button,Panel,Notice,Loading} from "./ManagementUI";
export default function ManagementHome({account,onView}){
 const [data,setData]=useState({rooms:null,students:null,employees:null});const [loading,setLoading]=useState(true),[revision,setRevision]=useState(0);
 useEffect(()=>{let a=true;setLoading(true);Promise.allSettled([api.get("/rooms/admin"),api.get("/students"),api.get("/employees")]).then(([r,s,e])=>{if(!a)return;setData({rooms:r.status==="fulfilled"&&Array.isArray(r.value.data)?r.value.data:null,students:s.status==="fulfilled"&&Array.isArray(s.value.data.students)?s.value.data.students:null,employees:e.status==="fulfilled"&&Array.isArray(e.value.data)?e.value.data.filter(v=>v.workingStatus==="working"):null});setLoading(false)});return()=>{a=false}},[revision]);
 const rooms=data.rooms,booked=rooms?.filter(r=>r.status==="Booked").length,available=rooms?.filter(r=>r.status==="Not Booked"&&r.active===true).length,other=rooms?rooms.length-booked-available:null;
 const proportion=rooms?.length?Math.round(booked/rooms.length*100):0;
 const cards=[["Total rooms",rooms?.length,FiGrid,"rooms","blue"],["Available rooms",available,FiCheckCircle,"rooms","green"],["Current residents",data.students?.length,FiUsers,"students","blue"],["Working employees",data.employees?.length,FiBriefcase,"employees","amber"]];
 return <div className="hqm-section">
 <section className="hqm-hero" style={{"--hqm-hero-image":"url(/customer-media/dormitory.jpg)"}}><div><div className="hqm-kicker"><span/> MANAGEMENT WORKSPACE</div><h1>Welcome{account?.name?", "+account.name:""}<span>.</span></h1><p>Manage your rooms, residents, hostel fees and staff from one connected workspace.</p><div className="hqm-hero-actions"><Button onClick={()=>onView("rooms")}>Manage rooms <FiArrowRight/></Button><Button variant="secondary" onClick={()=>onView("new-student")}><FiPlus/> Add student</Button></div></div></section>
 <div className="hqc-section-title"><h2>Hostel overview</h2><button className="hqc-text-button" onClick={()=>setRevision(v=>v+1)} disabled={loading}><FiRefreshCw/> Refresh</button></div>
 <div className="hqm-stats">{cards.map(([title,value,Icon,key,theme])=><button key={title} className="hqc-stat" onClick={()=>onView(key)}><span className={"hqc-icon hqc-icon-"+theme}><Icon/></span><div><small>{title}</small><strong>{loading?"…":value??"—"}</strong></div><FiArrowRight className="hqc-stat-arrow"/></button>)}</div>
 {!loading&&Object.values(data).some(v=>v===null)&&<Notice message="Some information could not be loaded. Refresh to try again."/>}
 <div className="hqm-overview-grid">
 <Panel title="Room occupancy" desc="Current room records, not a forecast" icon={FiPieChart}>
 {loading?<Loading text="Loading occupancy…"/>:!rooms?<Notice message="Room records unavailable."/>:<div className="hqm-occupancy"><div className="hqm-donut" style={{"--hqm-booked":rooms.length?booked/rooms.length*100+"%":"0%","--hqm-available":rooms.length?(booked+available)/rooms.length*100+"%":"0%"}}><div><strong>{rooms.length?proportion+"%":"—"}</strong><small>Booked</small></div></div><div className="hqm-legend">{[["Booked",booked,"blue"],["Available",available,"green"],["Other / inactive",other,"grey"]].map(([label,value,color])=><div key={label}><span className={"hqm-dot "+color}/><span>{label}</span><strong>{value}</strong></div>)}</div></div>}
 </Panel>
 <Panel title="Quick actions" desc="Go directly to a common task"><div className="hqm-quick-list">{[["Register a resident","new-student",FiUsers],["Record student fee","student-fees",FiCreditCard],["Add a staff member","new-employee",FiBriefcase],["Record staff payment","employee-payment",FiCreditCard]].map(([label,key,Icon])=><button key={key} onClick={()=>onView(key)}><span className="hqc-icon"><Icon/></span><span>{label}</span><FiArrowRight/></button>)}</div></Panel>
 </div>
 <div className="hqc-section-title"><h2>Manage your hostel</h2></div>
 <div className="hqc-action-grid">{[["Room inventory","Maintain availability and room details.","dormitory.jpg","rooms"],["Resident directory","Find and review current student records.","bunks.jpg","students"],["Employee directory","Review your working staff.","room.jpg","employees"]].map(([title,desc,img,key])=><button className="hqc-action-card" onClick={()=>onView(key)} key={key}><img src={"/customer-media/"+img} alt=""/><div className="hqc-action-content"><div><h3>{title}</h3><p>{desc}</p></div><FiArrowRight className="hqc-action-arrow"/></div></button>)}</div>
 </div>
}
