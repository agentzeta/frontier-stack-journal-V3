import { useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, LockKeyhole, Users } from 'lucide-react';

const ACADEMY = 'https://ai-academy-v6-wheat.vercel.app';
function https(value: string | undefined) {
  try { const url = new URL(value ?? ''); return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined; }
  catch { return undefined; }
}
const API = https(import.meta.env.VITE_ACADEMY_API_ORIGIN)?.replace(/\/$/,'');
const FORMS = [
  ['Speaker interest', https(import.meta.env.VITE_FRONTIER_SPEAKER_FORM_URL)],
  ['Sponsor interest', https(import.meta.env.VITE_FRONTIER_SPONSOR_FORM_URL)],
  ['Roundtable interest', https(import.meta.env.VITE_FRONTIER_ROUNDTABLE_FORM_URL)]
] as const;
const EVENTS = [
 { id:'roundtable',tag:'Working session · Zurich',title:'Allocators & AI architecture',caption:'15–20 participants · invitation only',description:'An intimate working session on capital allocation, institutional AI assurance and market infrastructure. Intended for allocators, fund managers, risk owners and technical architects.' },
 { id:'dinner',tag:'Private sponsor dinner',title:'Markets & biology at machine speed',caption:'Hosted conversation · invitation only',description:'A focused dialogue for institutional sponsors and research partners around tokenized market structure and AI-enabled biology. Editorial conclusions remain independent of sponsorship.' }
] as const;
type Track = typeof EVENTS[number]['id'] | 'sponsor' | 'speaker';
export function RoundtablesSection({standalone=false}:{standalone?:boolean}) {
 const [track,setTrack]=useState<Track>('roundtable');
 const [busy,setBusy]=useState(false);
 const [status,setStatus]=useState<{ok:boolean;text:string}|null>(null);
 function focusForm(value:Track){setTrack(value);document.getElementById('private-intro')?.scrollIntoView({behavior:'smooth'});}
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const f=e.currentTarget,data=new FormData(f);
  if(!API){setStatus({ok:false,text:'Online intake is not configured. Please use the private email contact below.'});return;}
  setBusy(true);setStatus(null);
  try{
   const r=await fetch(API+'/api/v1/frontier/interest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:data.get('name'),email:data.get('email'),org:data.get('org'),role:data.get('role'),track,topic:'Topic track: '+data.get('topicTrack')+'; '+data.get('topic'),introOptIn:data.get('introOptIn')==='on',consent:data.get('consent')==='on'})});
   const j=await r.json();if(!r.ok||!j.data?.received)throw Error(j.error?.message||'Request could not be recorded.');
   setStatus({ok:true,text:'Your private request has been recorded. This is not a confirmed invitation.'});f.reset();
  }catch(e){setStatus({ok:false,text:e instanceof Error?e.message:'Unable to submit privately. Contact the organisers.'});}finally{setBusy(false);}
 }
 return <section id="roundtables" className="border-t border-stone-300/80 bg-[#f5f4f8] py-14 md:py-20">
  <div className="mx-auto max-w-6xl px-6">
   <div className="grid gap-6 border-b border-stone-300 pb-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
    <div><p className="text-xs font-mono uppercase tracking-[.16em] text-[#5b4c86]">Frontier Stack Roundtables · January 2027</p>
      {standalone?<h1 className="mt-4 font-display text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-[#22243c]">Private capital. Frontier intelligence.</h1>:<h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.05] tracking-tight text-[#22243c]">Private capital. Frontier intelligence.</h2>}
      <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-stone-600">Small, curated discussions during the Davos season. Translate frontier research into practical institutional decisions, with room for candid disagreement and private follow-up.</p>
    </div>
    <div className="border-l-2 border-[#8274a6] pl-5 text-sm leading-relaxed text-stone-600"><strong className="block text-[#22243c]">Independent side events</strong><p className="mt-1">Proposed programme. Exact date, location, invitations and attendance are subject to confirmation. Not an official World Economic Forum event.</p></div>
   </div>
   <div className="mt-8 grid gap-5 md:grid-cols-2">{EVENTS.map(event=><article key={event.id} className="flex flex-col border border-stone-300 bg-white p-6 md:p-8">
    <div className="flex items-center gap-2 text-[#5b4c86]"><Calendar size={16}/><p className="text-xs font-mono uppercase tracking-wider">{event.tag}</p></div>
    <h3 className="mt-5 font-display text-3xl font-semibold text-[#22243c]">{event.title}</h3>
    <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[#5b4c86]"><Users size={15}/>{event.caption}</p>
    <p className="mt-4 flex-1 text-base leading-relaxed text-stone-600">{event.description}</p>
    <button onClick={()=>focusForm(event.id)} className="mt-6 inline-flex min-h-11 items-center justify-between gap-3 border border-[#4b407f] px-4 py-2.5 text-sm font-medium text-[#4b407f] hover:bg-[#eeebf7] focus-visible:outline-2 focus-visible:outline-offset-2">Express interest <ArrowRight size={17}/></button>
   </article>)}</div>
   <div className="mt-10 grid gap-9 border-t border-stone-300 pt-10 lg:grid-cols-[.85fr_1.15fr]" id="private-intro">
    <div><p className="text-xs font-mono uppercase tracking-wider text-[#5b4c86]">By invitation</p><h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-[#22243c]">Make an introduction worth making.</h3>
    <p className="mt-4 text-stone-600 leading-relaxed">Tell the organisers what you are working on and what type of conversation would be useful. Introductions are opt-in on both sides; we do not publish a participant directory or attendee email addresses.</p>
    <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#4b407f]"><LockKeyhole size={16}/> Private submission, no public contact list</p>
    <div className="mt-6 flex flex-col gap-2 text-sm">
      {FORMS.map(([label,url],i)=>url?<a key={label} className="underline underline-offset-4 text-[#4b407f]" href={url} target="_blank" rel="noreferrer">{label}</a>:<button key={label} onClick={()=>focusForm((['speaker','sponsor','roundtable'] as const)[i])} className="text-left underline underline-offset-4 text-[#4b407f]">{label}</button>)}
      <a className="underline underline-offset-4 text-[#4b407f]" href={ACADEMY+'/store'}>Frontier Stack research briefings & Executive Bench</a>
    </div>
    <p className="mt-6 text-sm text-stone-600">Private contact: <a className="break-all underline text-[#4b407f]" href="mailto:Frontierstack@proton.me">Frontierstack@proton.me</a>.</p>
    </div>
    <form onSubmit={submit} className="grid gap-4 border border-stone-300 bg-white p-6 text-sm md:p-8" aria-label="Private roundtable interest form">
      <label className="grid gap-1 font-medium">Interest<select value={track} onChange={e=>setTrack(e.target.value as Track)} className="border border-stone-300 p-3 bg-white"><option value="roundtable">Zurich working session</option><option value="dinner">Private sponsor dinner</option><option value="sponsor">Sponsorship</option><option value="speaker">Speaking</option></select></label>
      <div className="grid gap-3 sm:grid-cols-2">
        {([['name','Full name',120],['email','Work email',254],['org','Organisation',160],['role','Role',120]] as const).map(([key,label,max])=><label key={key} className="grid gap-1 font-medium">{label}<input name={key} type={key==='email'?'email':'text'} required minLength={2} maxLength={max} className="min-w-0 w-full border border-stone-300 p-3 focus:outline-[#8274a6]"/></label>)}
      </div>
      <label className="grid gap-1 font-medium">Topic track<select name="topicTrack" className="border border-stone-300 p-3 bg-white"><option>Institutional capital & tokenized markets</option><option>AI architecture & assurance</option><option>Biology & longevity</option><option>Cross-sector strategic partnerships</option></select></label>
      <label className="grid gap-1 font-medium">Open to introductions for…<textarea name="topic" required minLength={2} maxLength={850} rows={3} className="w-full border border-stone-300 p-3 focus:outline-[#8274a6]" placeholder="Research, partnerships, institutional deployment, or investment dialogue"/></label>
      <label className="flex items-start gap-2 font-normal text-stone-600"><input type="checkbox" name="introOptIn" className="mt-1 accent-[#4b407f]"/> I opt in to organiser-mediated introductions; contact details will not be published.</label>
      <label className="flex items-start gap-2 font-normal text-stone-600"><input type="checkbox" name="consent" required className="mt-1 accent-[#4b407f]"/> I consent to private processing and follow-up for this request under the <a href={ACADEMY+'/privacy.html'} target="_blank" rel="noreferrer" className="underline text-[#4b407f]">privacy notice</a>.</label>
      <button type="submit" disabled={busy||!API} className="inline-flex min-h-12 items-center justify-between gap-3 bg-[#34304d] px-4 text-white font-medium disabled:opacity-50 hover:bg-[#4b407f]">{busy?'Submitting…':'Submit private request'} <ArrowRight size={16}/></button>
      {!API&&<p className="text-xs text-stone-500">Online intake will open after the live Academy API is configured. Use the private contact above for now.</p>}
      {status&&<p role="status" className={status.ok?'text-[#4b407f]':'text-rose-700'}>{status.text}</p>}
    </form>
   </div>
  </div>
 </section>;
}
