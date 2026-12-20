import {fetchAuthSession} from 'aws-amplify/auth';
const mode=import.meta.env.VITE_APP_MODE||'demo';
const KEY='santify_demo_v1';
const seed=()=>({user:{id:'demo-organizer',name:'Alex Morgan',email:'alex@example.com',city:'Mumbai'},events:[]});
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||seed()}catch{return seed()}};
const write=(x)=>localStorage.setItem(KEY,JSON.stringify(x));
const id=()=>crypto.randomUUID();
async function request(path,method='GET',body){
  const session=await fetchAuthSession(); const token=session.tokens?.idToken?.toString();
  const res=await fetch(`${import.meta.env.VITE_API_URL}${path}`,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...(body?{body:JSON.stringify(body)}:{})});
  const data=await res.json(); if(!res.ok)throw new Error(data.message||'Request failed'); return data;
}
export const api={
 async currentUser(){if(mode==='aws'){const {getCurrentUser}=await import('aws-amplify/auth');const u=await getCurrentUser();return {id:u.userId,name:u.username,email:u.signInDetails?.loginId||u.username,city:''}}return read().user},
 async loginDemo(name,email){const d=read();d.user={id:`demo-${String(email||'guest').toLowerCase().replace(/[^a-z0-9]/g,'-')}`,name,email,city:'Mumbai'};write(d);return d.user},
 async listEvents(){if(mode==='aws'){const r=await request('/events');return r.events||[];}return read().events.map(e=>({...e,role:e.organizerId===read().user.id?'organizer':'participant'}));},
 async createEvent(input){if(mode==='aws')return request('/events','POST',input);const d=read(),u=d.user;const e={...input,eventId:id(),organizerId:u.id,organizerName:u.name,inviteToken:id().replaceAll('-',''),status:'OPEN',participants:[{userId:u.id,name:u.name,email:u.email,city:u.city||'Mumbai',status:'ACTIVE',wishlist:[],exclusions:[]}],currentDrawVersion:0,createdAt:new Date().toISOString()};d.events.unshift(e);write(d);return e;},
 async getEvent(eventId){if(mode==='aws')return request(`/events/${eventId}`);const e=read().events.find(x=>x.eventId===eventId);if(!e)throw Error('Event not found');return e;},
 async joinEvent(token,profile){if(mode==='aws')return request(`/invitations/${token}/join`,'POST',profile);const d=read(),e=d.events.find(x=>x.inviteToken===token);if(!e)throw Error('Invitation not found');if(e.status!=='OPEN')throw Error('Registration is closed');if(e.participants.some(p=>p.userId===d.user.id))return e;e.participants.push({userId:d.user.id,name:profile.name||d.user.name,email:d.user.email,city:profile.city||'Unknown',status:'ACTIVE',wishlist:[],exclusions:[]});write(d);return e;},
 async updatePreferences(eventId,{wishlist,exclusions}){if(mode==='aws')return request(`/events/${eventId}/preferences`,'PUT',{wishlist,exclusions});const d=read(),e=d.events.find(x=>x.eventId===eventId),p=e.participants.find(x=>x.userId===d.user.id);if(!p)throw Error('Not a participant');p.wishlist=wishlist;p.exclusions=exclusions;write(d);return p;},
 async closeRegistration(eventId){if(mode==='aws')return request(`/events/${eventId}/close-registration`,'POST',{});const d=read(),e=d.events.find(x=>x.eventId===eventId);e.status='READY';write(d);return e;},
 async generateDraw(eventId){if(mode==='aws')return request(`/events/${eventId}/draw`,'POST',{});const d=read(),e=d.events.find(x=>x.eventId===eventId),active=e.participants.filter(p=>p.status==='ACTIVE');if(active.length<2)throw Error('At least 2 active participants are required. Invite another person before drawing.');const match=perfectMatch(active);if(!match)throw Error('No valid draw exists. Review participant restrictions.');e.currentDrawVersion=(e.currentDrawVersion||0)+1;e.draws=e.draws||[];e.draws.forEach(x=>x.status='SUPERSEDED');const draw={version:e.currentDrawVersion,status:'ACTIVE',createdAt:new Date().toISOString(),assignments:match};e.draws.push(draw);e.status='DRAWN';write(d);return {version:draw.version,status:'ACTIVE'};},
 async myAssignment(eventId){if(mode==='aws')return request(`/events/${eventId}/assignment/me`);const d=read(),e=d.events.find(x=>x.eventId===eventId),draw=e.draws?.find(x=>x.status==='ACTIVE');if(!draw)throw Error('No active draw yet');const receiverId=draw.assignments[d.user.id];if(!receiverId)throw Error('No assignment found for this account');const recipient=e.participants.find(p=>p.userId===receiverId);return {version:draw.version,recipient:{name:recipient.name,city:recipient.city,wishlist:recipient.wishlist||[]}};},
 async leaveEvent(eventId){if(mode==='aws')return request(`/events/${eventId}/leave`,'POST',{});const d=read(),e=d.events.find(x=>x.eventId===eventId),p=e.participants.find(x=>x.userId===d.user.id);if(!p)throw Error('Not a participant');p.status='WITHDRAWN';if(e.draws?.some(x=>x.status==='ACTIVE')){e.draws.forEach(x=>x.status='SUPERSEDED');e.status='READY';}write(d);return e;},
 async redraw(eventId){return this.generateDraw(eventId);},
 async invitePreview(token){if(mode==='aws')return request(`/invitations/${token}`);const e=read().events.find(x=>x.inviteToken===token);if(!e)throw Error('Invitation not found');return {eventId:e.eventId,eventName:e.eventName,budgetMin:e.budgetMin,budgetMax:e.budgetMax,currency:e.currency,exchangeDate:e.exchangeDate,organizerName:e.organizerName,token};}
};
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function perfectMatch(ps){
 const ids=ps.map(p=>p.userId),allowed={};for(const p of ps)allowed[p.userId]=shuffle(ids.filter(x=>x!==p.userId&&!(p.exclusions||[]).includes(x)));
 const owner={};function visit(giver,seen){for(const receiver of allowed[giver]){if(seen.has(receiver))continue;seen.add(receiver);if(!owner[receiver]||visit(owner[receiver],seen)){owner[receiver]=giver;return true;}}return false;}
 for(const giver of shuffle(ids)){if(!visit(giver,new Set()))return null;}
 const result={};for(const [receiver,giver] of Object.entries(owner))result[giver]=receiver;return Object.keys(result).length===ids.length?result:null;
}
export const isDemo=mode!=='aws';