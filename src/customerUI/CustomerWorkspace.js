import React, {useEffect,useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {FaBuilding} from "react-icons/fa";
import {FiHome,FiGrid,FiCalendar,FiCreditCard,FiUser,FiLogOut,FiMenu,FiX,FiArrowUpRight,FiChevronRight} from "react-icons/fi";
import axiosInstance from "../utils/axiosInstance";
import "./customer-ui.css";
import {Dialog} from "./CustomerUI";

export const sections = [
 {key:"dashboard",label:"Dashboard",icon:FiGrid,subtitle:"Your hostel workspace"},
 {key:"hostels",label:"Hostels",icon:FaBuilding,subtitle:"Find your next place to stay"},
 {key:"bookings",label:"My Bookings",icon:FiCalendar,subtitle:"Manage your hostel stays"},
 {key:"feetracking",label:"Fee Tracking",icon:FiCreditCard,subtitle:"Review your payments and dues"},
 {key:"profile",label:"My Profile",icon:FiUser,subtitle:"Manage your account information"}
];
export default function CustomerWorkspace({view,onView,accountName,children,setIsLoggedIn,setRole}) {
 const navigate=useNavigate();
 const [mobileOpen,setMobileOpen]=useState(false);
 const [confirmLogout,setConfirmLogout]=useState(false);
 const [fetchedName,setFetchedName]=useState("");
 const userId=localStorage.getItem("userId");
 const name=accountName===undefined?fetchedName:accountName;
 useEffect(()=>{
   if(!userId||localStorage.getItem("role")!=="customer"){navigate("/login",{replace:true});return;}
   if(accountName!==undefined)return;
   let active=true;
   axiosInstance.get("/auth/user/"+userId).then(r=>{if(active)setFetchedName(r.data.user?.name||"");}).catch(()=>{});
   return ()=>{active=false;};
 },[userId,navigate,accountName]);
 useEffect(()=>{
   window.scrollTo(0,0);
   setMobileOpen(false);
   const old=document.title;
   document.title=(sections.find(s=>s.key===view)?.label||"Customer dashboard")+" | HostelIQ";
   return ()=>{document.title=old;};
 },[view]);
 const changeView=key=>{
   setMobileOpen(false);
   if(key==="profile"){navigate("/profile");return;}
   if(onView)onView(key);else navigate("/customer-dashboard",{state:{view:key}});
 };
 const logout=()=>{
   ["userId","role","token"].forEach(key=>localStorage.removeItem(key));
   setIsLoggedIn?.(false);setRole?.(null);navigate("/login",{replace:true});
 };
 const current=sections.find(s=>s.key===view)||sections[0];
 const initials=name?name.trim().split(/\s+/).slice(0,2).map(v=>v[0]).join("").toUpperCase():"CU";
 return <div className="hqc-workspace" style={{"--hqc-photo-dormitory":"url(/customer-media/dormitory.jpg)","--hqc-photo-bunks":"url(/customer-media/bunks.jpg)","--hqc-photo-room":"url(/customer-media/room.jpg)"}}>
   <a href="#hqc-main" className="hqc-skip">Skip to main content</a>
   {mobileOpen&&<button className="hqc-mobile-scrim" type="button" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}/>}
   <aside className={"hqc-sidebar"+(mobileOpen?" hqc-sidebar-open":"")}>
     <Link className="hqc-brand" to="/" aria-label="HostelIQ home"><span className="hqc-brand-mark"><FaBuilding/></span><span>Hostel<span className="hqc-brand-blue">IQ</span><small>CUSTOMER PORTAL</small></span></Link>
     <div className="hqc-side-label">WORKSPACE</div>
     <nav aria-label="Customer navigation" className="hqc-side-nav">
       {sections.map(({key,label,icon:Icon})=><button key={key} type="button" className={view===key?"hqc-nav-active":""} aria-current={view===key?"page":undefined} onClick={()=>changeView(key)}><Icon aria-hidden="true"/><span>{label}</span>{view===key&&<FiChevronRight className="hqc-nav-arrow"/>}</button>)}
     </nav>
     <div className="hqc-sidebar-bottom">
       <button type="button" className="hqc-account" onClick={()=>changeView("profile")}><span className="hqc-mini-avatar">{initials}</span><span><strong>{name||"Customer"}</strong><small>My account</small></span><FiChevronRight/></button>
       <button className="hqc-logout" type="button" onClick={()=>setConfirmLogout(true)}><FiLogOut/> Log out</button>
     </div>
   </aside>
   <div className="hqc-shell-main">
     <header className="hqc-topbar">
       <div className="hqc-top-title"><button type="button" className="hqc-icon-button hqc-mobile-menu" aria-label={mobileOpen?"Close menu":"Open menu"} aria-expanded={mobileOpen} onClick={()=>setMobileOpen(v=>!v)}>{mobileOpen?<FiX/>:<FiMenu/>}</button><div><strong>{current.label}</strong><small>{current.subtitle}</small></div></div>
       <div className="hqc-top-actions"><Link to="/" className="hqc-home-link"><FiHome/> <span>Home</span><FiArrowUpRight className="hqc-external"/></Link><button type="button" className="hqc-top-profile" aria-label="My Profile" onClick={()=>changeView("profile")}><span className="hqc-mini-avatar">{initials}</span><span>{name||"My Profile"}</span></button></div>
     </header>
     <main id="hqc-main" tabIndex="-1" className="hqc-content">{typeof children==="function"?children(name):children}</main>
   </div>
   {confirmLogout&&<Dialog title="Log out?" subtitle="You will be returned to the login page." onClose={()=>setConfirmLogout(false)}><div className="hqc-form-actions"><button type="button" className="hqc-outline" onClick={()=>setConfirmLogout(false)}>Cancel</button><button type="button" className="hqc-button" onClick={logout}>Log out</button></div></Dialog>}
 </div>;
}
