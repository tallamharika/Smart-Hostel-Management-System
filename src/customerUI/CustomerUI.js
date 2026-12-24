import React, { useEffect, useId, useRef } from "react";
import { FiAlertCircle, FiCheckCircle, FiInbox, FiX } from "react-icons/fi";
export const API = "http://localhost:5000";
export const money = value => value == null || value === "" || !Number.isFinite(Number(value)) ? "—" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(Number(value));
export const dateLabel = value => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-IN", {day:"numeric", month:"short", year:"numeric"});
};
export function Notice({message,success=false}) {
  if (!message) return null;
  const Icon = success ? FiCheckCircle : FiAlertCircle;
  return <div role={success ? "status" : "alert"} className={"hqc-notice " + (success ? "hqc-success" : "hqc-error")}><Icon aria-hidden="true"/><span>{message}</span></div>;
}
export function Loading({text="Loading…"}) {return <div className="hqc-loading" role="status"><span className="hqc-spinner" aria-hidden="true"/>{text}</div>;}
export function Empty({title,text,children}) {return <div className="hqc-empty"><span className="hqc-icon"><FiInbox aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p>{children}</div>;}
export function Status({value}) {
  const text = value || "Unknown";
  const color = /^(paid|confirmed|active|completed)$/i.test(text) ? "good" : /^(pending|unpaid)$/i.test(text) ? "warn" : "neutral";
  return <span className={"hqc-status hqc-status-"+color}>{text}</span>;
}
export function Field({label,name,type="text",full=false,children,...props}) {
  const id = useId();
  return <div className={"hqc-field"+(full?" hqc-full":"")}><label htmlFor={id}>{label}</label>
    {children ? React.cloneElement(children,{id,name,...props}) : type==="textarea" ? <textarea id={id} name={name} {...props}/> : <input id={id} name={name} type={type} {...props}/>}
  </div>;
}
export function Dialog({title,subtitle,children,onClose,wide=false}) {
  const ref = useRef(null);
  const id = useId();
  useEffect(()=>{
    const dialog=ref.current;
    if (!dialog.open) dialog.showModal();
    return ()=>{if (dialog.open) dialog.close();};
  },[]);
  return <dialog ref={ref} className={"hqc-dialog"+(wide?" hqc-dialog-wide":"")} aria-labelledby={id} onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current){const r=ref.current.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}}>
    <div className="hqc-dialog-head"><div><h2 id={id}>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div><button type="button" className="hqc-icon-button" aria-label="Close dialog" onClick={onClose}><FiX/></button></div>
    <div className="hqc-dialog-body">{children}</div>
  </dialog>;
}
export function Details({items}) {return <dl className="hqc-details">{items.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value??"—"}</dd></div>)}</dl>;}
