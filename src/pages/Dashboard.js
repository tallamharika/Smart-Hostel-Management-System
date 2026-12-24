import React,{useEffect,useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {FaBuilding,FaBed} from "react-icons/fa";
import {FiGrid,FiUserPlus,FiEdit3,FiCreditCard,FiUsers,FiLogOut,FiHome,FiMenu,FiX,FiChevronRight,FiBriefcase,FiUser,FiArchive,FiArrowUpRight,FiMapPin} from "react-icons/fi";
import ManageRooms from "./sections/ManageRooms";
import NewStudent from "./sections/NewStudent";
import UpdateDeleteStudent from "./sections/UpdateDeleteStudent";
import StudentFees from "./sections/StudentFees";
import AllStudents from "./sections/AllStudents";
import LeavedStudents from "./sections/LeavedStudents";
import NewEmployee from "./sections/NewEmployee";
import EmployeePayment from "./sections/EmployeePayment";
import UpdateAndDeleteEmployee from "./sections/UpdateAndDeleteEmployee";
import AllEmployeeWorking from "./sections/AllEmployeeWorking";
import LeavedEmployee from "./sections/LeavedEmployee";
import ManagementHome from "../managementUI/ManagementHome";
import {api,Section,Panel,Details,Confirm,Notice,Loading} from "../managementUI/ManagementUI";
import "../customerUI/customer-ui.css";
import "../managementUI/management-ui.css";
import "./Dashboard.css";
const groups=[
 ["Workspace",[{key:"overview",label:"Overview",icon:FiGrid},{key:"rooms",label:"Manage rooms",icon:FaBed,component:ManageRooms}]],
 ["Students",[{key:"new-student",label:"New student",icon:FiUserPlus,component:NewStudent},{key:"edit-student",label:"Update / delete student",icon:FiEdit3,component:UpdateDeleteStudent},{key:"student-fees",label:"Student fees",icon:FiCreditCard,component:StudentFees},{key:"students",label:"Current residents",icon:FiUsers,component:AllStudents},{key:"former-students",label:"Former residents",icon:FiArchive,component:LeavedStudents}]],
 ["Employees",[{key:"new-employee",label:"New employee",icon:FiUserPlus,component:NewEmployee},{key:"edit-employee",label:"Update / delete employee",icon:FiEdit3,component:UpdateAndDeleteEmployee},{key:"employee-payment",label:"Employee payment",icon:FiCreditCard,component:EmployeePayment},{key:"employees",label:"Working employees",icon:FiBriefcase,component:AllEmployeeWorking},{key:"former-employees",label:"Former employees",icon:FiArchive,component:LeavedEmployee}]],
];
function HostelProfile({account,loading,error}){return <Section title="Hostel profile" desc="Your registered hostel and management account details."><section className="hqm-profile-cover" style={{"--hqm-hero-image":"url(/customer-media/room.jpg)"}}><div><span className="hqc-icon"><FaBuilding/></span><h1>{account?.name||"Hostel management"}</h1><p><FiMapPin/> {account?.location||"Location not available"}</p></div></section><Panel title="Account information" desc="Details from your existing registration record." icon={FiUser}>{loading?<Loading/>:error?<Notice message={error}/>:<Details items={[["Hostel name",account?.name||"—"],["Email address",account?.email||"—"],["Location",account?.location||"—"],["Registered room capacity",account?.roomsAvailable??"—"],["Room details",account?.roomDetails||"—"],["Account role","Management"]]}/>}</Panel></Section>}
export default function Dashboard({setIsLoggedIn,setRole}){
 const navigate=useNavigate(),[active,setActive]=useState("overview"),[open,setOpen]=useState(false),[logout,setLogout]=useState(false),[account,setAccount]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState("");
 const userId=localStorage.getItem("userId");
 useEffect(()=>{if(!userId){navigate("/login",{replace:true});return}let a=true;api.get("/auth/user/"+encodeURIComponent(userId)).then(r=>{if(a)setAccount(r.data.user)}).catch(()=>{if(a)setError("Could not load the hostel account.")}).finally(()=>{if(a)setLoading(false)});return()=>{a=false}},[userId,navigate]);
 useEffect(()=>{window.scrollTo(0,0);document.title="HostelIQ | Management";return()=>{document.title="HostelIQ"}},[active]);
 const choose=key=>{setActive(key);setOpen(false)};
 const signOut=()=>{["userId","role","token"].forEach(k=>localStorage.removeItem(k));setIsLoggedIn(false);setRole?.(null);navigate("/login",{replace:true})};
 const selected=groups.flatMap(g=>g[1]).find(x=>x.key===active),Component=selected?.component;
 const name=account?.name||"Management",initials=name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join("").toUpperCase();
 return <div className="hqc-workspace hqm-workspace">
 <a className="hqc-skip" href="#hqm-main">Skip to main content</a>
 {open&&<button className="hqc-mobile-scrim" aria-label="Close navigation" onClick={()=>setOpen(false)}/>}
 <aside className={"hqc-sidebar hqm-sidebar"+(open?" hqc-sidebar-open":"")}>
 <Link to="/" className="hqc-brand"><span className="hqc-brand-mark"><FaBuilding/></span><span>Hostel<span className="hqc-brand-blue">IQ</span><small> MANAGEMENT PORTAL</small></span></Link>
 <nav aria-label="Management navigation" className="hqm-nav">
 {groups.map(([label,items])=><div className="hqm-nav-group" key={label}><div className="hqc-side-label">{label}</div><div className="hqc-side-nav">{items.map(({key,label,icon:Icon})=><button key={key} className={active===key?"hqc-nav-active":""} aria-current={active===key?"page":undefined} onClick={()=>choose(key)}><Icon/><span>{label}</span>{active===key&&<FiChevronRight className="hqc-nav-arrow"/>}</button>)}</div></div>)}
 </nav>
 <div className="hqc-sidebar-bottom"><button className="hqc-account" onClick={()=>choose("profile")}><span className="hqc-mini-avatar">{initials}</span><span><strong>{name}</strong><small>Hostel profile</small></span><FiChevronRight/></button><button className="hqc-logout" onClick={()=>setLogout(true)}><FiLogOut/> Log out</button></div>
 </aside>
 <div className="hqc-shell-main"><header className="hqc-topbar"><div className="hqc-top-title"><button className="hqc-icon-button hqc-mobile-menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<FiX/>:<FiMenu/>}</button><div><strong>{selected?.label||"Hostel profile"}</strong><small>Management workspace</small></div></div><div className="hqc-top-actions"><Link className="hqc-home-link" to="/"><FiHome/><span>Home</span><FiArrowUpRight className="hqc-external"/></Link><button className="hqc-top-profile" aria-label="Hostel profile" onClick={()=>choose("profile")}><span className="hqc-mini-avatar">{initials}</span><span>{name}</span></button></div></header>
 <main className="hqc-content" id="hqm-main" tabIndex="-1">{active==="overview"?<ManagementHome account={account} onView={choose}/>:active==="profile"?<HostelProfile account={account} loading={loading} error={error}/>:Component?<Component key={active}/>:null}</main></div>
 {logout&&<Confirm title="Log out?" description="You will be returned to the login page." button="Log out" danger={false} onClose={()=>setLogout(false)} onConfirm={signOut}/>}
 </div>
}
