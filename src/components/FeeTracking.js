import React,{useCallback,useEffect,useState} from "react";
import {FiCheckCircle,FiClock,FiDownload,FiRefreshCw,FiCreditCard} from "react-icons/fi";
import axiosInstance from "../utils/axiosInstance";
import {money,dateLabel,Notice,Loading,Empty,Status,Dialog,Details} from "../customerUI/CustomerUI";
import "./FeeTracking.css";

export default function FeeTracking(){
 const [fees,setFees]=useState([]);
 const [summary,setSummary]=useState({totalPaid:null,pending:null});
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [success,setSuccess]=useState("");
 const [receipt,setReceipt]=useState(null);
 const [payment,setPayment]=useState(null);
 const [saving,setSaving]=useState(false);
 const [modalError,setModalError]=useState("");
 const userId=localStorage.getItem("userId");
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  try{const r=await axiosInstance.get("/customer/fees/"+userId);setFees(r.data.fees||[]);setSummary({totalPaid:r.data.totalPaid??0,pending:r.data.pending??0});}
  catch(e){setError(e.response?.data?.message||"Could not load your fee records.");}
  finally{setLoading(false);}
 },[userId]);
 useEffect(()=>{if(userId)load();},[userId,load]);
 const pay=async()=>{
  if(!payment?._id||saving)return;setSaving(true);setModalError("");
  try{await axiosInstance.post("/customer/fees/pay/"+payment._id);setPayment(null);setSuccess("Payment status updated in your hostel records.");load();}
  catch(e){setModalError(e.response?.data?.message||"Unable to update this payment.");}
  finally{setSaving(false);}
 };
 const download=()=>{
  const cell=value=>{let s=String(value??"");if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
  const rows=[["Month","Type","Amount (INR)","Paid Date","Status"],...fees.map(f=>[f.month,f.type,f.amount,f.paidDate,f.status])];
  const url=URL.createObjectURL(new Blob(["\uFEFF",rows.map(r=>r.map(cell).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="hostel-fee-report.csv";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 return <div className="hqc-page">
  <section className="hqc-page-banner hqc-banner-fees"><div><h1>Stay on top of your fees.</h1><p>Check payment records, outstanding dues and download your fee history.</p></div></section>
  <Notice message={error}/><Notice message={success} success/>
  <div className="hqc-stats"><div className="hqc-stat"><span className="hqc-icon hqc-icon-green"><FiCheckCircle/></span><div><small>Total paid</small><strong>{loading?"…":money(summary.totalPaid)}</strong></div></div><div className="hqc-stat"><span className="hqc-icon hqc-icon-amber"><FiClock/></span><div><small>Pending dues</small><strong>{loading?"…":money(summary.pending)}</strong></div></div><div className="hqc-stat"><span className="hqc-icon"><FiDownload/></span><div><small>Fee report</small><button type="button" className="hqc-text-button" onClick={download} disabled={loading||!!error||!fees.length}>Download CSV <FiDownload/></button></div></div></div>
  <div className="hqc-section-title"><h2>Payment history</h2><button type="button" className="hqc-text-button" onClick={load} disabled={loading}><FiRefreshCw/> Refresh</button></div>
  {loading?<Loading text="Loading fee records…"/>:error?null:!fees.length?<Empty title="No payment records yet" text="Your recorded hostel fees and payments will appear here."/>:<div className="hqc-table-wrap"><table className="hqc-table"><thead><tr>{["Month","Type","Amount","Paid date","Status","Action"].map(v=><th key={v}>{v}</th>)}</tr></thead><tbody>{fees.map((f,i)=><tr key={f._id||i}><td>{f.month||"—"}</td><td>{f.type||"—"}</td><td>{money(f.amount)}</td><td>{dateLabel(f.paidDate)}</td><td><Status value={f.status}/></td><td>{f.status==="Paid"?<button type="button" className="hqc-outline hqc-small" onClick={()=>setReceipt(f)}>Receipt</button>:<button type="button" className="hqc-button hqc-small" disabled={!f._id} title={!f._id?"Payment record ID unavailable":""} onClick={()=>{setPayment(f);setModalError("");}}>Pay</button>}</td></tr>)}</tbody></table></div>}
  <p className="hqc-data-note"><FiCreditCard/> Payment actions update existing hostel payment records; this project does not connect to an online payment gateway.</p>
  {receipt&&<Dialog title="Payment receipt" subtitle="Recorded hostel payment" onClose={()=>setReceipt(null)}><Details items={[["Month",receipt.month],["Type",receipt.type],["Amount",money(receipt.amount)],["Status",<Status value={receipt.status}/>],["Paid date",dateLabel(receipt.paidDate)]]}/><div className="hqc-form-actions"><button type="button" className="hqc-button" onClick={()=>setReceipt(null)}>Done</button></div></Dialog>}
  {payment&&<Dialog title="Update payment status" subtitle="Confirm this hostel payment record." onClose={()=>!saving&&setPayment(null)}><Details items={[["Month",payment.month],["Type",payment.type],["Amount",money(payment.amount)]]}/><p className="hqc-data-note">Only confirm if appropriate. This action marks the record as paid; it does not transfer money.</p><Notice message={modalError}/><div className="hqc-form-actions"><button type="button" className="hqc-outline" disabled={saving} onClick={()=>setPayment(null)}>Cancel</button><button type="button" className="hqc-button" disabled={saving} onClick={pay}>{saving?"Updating…":"Confirm paid status"}</button></div></Dialog>}
 </div>;
}
