"use client";
import { CONTACT_EMAIL } from "@/lib/contact";

import { useRef, useState, type FormEvent } from "react";
import { messages, type Locale } from "@/lib/i18n";

const contactStatus={
  tr:{sending:"Gönderiliyor…",success:"Mesajın gönderim için kabul edildi. Teşekkür ederiz!",error:"Mesajın gönderildiğini doğrulayamadık. Bilgilerin korunuyor; tekrar deneyebilir veya e-posta gönderebilirsin.",activation:"Mesaj servisi henüz etkin değil. Lütfen doğrudan e-posta ile ulaş.",invalid:"Lütfen e-posta, konu ve mesaj alanlarını doldur.",email:"Doğrudan e-posta gönder"},
  en:{sending:"Sending…",success:"Your message has been accepted for delivery. Thank you!",error:"We could not confirm delivery. Your details are preserved; try again or send us an email.",activation:"The message service is not yet active. Please contact us directly by email.",invalid:"Please enter your email, subject and message.",email:"Send an email directly"},
  de:{sending:"Wird gesendet…",success:"Deine Nachricht wurde zur Zustellung angenommen. Vielen Dank!",error:"Die Zustellung konnte nicht bestätigt werden. Deine Angaben bleiben erhalten; versuche es erneut oder sende uns eine E-Mail.",activation:"Der Nachrichtendienst ist noch nicht aktiviert. Bitte kontaktiere uns direkt per E-Mail.",invalid:"Bitte gib deine E-Mail-Adresse, den Betreff und die Nachricht ein.",email:"Direkt eine E-Mail senden"}
} as const;
const recipient=CONTACT_EMAIL;

export default function ContactForm({locale="tr"}:{locale?:Locale}) {
  const m=messages[locale],copy=contactStatus[locale];
  const [status,setStatus]=useState<"idle"|"sending"|"success"|"error"|"activation"|"invalid">("idle");
  const submitting=useRef(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    house: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  async function handleSubmit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(submitting.current)return;
    const {name,email,subject,message,house}=Object.fromEntries(Object.entries(formData).map(([k,v])=>[k,v.trim()]));
    if(!email||!subject||!message){setStatus("invalid");return;}
    const honey=String(new FormData(e.currentTarget).get("_honey")??"");
    if(honey)return;
    submitting.current=true;
    setStatus("sending");
    try{
      const response=await fetch("/api/contact",{
        method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({name,email,subject,message,house,_honey:honey}),
        signal:AbortSignal.timeout(30000)
      });
      const result=await response.json() as {success?:boolean|string;message?:string};
      if(response.ok&&(result.success===true||result.success==="true")){
        setFormData({name:"",email:"",subject:"",message:"",house:""});
        setStatus("success");
      }else if(response.status===503){
        setStatus("activation");
      }else setStatus("error");
    }catch{setStatus("error")}
    finally{submitting.current=false;}
  }

  return (
    
    <section>
      <div className="flex justify-center">
        <form
          action="/api/contact"
          onSubmit={handleSubmit}
          aria-busy={status==="sending"}
          method="POST"
          className="dd-letter-form w-full space-y-5"
        >
          <div aria-hidden="true" className="hidden"><input type="text" name="_honey" tabIndex={-1} autoComplete="off"/></div>
          <div className="dd-letter-fields"><div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              {m.name} ({locale==="tr"?"isteğe bağlı":locale==="de"?"optional":"optional"})
            </label>
            <input
              type="text"
              name="name"
              maxLength={120}
              autoComplete="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-1.5 text-sm border rounded-md dd-theme-field"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              {m.email} <span className="text-red-400">*</span>
            </label>
            <input
              required
              type="email"
              name="email"
              maxLength={254}
              autoComplete="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-1.5 text-sm border rounded-md dd-theme-field"
            />
          </div>

          </div>
          <div><label htmlFor="subject" className="block text-sm font-medium mb-1">{locale==="tr"?"Konu":locale==="de"?"Betreff":"Subject"} <span className="text-red-400">*</span></label><input required id="subject" name="subject" type="text" maxLength={150} value={formData.subject} onChange={handleChange} className="w-full px-3 py-1.5 text-sm border rounded-md dd-theme-field"/></div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-1"
            >
              {m.message} <span className="text-red-400">*</span>
            </label>
            <textarea
              required
              name="message"
              maxLength={5000}
              id="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-3 py-1.5 text-sm border rounded-md dd-theme-field"
            ></textarea>
          </div>

          <fieldset className="dd-house-picker"><legend>{locale==="tr"?"Hogwarts evin hangisi?":locale==="de"?"Was ist dein Hogwarts-Haus?":"Which Hogwarts house are you?"} <small>({locale==="tr"?"isteğe bağlı":"optional"})</small></legend><div className="dd-house-options">{[{name:"Gryffindor",symbol:"🦁",color:"#e7a19a"},{name:"Slytherin",symbol:"🐍",color:"#91c9af"},{name:"Ravenclaw",symbol:"🦅",color:"#9ab8e7"},{name:"Hufflepuff",symbol:"🦡",color:"#e7ca83"}].map(h=><button key={h.name} type="button" aria-pressed={formData.house===h.name} className="dd-house-choice" style={{"--house-accent":h.color} as React.CSSProperties} onClick={()=>setFormData(v=>({...v,house:v.house===h.name?"":h.name}))}><span aria-hidden="true">{h.symbol}</span><span>{h.name}</span></button>)}</div></fieldset>
          <p className="text-xs dd-letter-privacy">{locale==="tr"?"Bilgilerin yalnızca talebini yanıtlamak için işlenir.":locale==="de"?"Deine Angaben werden zur Bearbeitung deiner Anfrage verarbeitet.":"Your details are processed to respond to your request."} <a className="underline" href={(locale==="tr"?"":"/"+locale)+"/legal/privacy"}>{locale==="tr"?"Gizlilik":locale==="de"?"Datenschutz":"Privacy"}</a></p>
          <div className="dd-letter-submit">
            <button
              type="submit"
              disabled={status==="sending"}
              className="dd-theme-active px-5 py-1.5 text-sm rounded-md font-medium transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status==="sending"?copy.sending:m.send+" ✉️"}
            </button>
          </div>
          {status!=="idle"&&status!=="sending"&&<p role={status==="success"?"status":"alert"} className={"rounded-md border p-3 text-sm "+(status==="success"?"dd-theme-success":"dd-theme-warning")}>{copy[status]}</p>}
          <p className="text-center text-sm"><a className="underline" href={"mailto:"+recipient}>{copy.email}: <span className="break-all">{recipient}</span></a></p>
        </form>
      </div>
    </section>
  );
}
