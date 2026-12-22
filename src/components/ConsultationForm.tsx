"use client";
import { useState } from "react";
const inputClass="w-full border border-cream-300 rounded-xl px-4 py-3 text-sm text-brown-800 bg-white placeholder:text-brown-400 focus:outline-none focus:border-brown-500 transition-colors";
const labelClass="block text-xs font-medium tracking-wide uppercase text-brown-500 mb-2";
export default function ConsultationForm(){
 const [submitted,setSubmitted]=useState(false); const [sending,setSending]=useState(false); const [error,setError]=useState("");
 const handleSubmit=async(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();setSending(true);setError("");
  const fd=new FormData(e.currentTarget);
  const name=String(fd.get("name")||"").trim(); const parts=name.split(/\s+/);
  const message=[`Free 15-minute intro call request`,`Phone: ${fd.get("phone")||"not provided"}`,`Preferred format: ${fd.get("format")}`,`Preferred times: ${fd.get("times")}`,`Main goal / what they are looking for: ${fd.get("goal")}`,`How they heard about EVOKE: ${fd.get("source")||"not provided"}`].join("\n");
  const payload={firstName:parts[0]||name,lastName:parts.slice(1).join(" ")||"-",email:fd.get("email"),subject:"Free 15-Minute Intro Call Request",message};
  try{const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)}); if(!res.ok) throw new Error("Failed"); setSubmitted(true);}
  catch{setError("Something went wrong. Please try again or email us directly at evokewellness719@gmail.com.");}
  finally{setSending(false);} };
 if(submitted) return (<div className="bg-white border border-cream-200 rounded-2xl p-10 text-center"><h3 className="font-serif text-2xl text-brown-800 mb-3">Request received</h3><p className="text-brown-600 text-sm leading-relaxed">Thank you. Joe will reply within 1–2 business days to confirm a time for your free 15-minute intro call.</p></div>);
 return (<form onSubmit={handleSubmit} className="bg-white border border-cream-200 rounded-2xl p-8 space-y-5 text-left">
  <div><label htmlFor="name" className={labelClass}>Full name</label><input id="name" name="name" required autoComplete="name" className={inputClass} placeholder="Your name"/></div>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
   <div><label htmlFor="email" className={labelClass}>Email</label><input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@example.com"/></div>
   <div><label htmlFor="phone" className={labelClass}>Phone (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="(719) 555-0100"/></div>
  </div>
  <div><label htmlFor="format" className={labelClass}>Virtual or in person?</label><select id="format" name="format" className={inputClass}><option>Virtual / phone</option><option>In person — Old Colorado City</option><option>Either works</option></select></div>
  <div><label htmlFor="goal" className={labelClass}>What are you hoping for support with?</label><textarea id="goal" name="goal" required rows={4} className={`${inputClass} resize-none`} placeholder="A sentence or two is plenty — for example: sleep routine, stress, building a daily herbal ritual, or not sure where to start. Please do not include detailed medical history here; that belongs in the secure intake forms if you book a full consultation."/></div>
  <div><label htmlFor="times" className={labelClass}>Preferred days / times</label><input id="times" name="times" required className={inputClass} placeholder="For example: weekday evenings, Saturday morning"/></div>
  <div><label htmlFor="source" className={labelClass}>How did you hear about EVOKE? (optional)</label><input id="source" name="source" className={inputClass} placeholder="Google, Instagram, a friend, a class…"/></div>
  <p className="text-xs text-brown-500 leading-relaxed">Privacy: this short form only asks for contact details and your general goal so Joe can schedule your intro call. Please do not send detailed health history, diagnoses, or medication lists through this form. If you move forward with a full consultation, you will complete secure intake forms through Healthie before your appointment. Your information is used only to respond to this request.</p>
  {error && <p className="text-sm text-red-700">{error}</p>}
  <button type="submit" disabled={sending} className="w-full bg-brown-700 text-white text-sm font-medium py-3.5 rounded-full hover:bg-brown-800 transition-colors disabled:opacity-60">{sending?"Sending…":"Request my free 15-minute intro call"}</button>
 </form>);
}
