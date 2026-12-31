import React,{useEffect,useRef,useState} from 'react';import {createRoot} from 'react-dom/client';
import {ME,RELS,encode,decode,clean,draw,fireworks,chime,predict} from './lib';import './style.css';
const wa=(text,n='')=>window.open(`https://wa.me/${n}?text=${encodeURIComponent(text)}`,'_blank','noopener');
const copy=async(t,done)=>{try{await navigator.clipboard.writeText(t);done('Copied')}catch{prompt('Copy this text:',t)}};

function Cert({d,friend,rel,save}){const r=useRef(),[note,setNote]=useState('');
 useEffect(()=>{draw(r.current,d,friend,rel)},[d,friend,rel]);
 const png=()=>{const a=document.createElement('a');a.href=r.current.toDataURL('image/png');a.download='new-year-2027.png';a.click()};
 const pdf=async()=>{const{jsPDF}=await import('jspdf');const p=new jsPDF({orientation:'landscape',unit:'px',format:[1400,990],hotfixes:['px_scaling']});p.addImage(r.current.toDataURL('image/jpeg',.95),'JPEG',0,0,1400,990);p.save('new-year-2027.pdf')};
 return <><canvas ref={r} role="img" aria-label={`Certificate for ${friend} from ${d.s}`}/>
 {save&&<div className="row"><button onClick={png}>Download PNG</button><button onClick={pdf}>Download PDF</button><button onClick={()=>copy(`Happy New Year 2027, ${friend}! ${d.m} With love, ${d.s}`,setNote)}>{note||'Copy greeting'}</button></div>}</>}

function Creator(){const[f,setF]=useState({s:ME,m:'',w:'',g:''}),[link,setLink]=useState(''),[note,setNote]=useState(''),[show,setShow]=useState(false);
 const field=(k,label,max,extra)=><label>{label}{React.createElement(k==='m'?'textarea':'input',{value:f[k],maxLength:max,...extra,onChange:e=>{setF({...f,[k]:e.target.value});setLink('');setNote('')}})}</label>;
 const bad=!f.s.trim()||!f.m.trim()||(f.w&&!/^\+?\d{10,15}$/.test(f.w.replace(/\s/g,'')));
 return <><h1>Send a Golden New Year Surprise ✨</h1><p>Create a personalized certificate and share happiness with everyone you care about.</p>
 <section>{field('s','Your name',40)}{field('m',`Your message (${f.m.length}/180)`,180,{rows:3})}{field('w','WhatsApp number with country code (optional)',16,{inputMode:'tel'})}
 {f.w&&<small>Anyone who has your link can read this number.</small>}{field('g','Signature (optional)',30)}
 <button className="gold" disabled={bad} onClick={()=>setLink(`${location.origin}${location.pathname}#s=${encode(f)}`)}>Create my link</button>
 {bad&&<small>Add your name and a message. A number needs 10–15 digits.</small>}
 <button onClick={()=>setShow(!show)}>{show?'Hide preview':'Preview certificate'}</button>
 {link&&<><input readOnly value={link} aria-label="Your share link"/><div className="row"><button onClick={()=>copy(link,setNote)}>{note||'Copy link'}</button><button onClick={()=>wa(`A New Year surprise for you ✨ ${link}`)}>Share on WhatsApp</button><a href={link} target="_blank" rel="noopener">Open link</a></div></>}</section>
 {show&&<Cert d={clean(f)} friend="Your Friend" rel="Friend"/>}</>}

function Friend({d}){const[name,setName]=useState(''),[rel,setRel]=useState('Friend'),[step,setStep]=useState('ask'),[sound,setSound]=useState(true),[luck,setLuck]=useState(predict);
 const open=()=>{setStep('opening');if(sound)chime();setTimeout(()=>{setStep('done');fireworks()},1100)};
 if(step!=='done')return <><h1>✨ A New Year 2027 Surprise For You ✨</h1>
  <div className={'gift '+(step==='opening'?'open':'')} aria-hidden="true"><i/><b/></div>
  <section><label>What’s your name?<input value={name} maxLength={30} onChange={e=>setName(e.target.value)}/></label>
  <label>Who is {d.s.split(' ')[0]} to you?<select value={rel} onChange={e=>setRel(e.target.value)}>{Object.keys(RELS).map(r=><option key={r}>{r}</option>)}</select></label>
  <button className="gold" disabled={!name.trim()||step==='opening'} onClick={open}>OPEN MY SURPRISE 🎁</button>
  <button onClick={()=>setSound(!sound)}>{sound?'🔊 Sound on':'🔇 Sound off'}</button></section></>;
 return <><Cert d={d} friend={name.trim()} rel={rel} save/>
  <section><h2>Your 2027 fortune</h2><p>{luck.p}</p><p>Lucky colour: {luck.c}<br/>Lucky number: {luck.n}</p><p>{luck.wish}</p><small>Just for fun, not a real prediction.</small><button onClick={()=>setLuck(predict())}>Another fortune</button></section>
  <div className="row"><button onClick={fireworks}>Fireworks again</button><button onClick={()=>setStep('ask')}>Replay gift</button>
  <button onClick={()=>wa(d.w?`Happy New Year 2027! I opened your surprise. – ${name}`:`Happy New Year 2027! Open your surprise: ${location.href}`,d.w)}>{d.w?'Wish them back':'Share on WhatsApp'}</button>
  <a href={location.pathname}>Make your own</a></div></>}

function App(){const[hash,setHash]=useState(location.hash);
 useEffect(()=>{const h=()=>setHash(location.hash);addEventListener('hashchange',h);return()=>removeEventListener('hashchange',h)},[]);
 const token=hash.startsWith('#s=')?hash.slice(3):null,d=token&&decode(token);
 return <><main key={hash}>{token===null?<Creator/>:d?<Friend d={d}/>:<><h1>This link is broken</h1><p>Ask the sender to share it again, or <a href={location.pathname}>create your own</a>.</p></>}</main>
 <footer>Created with ❤️ by {ME}<br/><strong>RITESH TECH DUNIYA</strong><br/>Data Science Student | Technology Enthusiast | Project Builder<br/><a href="https://www.linkedin.com/in/ritesh-tech-duniya/">LinkedIn</a> <a href="https://github.com/riteshsingh-ds">GitHub</a></footer></>}
createRoot(document.getElementById('root')).render(<App/>);
