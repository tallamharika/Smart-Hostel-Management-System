import React,{useEffect,useState} from "react";
import {FiMapPin,FiSearch,FiArrowRight,FiRefreshCw,FiImage,FiCheckCircle} from "react-icons/fi";
import {API,Field,Dialog,Notice,Loading,Empty,money} from "../customerUI/CustomerUI";
import "./Hostels.css";

const initial={name:"",fatherName:"",motherName:"",email:"",phone:"",address:"",college:"",aadhaar:"",roomNumber:"",checkInDate:"",checkOutDate:""};
async function request(path,options){
 const res=await fetch(API+"/api"+path,options);
 const data=await res.json();
 if(!res.ok)throw new Error(data.message||"The request could not be completed.");
 return data;
}
function HostelPhoto({hostel}){
 const [failed,setFailed]=useState(false);
 const fallback=failed||!hostel.image;
 const src=fallback?"/customer-media/dormitory.jpg":API+"/"+String(hostel.image).replace(/\\/g,"/").replace(/^\//,"");
 return <div className="hqc-listing-image"><img src={src} alt={fallback?"Illustrative hostel bedroom":hostel.name} onError={()=>setFailed(true)}/>{fallback&&<span><FiImage/> Illustrative photo</span>}</div>;
}
function BookingForm({hostel,onClose,onBooked}){
 const [form,setForm]=useState(initial);
 const [type,setType]=useState("All");
 const [rooms,setRooms]=useState([]);
 const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState(false);
 const [roomError,setRoomError]=useState("");
 const [error,setError]=useState("");
 const matches=String(hostel.priceRange||"").replace(/,/g,"").match(/\d+/);
 const rent=matches?Number(matches[0]):0;
 useEffect(()=>{
  let active=true;setLoading(true);setRoomError("");setRooms([]);setForm(p=>({...p,roomNumber:""}));
  request("/rooms/available/"+encodeURIComponent(hostel.createdBy)+"?type="+encodeURIComponent(type)).then(data=>{
   if(!active)return;
   const list=Array.isArray(data)?data:[];setRooms(list);setForm(p=>({...p,roomNumber:list[0]?.number??""}));
  }).catch(e=>{if(active)setRoomError(e.message);}).finally(()=>{if(active)setLoading(false);});
  return()=>{active=false;};
 },[hostel.createdBy,type]);
 const change=e=>setForm(p=>({...p,[e.target.name]:e.target.value}));
 const field=(label,name,props={})=><Field label={label} name={name} value={form[name]} onChange={change} required {...props}/>;
 const submit=async e=>{
  e.preventDefault();if(saving||loading||!rooms.length)return;
  if(!form.name.trim()){setError("Enter your full name.");return;}
  if(form.checkOutDate<=form.checkInDate){setError("Check-out must be after check-in.");return;}
  const later=e.nativeEvent.submitter?.value==="later";
  const [firstName,...rest]=form.name.trim().split(/\s+/);
  const data={hostelName:hostel.name,ownerId:hostel.createdBy,userId:localStorage.getItem("userId"),firstName,lastName:rest.join(" "),email:form.email,phone:form.phone,fatherName:form.fatherName,motherName:form.motherName,address:form.address,college:form.college,aadhaar:form.aadhaar,roomNumber:form.roomNumber,moveInDate:form.checkInDate,checkOutDate:form.checkOutDate,monthlyRent:rent,...(later?{paymentStatus:"Pending"}:{})};
  setSaving(true);setError("");
  try{await request("/book-now",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});onBooked(later);}
  catch(e){setError(e.message);setSaving(false);}
 };
 return <Dialog title={"Book "+hostel.name} subtitle="Complete your student details and choose an available room." onClose={()=>!saving&&onClose()} wide>
  <form onSubmit={submit}>
   <h3 className="hqc-form-heading">Student information</h3>
   <div className="hqc-form-grid">
    {field("Student Full Name","name",{autoComplete:"name"})}
    {field("Email Address","email",{type:"email",autoComplete:"email"})}
    {field("Father Name","fatherName")}
    {field("Mother Name","motherName")}
    {field("Mobile Number","phone",{type:"tel",autoComplete:"tel"})}
    {field("Aadhaar Number","aadhaar",{inputMode:"numeric"})}
    {field("College Name","college")}
    {field("Address","address",{full:true,autoComplete:"street-address"})}
   </div>
   <h3 className="hqc-form-heading">Room and stay</h3>
   <div className="hqc-form-grid">
    <Field label="Room Type" name="type" value={type} onChange={e=>setType(e.target.value)}><select><option>All</option><option>Single</option><option>Double</option></select></Field>
    <Field label="Select Room Number" name="roomNumber" value={form.roomNumber} onChange={change} required disabled={loading||!rooms.length}><select>{rooms.length?rooms.map(r=><option key={r._id||r.number} value={r.number}>Room {r.number} ({r.type})</option>):<option value="">{loading?"Loading rooms…":"No available rooms"}</option>}</select></Field>
    {field("Check-In Date","checkInDate",{type:"date"})}
    {field("Check-Out Date","checkOutDate",{type:"date",min:form.checkInDate||undefined})}
   </div>
   <Notice message={roomError||(!loading&&!rooms.length?"No rooms available for this selection.":error)}/>
   <div className="hqc-cost"><div><span>Monthly rent</span><strong>{money(rent)}</strong></div><div><span>Security deposit</span><strong>{money(5000)}</strong></div><div><span>Total amount</span><strong>{money(rent+5000)}</strong></div></div>
   <p className="hqc-data-note">Confirm &amp; Pay records the booking as paid in the existing system. No online payment gateway is connected.</p>
   <div className="hqc-form-actions"><button type="button" className="hqc-outline" disabled={saving} onClick={onClose}>Cancel</button><button className="hqc-outline" type="submit" value="later" disabled={saving||loading||!rooms.length}>Pay Later</button><button className="hqc-button" type="submit" value="pay" disabled={saving||loading||!rooms.length}>{saving?"Saving…":"Confirm & Pay"} <FiCheckCircle/></button></div>
  </form>
 </Dialog>;
}
export default function Hostels({onView}){
 const [hostels,setHostels]=useState([]);
 const [counts,setCounts]=useState({});
 const [loading,setLoading]=useState(true);
 const [revision,setRevision]=useState(0);
 const [error,setError]=useState("");
 const [search,setSearch]=useState("");
 const [selected,setSelected]=useState(null);
 const [success,setSuccess]=useState("");
 useEffect(()=>{
  let active=true;setLoading(true);setError("");setCounts({});
  request("/hostels").then(async data=>{
   if(!active)return;
   const list=Array.isArray(data)?data:[];setHostels(list);setLoading(false);
   await Promise.all(list.map(async h=>{
    try{const d=await request("/rooms/count/"+encodeURIComponent(h.createdBy));if(active)setCounts(prev=>({...prev,[h._id]:d.count}));}catch{}
   }));
  }).catch(e=>{if(active){setError(e.message);setLoading(false);}});
  return()=>{active=false;};
 },[revision]);
 const filtered=hostels.filter(h=>[h.name,h.location].some(v=>String(v||"").toLowerCase().includes(search.trim().toLowerCase())));
 return <div className="hqc-page">
  <section className="hqc-page-banner hqc-banner-hostels"><div><h1>Find your next home.</h1><p>Explore registered hostels, compare rent and choose an available room.</p></div></section>
  <Notice message={success} success/>
  <div className="hqc-toolbar"><div className="hqc-search"><FiSearch/><input aria-label="Search hostels" placeholder="Search hostel name or location" value={search} onChange={e=>setSearch(e.target.value)}/></div><button type="button" className="hqc-outline" onClick={()=>setRevision(v=>v+1)} disabled={loading}><FiRefreshCw/> Refresh</button></div>
  <div className="hqc-section-title"><h2>Available hostels</h2><span>{loading?"":filtered.length+" shown"}</span></div>
  <Notice message={error}/>
  {loading?<Loading text="Finding registered hostels…"/>:error?null:!filtered.length?<Empty title={search?"No matching hostels":"No hostels listed yet"} text={search?"Try another name or location.":"Registered hostels will appear here when available."}/>:<div className="hqc-listing-grid">{filtered.map(h=><article className="hqc-listing" key={h._id}><HostelPhoto hostel={h}/><div className="hqc-listing-body"><h3>{h.name}</h3><p className="hqc-location"><FiMapPin/> {h.location||"Location not provided"}</p><span className={"hqc-status "+(counts[h._id]>0?"hqc-status-good":"hqc-status-neutral")}>{counts[h._id]==null?"Availability not confirmed":counts[h._id]+" rooms available"}</span><div className="hqc-listing-bottom"><div><small>Price range</small><strong>{h.priceRange||"Not listed"}</strong></div><button type="button" className="hqc-button" onClick={()=>setSelected(h)} disabled={counts[h._id]===0}>Book now <FiArrowRight/></button></div></div></article>)}</div>}
  {success&&<button type="button" className="hqc-outline" onClick={()=>onView("bookings")}>View my bookings <FiArrowRight/></button>}
  {selected&&<BookingForm hostel={selected} onClose={()=>setSelected(null)} onBooked={later=>{setSelected(null);setSuccess(later?"Booking saved. View your dues in Fee Tracking.":"Booking saved with paid status.");setRevision(v=>v+1);}}/>}
 </div>;
}
