"use client";
import { CONTACT_EMAIL } from "@/lib/contact";

import { useRef, useState, type FormEvent } from "react";
import { messages, type Locale } from "@/lib/i18n";

const contactStatus={
  tr:{sending:"Gönderiliyor…",success:"Mesajın gönderim için kabul edildi. Teşekkür ederiz!",error:"Mesajın gönderildiğini doğrulayamadık. Bilgilerin korunuyor; tekrar deneyebilir veya e-posta gönderebilirsin.",activation:"Mesaj servisi henüz etkin değil. Lütfen doğrudan e-posta ile ulaş.",invalid:"Lütfen isim ve mesaj alanlarını doldur.",email:"Doğrudan e-posta gönder"},
  en:{sending:"Sending…",success:"Your message has been accepted for delivery. Thank you!",error:"We could not confirm delivery. Your details are preserved; try again or send us an email.",activation:"The message service is not yet active. Please contact us directly by email.",invalid:"Please enter your name and message.",email:"Send an email directly"},
  de:{sending:"Wird gesendet…",success:"Deine Nachricht wurde zur Zustellung angenommen. Vielen Dank!",error:"Die Zustellung konnte nicht bestätigt werden. Deine Angaben bleiben erhalten; versuche es erneut oder sende uns eine E-Mail.",activation:"Der Nachrichtendienst ist noch nicht aktiviert. Bitte kontaktiere uns direkt per E-Mail.",invalid:"Bitte gib deinen Namen und deine Nachricht ein.",email:"Direkt eine E-Mail senden"}
} as const;
const recipient=CONTACT_EMAIL;

export default function ContactForm({locale="tr"}:{locale?:Locale}) {
  const m=messages[locale],copy=contactStatus[locale];
  const [status,setStatus]=useState<"idle"|"sending"|"success"|"error"|"activation"|"invalid">("idle");
  const submitting=useRef(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    house: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, house: e.target.value });
  };

  async function handleSubmit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(submitting.current)return;
    const name=formData.name.trim(),email=formData.email.trim(),message=formData.message.trim();
    if(!name||!message){setStatus("invalid");return;}
    const honey=String(new FormData(e.currentTarget).get("_honey")??"");
    if(honey)return;
    submitting.current=true;
    setStatus("sending");
    try{
      const response=await fetch("https://formsubmit.co/ajax/"+recipient,{
        method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({name,email,house:formData.house,message,_subject:"Dungeon Diaries — Contact",_honey:honey}),
        signal:AbortSignal.timeout(20000)
      });
      const result=await response.json() as {success?:boolean|string;message?:string};
      if(response.ok&&(result.success===true||result.success==="true")){
        setFormData({name:"",email:"",house:"",message:""});
        setStatus("success");
      }else if(typeof result.message==="string"&&/activat|confirm/i.test(result.message)){
        setStatus("activation");
      }else setStatus("error");
    }catch{setStatus("error")}
    finally{submitting.current=false;}
  }

  return (
    
    <section>
      <div className="flex justify-center">
        <form
          action={"https://formsubmit.co/"+recipient}
          onSubmit={handleSubmit}
          aria-busy={status==="sending"}
          method="POST"
          className="w-full max-w-md bg-white rounded-lg p-6 space-y-5"
        >
          <input type="hidden" name="_subject" value="Dungeon Diaries — Contact"/>
          <div aria-hidden="true" className="hidden"><input type="text" name="_honey" tabIndex={-1} autoComplete="off"/></div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              {m.name} <span className="text-red-500">*</span>
            </label>
            <input
              required
              type="text"
              name="name"
              maxLength={120}
              autoComplete="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md bg-white text-gray-800"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              {m.email} <span className="text-red-500">*</span>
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
              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md bg-white text-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{m.house}</label>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {["Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"].map(
                (house) => (
                  <label key={house} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="house"
                      value={house}
                      checked={formData.house === house}
                      onChange={handleRadioChange}
                      className="accent-red-600"
                    />
                    <span>{house}</span>
                  </label>
                )
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-1"
            >
              {m.message} <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              name="message"
              maxLength={5000}
              id="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md bg-white text-gray-800"
            ></textarea>
          </div>

          <div className="text-center">
            <button
              type="submit"
              disabled={status==="sending"}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-1.5 text-sm rounded-md font-medium transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status==="sending"?copy.sending:m.send+" ✉️"}
            </button>
          </div>
          {status!=="idle"&&status!=="sending"&&<p role={status==="success"?"status":"alert"} className={"rounded-md border p-3 text-sm "+(status==="success"?"border-green-200 bg-green-50 text-green-900":"border-amber-300 bg-amber-50 text-amber-950")}>{copy[status]}</p>}
          <p className="text-center text-sm"><a className="underline" href={"mailto:"+recipient}>{copy.email}: <span className="break-all">{recipient}</span></a></p>
        </form>
      </div>
    </section>
  );
}
