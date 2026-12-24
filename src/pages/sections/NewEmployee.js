import React,{useState} from "react";
import {FiUserPlus,FiSave,FiBriefcase} from "react-icons/fi";
import {api,Section,Panel,Button,FormFields,employeeFields,blank,Designation,Message,useMessage,errText} from "../../managementUI/ManagementUI";
const initial=()=>({...blank(employeeFields),designation:""});
export default function NewEmployee(){
 const [form,setForm]=useState(initial),[busy,setBusy]=useState(false);
 const {message,notify,close}=useMessage();
 const save=async e=>{e.preventDefault();setBusy(true);try{const r=await api.post("/employees",form);setForm(initial());notify(r.data.message||"Employee saved successfully","success")}catch(e){notify(errText(e,"Could not save employee."))}finally{setBusy(false)}};
 return <Section title="New employee" desc="Register a new member of your hostel staff."><form className="hqm-form-stack" onSubmit={save}><Panel title="Employee information" desc="Enter employee and family details." icon={FiUserPlus}><div className="hqc-form-grid"><FormFields fields={employeeFields} values={form} setValues={setForm} required={["mobile","name","aadhaar"]} disabled={busy}/></div></Panel><Panel title="Employment details" icon={FiBriefcase}><div className="hqc-form-grid"><Designation value={form.designation} required onChange={e=>setForm(p=>({...p,designation:e.target.value}))}/></div></Panel><div className="hqc-form-actions"><Button variant="secondary" disabled={busy} onClick={()=>setForm(initial())}>Clear</Button><Button type="submit" disabled={busy}><FiSave/> {busy?"Saving…":"Save employee"}</Button></div></form><Message message={message} onClose={close}/></Section>
}
