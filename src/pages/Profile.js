import React,{useCallback,useEffect,useRef,useState} from "react";
import {FiUser,FiCamera,FiShield,FiSave,FiRefreshCw} from "react-icons/fi";
import axiosInstance from "../utils/axiosInstance";
import CustomerWorkspace from "../customerUI/CustomerWorkspace";
import {Field,Notice,Loading} from "../customerUI/CustomerUI";
import "./Profile.css";

const normalize=u=>({fullName:u?.name||u?.fullName||"",email:u?.email||"",phone:u?.phone||"",dob:u?.dob?String(u.dob).slice(0,10):"",address:u?.address||"",emergencyName:u?.emergencyName||"",emergencyPhone:u?.emergencyPhone||"",emergencyRelationship:u?.emergencyRelationship||""});
export default function CustomerProfile({setIsLoggedIn,setRole}){
 const [profile,setProfile]=useState(()=>normalize({}));
 const [saved,setSaved]=useState(()=>normalize({}));
 const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState(false);
 const [error,setError]=useState("");
 const [success,setSuccess]=useState("");
 const [photoError,setPhotoError]=useState("");
 const userId=localStorage.getItem("userId");
 const key="hqc-avatar-"+userId;
 const [avatar,setAvatar]=useState(()=>localStorage.getItem(key)||"");
 const file=useRef(null);
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  try{const r=await axiosInstance.get("/auth/user/"+userId);const p=normalize(r.data.user);setProfile(p);setSaved(p);}
  catch(e){setError(e.response?.data?.message||"Could not load your profile.");}
  finally{setLoading(false);}
 },[userId]);
 useEffect(()=>{if(userId)load();},[userId,load]);
 const change=e=>{setProfile(p=>({...p,[e.target.name]:e.target.value}));setSuccess("");};
 const save=async e=>{
  e.preventDefault();setSaving(true);setError("");setSuccess("");
  try{const r=await axiosInstance.put("/auth/user/"+userId,{...profile,name:profile.fullName});const p=normalize(r.data.user);setProfile(p);setSaved(p);setSuccess("Profile saved successfully.");}
  catch(e){setError(e.response?.data?.message||"Failed to save profile.");}
  finally{setSaving(false);}
 };
 const updateAvatar=e=>{
  const f=e.target.files?.[0];e.target.value="";if(!f)return;setPhotoError("");
  if(!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>1024*1024){setPhotoError("Choose a JPG, PNG or WebP image under 1 MB.");return;}
  const reader=new FileReader();reader.onload=()=>{try{localStorage.setItem(key,reader.result);setAvatar(reader.result);}catch{setPhotoError("Unable to save the image in this browser.");}};reader.onerror=()=>setPhotoError("Unable to read the image.");reader.readAsDataURL(f);
 };
 const removeAvatar=()=>{localStorage.removeItem(key);setAvatar("");setPhotoError("");};
 const field=(label,name,props={})=><Field label={label} name={name} value={profile[name]} onChange={change} disabled={saving} {...props}/>;
 const initials=saved.fullName.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join("").toUpperCase()||"CU";
 return <CustomerWorkspace view="profile" accountName={saved.fullName} setIsLoggedIn={setIsLoggedIn} setRole={setRole}>
  <div className="hqc-page">
   <div className="hqc-profile-cover"><div><h1>My profile</h1><p>Manage your information and emergency contacts.</p></div></div>
   {loading?<Loading text="Loading your account…"/>:<>
    <div className="hqc-profile-card"><div className="hqc-profile-avatar">{avatar?<img src={avatar} alt="Your profile"/>:initials}</div><div className="hqc-profile-name"><h2>{saved.fullName||"Customer"}</h2><p>{saved.email||"Customer account"}</p><small>Customer ID: {userId}</small></div><div className="hqc-profile-photo-actions"><input ref={file} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={updateAvatar}/><button type="button" className="hqc-outline" onClick={()=>file.current?.click()}><FiCamera/> Change avatar</button>{avatar&&<button type="button" className="hqc-text-button" onClick={removeAvatar}>Remove</button>}<small>Saved on this browser only.</small></div></div>
    <Notice message={photoError}/><Notice message={error}/><Notice message={success} success/>
    {!saved.email&&error?<button className="hqc-outline" onClick={load}><FiRefreshCw/> Retry</button>:<form onSubmit={save}>
     <section className="hqc-panel"><div className="hqc-panel-title"><span className="hqc-icon"><FiUser/></span><div><h2>Personal information</h2><p>Keep your contact and address details up to date.</p></div></div><div className="hqc-form-grid">
      {field("Full Name","fullName",{required:true,autoComplete:"name"})}
      {field("Email Address","email",{type:"email",disabled:true})}
      {field("Phone Number","phone",{type:"tel",autoComplete:"tel"})}
      {field("Date of Birth","dob",{type:"date"})}
      {field("Address","address",{type:"textarea",rows:3,full:true,autoComplete:"street-address"})}
     </div></section>
     <section className="hqc-panel"><div className="hqc-panel-title"><span className="hqc-icon"><FiShield/></span><div><h2>Emergency contact</h2><p>Provide someone the hostel can contact when needed.</p></div></div><div className="hqc-form-grid">
      {field("Contact Name","emergencyName")}{field("Contact Phone","emergencyPhone",{type:"tel"})}{field("Relationship","emergencyRelationship")}
     </div></section>
     <div className="hqc-form-actions"><button type="button" className="hqc-outline" disabled={saving} onClick={()=>{setProfile(saved);setError("");setSuccess("");}}>Cancel</button><button type="submit" className="hqc-button" disabled={saving}><FiSave/> {saving?"Saving…":"Save changes"}</button></div>
    </form>}
   </>}
  </div>
 </CustomerWorkspace>;
}
