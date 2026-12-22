const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'public');
const dataDir = path.join(__dirname, 'data');
const leadsFile = path.join(dataDir, 'leads.json');
const port = Number(process.env.PORT || 3000);
fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(leadsFile)) fs.writeFileSync(leadsFile, '[]');
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'application/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml' };
function json(res, status, obj) { res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'}); res.end(JSON.stringify(obj)); }

function oliviaReply(text){
  const t=' '+String(text||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ')+' ';
  const has=(...ws)=>ws.some(w=>t.includes(w));
  const svc = has('hair','cut','colour','color','blowout','styling') ? ['Hair, refreshed','£45']
    : has('skin','facial','glow facial','cleanup','clean up') ? ['Skin rituals','£60']
    : has('nail','manicure','pedicure','polish') ? ['Nail moments','£30']
    : has('makeup','make up','bridal','wedding','party glam','glam') ? ['Makeup & glow','£55'] : null;
var compact=t.trim(); var nums=/^[1-9]{2,}$/.test(compact)?compact.split('').map(Number):(t.match(/\b(1[0-2]|[1-9])\b/g)||[]).map(Number);
  var svcList=[['💇 Hair, refreshed','£45'],['🌸 Skin Rituals','£60'],['💅 Nail Moments','£30'],['💄 Makeup & Glow','£55'],['🎨 Hair Colour & Balayage','£85'],['🌟 Keratin & Smoothening','£120'],['👰 Bridal Makeup','£150'],['🥂 Party & Event Makeup','£65'],['💧 HydraGlow Facial','£75'],['🤲 Manicure & Pedicure','£35'],['🎀 Nail Art & Extensions','£50'],['🧖 Hair Spa & Head Massage','£40']];
  if(nums.length && !/(price|cost|how much|book|appointment)/.test(t) && nums.every(function(n){return n>=1&&n<=12})){
    var lines=nums.map(function(n){return n+'. '+svcList[n-1][0]+' — from '+svcList[n-1][1]});
    return 'Great choices ✨ Here are your services:\n\n'+lines.join('\n')+'\n\nWant me to book '+(nums.length>1?'these':'this')+' for you? Just say “book” 💛';
  }
  if(/how are (you|u)|how r u|hwy|hru|kesi ho|kaisi ho/.test(t)) return 'I’m glowing, thank you for asking ✨ How are you feeling today? Want a little pampering, or shall I show you our services? 💛';
  if(/^(347|47|number|phone)$/.test(t.trim())) return 'You can reach our team on WhatsApp at <!-- TODO: replace with UK WhatsApp number before client handover --><span data-whatsapp-number="YOUR_WHATSAPP_NUMBER">+92 347 476 4032</span> 💛 Or book right here with me — just say “book” ✨';
  if(/(hair|nail|bridal|makeup|skin|facial)/.test(t) && (t.match(/hair|nail|bridal|makeup|skin|facial/g)||[]).length>1){
    var parts=[];
    if(/hair/.test(t))parts.push('💇 Hair, refreshed — from £45');
    if(/nail/.test(t))parts.push('💅 Nail Moments — from £30');
    if(/bridal/.test(t))parts.push('👰 Bridal Makeup — from £150');
    if(/makeup/.test(t)&&!/bridal/.test(t))parts.push('💄 Makeup & Glow — from £55');
    if(/skin|facial/.test(t))parts.push('🌸 Skin Rituals — from £60');
    return 'Of course ✨ Here are the ones you asked about:\n\n'+parts.join('\n')+'\n\nWant me to book one for you? 💛';
  }
  if(has('assalam','salam',' hello ',' hi ',' hey ','good morning','good evening','good afternoon'))
    return 'Hello and welcome to GlowSalon ✨ I’m Scarlett. Would you like to explore our services, check prices, or book an appointment?';
  if(has('thank','thanks','shukriya','great','perfect','awesome','nice'))
    return 'You’re most welcome 💛 Is there anything else I can help you with — services, prices or booking?';
  if(has('bye','goodbye','see you'))
    return 'Goodbye for now ✨ We’d love to welcome you to GlowSalon soon. Tap “Book an appointment” whenever you’re ready.';
  if(has('cancel','reschedule','change my appointment','change appointment'))
    return 'Of course — to cancel or reschedule, please message our team on WhatsApp or email ateshamsaeed@gmail.com with your name and appointment date, and they will help you right away.';
  if(has('whatsapp','phone','call','contact','human','person','email','talk to'))
    return 'Of course! You can reach our team on WhatsApp at +92 347 476 4032 or by email at ateshamsaeed@gmail.com.';
  if(has('hour','timing','open','close','when are you','working days'))
    return 'We are open Mon – Sat 9 AM – 8 PM and Sunday 10 AM – 6 PM ✨ Want me to book you in?';
  if(has('where','location','address','direction','map','near'))
    return 'We are at 123 Beauty Lane, Mayfair, London W1K, United Kingdom ✨ For directions, message us on WhatsApp at +92 347 476 4032.';
  if(has('offer','discount','deal','package','promo','first visit'))
    return 'For your first visit, services start from £30, with a friendly consultation, clear pricing before your visit, and follow-up from our salon team. Would you like me to help you choose a treatment?';
  if(has('pay','payment','card','cash','advance','deposit'))
    return 'Final pricing is always confirmed before your visit, so there are no surprises. For payment options, our team will confirm the details when they follow up on your appointment request.';
  if(has('how long','duration','time does','take'))
    return 'Treatment time depends on the service you choose. Tell me which service you have in mind — hair, skin, nails or makeup — and add it to your appointment request so the team can allow the right amount of time.';
  if(svc && has('price','cost','how much','charge','rate'))
    return svc[0]+' start from '+svc[1]+'. Final pricing is confirmed before your visit. Would you like to book '+svc[0].toLowerCase()+'?';
  if(svc && has('book','appointment','reserve','want','need','love','get'))
    return 'Lovely choice! 💛 '+svc[0]+' start from '+svc[1]+'. Please fill in the appointment form with your name, phone, preferred date and time, and our team will follow up to confirm.';
  if(svc)
    return svc[0]+' start from '+svc[1]+'. You can explore it in the Services section, or tap “Book an appointment” and I’ll guide you to send a request.';
  if(has('price','cost','how much','pricing','charges','rate'))
    return '💛 Our Starting Prices 💛\n\n💅 Nails — from £30\n💇 Hair — from £45\n💄 Makeup — from £55\n🌸 Skin Rituals — from £60\n\nFinal pricing is confirmed before your visit. Which service are you interested in?';
  if(has('book','appointment','reserve','visit','slot'))
    return 'Lovely! 💛 To book, please use the appointment form: add your name, phone number, chosen service, and preferred date and time. Our team will follow up to confirm availability.';
  if(has('service','treatment','offer','menu','what do you do','options'))
    return '✨ Our Services ✨\n\n1. 💇 Hair, refreshed — from £45\n2. 🌸 Skin Rituals — from £60\n3. 💅 Nail Moments — from £30\n4. 💄 Makeup & Glow — from £55\n5. 🎨 Hair Colour & Balayage — from £85\n6. 🌟 Keratin & Smoothening — from £120\n7. 👰 Bridal Makeup — from £150\n8. 🥂 Party Makeup — from £65\n9. 💧 HydraGlow Facial — from £75\n10. 🤲 Manicure & Pedicure — from £35\n11. 🎀 Nail Art & Extensions — from £50\n12. 🧖 Hair Spa — from £40\n\nType the numbers you like, for example 598 💛';
  if(has('who are you','your name','olivia'))
    return 'I’m Scarlett, your GlowSalon concierge ✨ I can help you explore services, check starting prices, or send an appointment request.';
  if(has('yes','ok','okay','sure','please'))
    return 'Wonderful! Tell me which service you’d like — hair, skin, nails or makeup — and I’ll guide you to book it.';
  if(has('no ','not now','later'))
    return 'No problem at all ✨ I’m here whenever you need me. You can ask about services, prices or booking anytime.';

  return 'I’d love to help with that ✨ I can guide you on our services (hair, skin, nails and makeup), starting prices, booking an appointment, or contacting our team. What would you like to know?';
}

const server = http.createServer((req,res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'}); return res.end(); }
  if (req.method === 'POST' && req.url === '/api/leads') {
    let raw=''; req.on('data', c => { raw += c; if (raw.length > 20000) req.destroy(); });
    req.on('end', () => { try { const d=JSON.parse(raw); if(!d.name || !d.phone || !d.service) return json(res,400,{ok:false,message:'Name, phone and service are required.'}); const leads=JSON.parse(fs.readFileSync(leadsFile,'utf8')); const lead={id:Date.now().toString(36),createdAt:new Date().toISOString(),name:String(d.name).slice(0,120),phone:String(d.phone).slice(0,60),email:String(d.email||'').slice(0,180),service:String(d.service).slice(0,120),date:String(d.date||'').slice(0,30),time:String(d.time||'').slice(0,40),message:String(d.message||'').slice(0,2000)}; leads.push(lead); fs.writeFileSync(leadsFile,JSON.stringify(leads,null,2)); json(res,201,{ok:true,message:'Appointment request saved. Our team will follow up.',leadId:lead.id}); } catch(e) { json(res,400,{ok:false,message:'Invalid request.'}); } }); return;
  }
  if (req.method === 'POST' && req.url === '/api/chat') { let raw='';req.on('data',c=>raw+=c);req.on('end',()=>{try{const {message}=JSON.parse(raw);if(!message)return json(res,400,{ok:false});json(res,200,{ok:true,reply:oliviaReply(message)});}catch(e){json(res,400,{ok:false});}});return; }

  if (req.method === 'POST' && req.url === '/api/booking-whatsapp') {
    let raw=''; req.on('data',c=>{raw+=c; if(raw.length>20000)req.destroy();});
    req.on('end', async () => { try {
      const d=JSON.parse(raw);
      if(!d.name||!d.phone||!d.service) return json(res,400,{ok:false,message:'Name, phone and service are required.'});
      const key=process.env.WHATABOT_API_KEY;
      if(!key) return json(res,500,{ok:false,message:'WhatsApp is not configured.'});
      let text=('New GlowSalon booking\nName: '+d.name+'\nPhone: '+d.phone+'\nService: '+d.service+'\nDate: '+(d.date||'Flexible')+'\nTime: '+(d.time||'Flexible')).slice(0,200);
      const r=await fetch('https://api.whatabot.io/Whatsapp/RequestSendMessage',{method:'POST',headers:{'Content-Type':'application/json','User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36','Accept':'application/json, text/plain, */*'},body:JSON.stringify({ApiKey:key,Text:text,Phone:'YOUR_WHATSAPP_NUMBER'})});
      const out=await r.text();
      if(!r.ok) return json(res,502,{ok:false,message:'WhatsApp send failed.',status:r.status,detail:String(out).slice(0,200)});
      json(res,200,{ok:true,message:'Booking sent to WhatsApp.'});
    } catch(e){ json(res,500,{ok:false,message:'WhatsApp send failed.',detail:String(e&&e.message||e).slice(0,200)}); } }); return;
  }
  if (req.method === 'GET' && req.url === '/api/health') return json(res,200,{ok:true,service:'GlowSalon demo server'});
  const urlPath = decodeURIComponent((req.url||'/').split('?')[0]); const requested = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, ''); const file = path.resolve(root, requested);
  if (!file.startsWith(root + path.sep) && file !== path.join(root,'index.html')) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file,(err,content)=>{if(err){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(content);});
});
server.listen(port,()=>console.log(`GlowSalon running at http://localhost:${port}`));
