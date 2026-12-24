import React,{useState} from "react";
import {FiCreditCard,FiSearch,FiCheckCircle,FiCalendar,FiUser,FiSave} from "react-icons/fi";
import {api,Section,Panel,Button,Field,RecordTable,SearchForm,Message,Confirm,useMessage,errText,Notice,money,Empty,Status} from "./ManagementUI";
const today=()=>new Date().toISOString().slice(0,7);
export default function PaymentRecords({employee=false}){
 const singular=employee?"employee":"student",plural=employee?"employees":"students",title=employee?"Employee payment":"Student fees";
 const [search,setSearch]=useState(""),[person,setPerson]=useState(null),[month,setMonth]=useState(today),[amount,setAmount]=useState(employee?5000:6000),[history,setHistory]=useState([]),[historyError,setHistoryError]=useState(""),[busy,setBusy]=useState(false),[confirm,setConfirm]=useState(false);
 const {message,notify,close}=useMessage();
 const monthKey=employee?"date":"month";
 const paid=history.find(r=>r[monthKey]===month);
 const loadHistory=async p=>{try{const r=await api.get(employee?"/payments":"/fees",{params:employee?{employeeId:p._id}:{mobile:p.mobile}});const values=employee?r.data.payments:r.data.fees;setHistory(Array.isArray(values)?values:[]);setHistoryError("")}catch(e){setHistoryError(errText(e,"Unable to load payment history."));setHistory([])}};
 const find=async()=>{if(!search.trim()){notify("Enter a mobile number.");return}setBusy(true);setPerson(null);setHistory([]);setHistoryError("");try{const r=await api.get("/"+plural+"/find/"+encodeURIComponent(search.trim()));const p=r.data[singular];if(!p)throw new Error("Not found");setPerson(p);await loadHistory(p)}catch(e){notify(errText(e,"Could not find "+singular+"."))}finally{setBusy(false)}};
 const save=async()=>{if(!person||paid||!month||Number(amount)<=0||historyError)return;setBusy(true);try{
  const r=await api.post(employee?"/payments":"/fees",employee?{employeeId:person._id,date:month,amount:Number(amount)}:{mobile:person.mobile,name:person.name,roomNumber:person.roomNumber,month,amount:Number(amount)});
  setConfirm(false);await loadHistory(person);notify(r.data.message||"Payment record saved","success");
 }catch(e){setConfirm(false);notify(errText(e,"Could not record payment."));await loadHistory(person)}finally{setBusy(false)}};
 const clear=()=>{setPerson(null);setSearch("");setMonth(today());setAmount(employee?5000:6000);setHistory([]);setHistoryError("")};
 const columns=[{key:monthKey,label:"Month"},{key:"amount",label:"Amount",render:v=>money(v)},{key:"record",label:"Status",render:()=><Status value="Paid"/>}];
 const total=history.reduce((s,r)=>s+(Number(r.amount)||0),0);
 return <Section title={title} desc={employee?"Review employee salary records and record a monthly payment.":"Review student fee records and record a monthly fee."}><Panel title={"Find "+singular} desc="Search by registered mobile number." icon={FiSearch}><SearchForm value={search} onChange={setSearch} onSubmit={find} busy={busy}/></Panel>
 {person?<><div className="hqm-two-col">
 <Panel title={person.name||"Account"} icon={FiUser}><div className="hqc-form-grid"><Field full label="Name" name="name" value={person.name||""} readOnly/>{employee?<><Field label="Email" name="email" value={person.email||""} readOnly/><Field label="Designation" name="designation" value={person.designation||""} readOnly/></>:<Field label="Room number" name="roomNumber" value={person.roomNumber||""} readOnly/>}</div><div className="hqm-tip"><FiCheckCircle/> Found registered {singular}.</div></Panel>
 <Panel title="Monthly payment" desc="Record the payment for the selected month." icon={FiCalendar}><form onSubmit={e=>{e.preventDefault();setConfirm(true)}}><div className="hqc-form-grid"><Field label="Month" name="month" type="month" value={month} required onChange={e=>setMonth(e.target.value)}/><Field label="Amount (INR)" name="amount" type="number" min={1} required value={paid?.amount??amount} readOnly={!employee||!!paid} onChange={e=>setAmount(e.target.value)}/></div>{paid&&<div className="hqm-tip"><FiCheckCircle/> Payment already recorded for this month.</div>}{historyError&&<Notice message={historyError}/>}<div className="hqc-form-actions"><Button variant="secondary" disabled={busy} onClick={clear}>Clear</Button><Button type="submit" disabled={busy||!!paid||!!historyError||!month||Number(amount)<=0}><FiSave/> Record payment</Button></div></form></Panel>
 </div><div className="hqm-payment-total"><span className="hqc-icon hqc-icon-green"><FiCreditCard/></span><div><small>Recorded payments for {person.name}</small><strong>{historyError?"—":money(total)}</strong></div></div><RecordTable title="Payment history" records={history} columns={columns} loading={busy} error={historyError} reload={()=>loadHistory(person)} empty="No monthly payments recorded"/>
 <p className="hqc-data-note"><FiCreditCard/> Recording a payment updates the existing hostel records. No money is transferred.</p></>:<Empty title={"Find a "+singular+" to view payments"} text="Search for a registered account to see its payment history."/>}
 {confirm&&person&&<Confirm title="Record this payment?" description={money(amount)+" for "+person.name+" · "+month+". Confirm only if the payment has been received or made. This action updates the record, not a bank account."} button="Confirm record" danger={false} busy={busy} onClose={()=>setConfirm(false)} onConfirm={save}/>}
 <Message message={message} onClose={close}/></Section>
}
