import React from "react";
import {Section,RecordTable,useRecords,arrayData,studentsData,workingData,Status,Button,Dialog,Details} from "./ManagementUI";
import {useState} from "react";
import {FiEye} from "react-icons/fi";
const common=[{key:"name",label:"Name"},{key:"mobile",label:"Mobile number"}];
const students=[...common,{key:"fatherName",label:"Father name"},{key:"motherName",label:"Mother name"},{key:"email",label:"Email"},{key:"address",label:"Address"},{key:"college",label:"College"},{key:"roomNumber",label:"Room"},{key:"roomType",label:"Room type"},{key:"roomStatus",label:"Room status",render:v=><Status value={v}/>}];
const employees=[...common,{key:"aadhaar",label:"Aadhaar"},{key:"address",label:"Address"},{key:"designation",label:"Designation"}];
export default function PeopleDirectory({employee=false,former=false}){
 const path=employee?(former?"/employees/leaved/all":"/employees"):(former?"/students/leaved":"/students");
 const list=useRecords(path,employee?(former?arrayData:workingData):studentsData);const [selected,setSelected]=useState(null);
 const title=employee?(former?"Former employees":"Working employees"):(former?"Former residents":"Current residents");
 const columns=employee?employees:students;
 return <Section title={title} desc={"View and search "+(former?"former ":"current ")+(employee?"staff":"student")+" records from your hostel."}><RecordTable {...list} title={employee?"Employee directory":"Student directory"} columns={columns} empty={"No "+title.toLowerCase()+" found"} actions={r=><Button variant="secondary" onClick={()=>setSelected(r)}><FiEye/> View</Button>}/>{selected&&<Dialog title={selected.name||"Record details"} subtitle={title} wide onClose={()=>setSelected(null)}><Details items={columns.map(c=>[c.label,c.render?c.render(selected[c.key]):selected[c.key]??"—"])}/><div className="hqc-form-actions"><Button onClick={()=>setSelected(null)}>Done</Button></div></Dialog>}</Section>
}
