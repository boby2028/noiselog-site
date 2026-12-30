(() => {
  "use strict";
  const rules=window.NoiseLogSupportRules;
  if(!rules||document.querySelector(".nl-support-launch"))return;
  const script=document.currentScript;
  // Production API base is configurable but never embeds any private access token.
  const base=script?.dataset?.apiBase || "https://support.noiselog.tingweistudio.com";
  const endpoint=new URL("/api/v1/tickets",base).href;
  const email="noiselog@tingweistudio.com";
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
  const btn=(cls,text,type="button")=>{const b=make("button",cls,text);b.type=type;return b;};
  const label=(text,input)=>{const l=make("label","",text);l.append(input);return l;};
  const select=(values)=>{const s=make("select");for(const val of values){const o=make("option","",val);o.value=val;s.append(o);}return s;};
  const requestId=()=>window.crypto?.randomUUID?.()||Array.from(window.crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("");
  let lastQuestion="",lastTopic="其他问题",ticketKey="",sending=false,lastPayload="";
  const launch=btn("nl-support-launch","客服");launch.setAttribute("aria-expanded","false");launch.setAttribute("aria-controls","nl-support-panel");
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","2");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");svg.setAttribute("aria-hidden","true");const path=document.createElementNS(svg.namespaceURI,"path");path.setAttribute("d","M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3-.5L4 20l1.3-4.2A8 8 0 1 1 20 11.5Z");svg.append(path);launch.prepend(svg);
  const panel=make("section","nl-support-panel");panel.id="nl-support-panel";panel.hidden=true;panel.setAttribute("role","dialog");panel.setAttribute("aria-label","邻证客服");
  const header=make("header","nl-support-head"),headText=make("div");headText.append(make("strong","","邻证 NoiseLog 客服"),make("small","","常见问题 · 人工工单"));const close=btn("nl-support-close","×");close.setAttribute("aria-label","关闭客服");header.append(headText,close);
  const main=make("div","nl-support-main"),channel=select(rules.channels);channel.id="nl-support-channel";
  if(location.pathname.includes("huawei"))channel.value="华为版";else if(location.pathname.includes("android"))channel.value="安卓官网版";else channel.value="还不确定";
  const cl=label("你使用的是哪个版本？",channel);cl.className="nl-support-channel";main.append(cl);
  const intro=make("div","nl-support-message nl-bot","你好！请选择问题类型，或直接输入问题。常见问题由预设帮助内容回复；不确定的问题可以提交人工处理。");
  main.append(intro);
  const topics=make("div","nl-support-topics");main.append(topics);
  const messages=make("div");messages.setAttribute("role","log");messages.setAttribute("aria-live","polite");messages.setAttribute("aria-relevant","additions");main.append(messages);
  const actions=make("div","nl-support-answer-actions");actions.hidden=true;const solved=btn("nl-support-secondary","已解决"),human=btn("nl-support-human","转人工 / 提建议");actions.append(solved,human);main.append(actions);
  const ticket=make("form","nl-support-ticket");ticket.hidden=true;ticket.noValidate=false;ticket.append(make("h3","","提交人工工单"),make("p","","只收集处理问题所必需的信息，请勿提交录音视频、精确地址、身份证件、完整激活码、密码等。"));
  const ticketCategory=select(rules.topics),question=make("textarea");question.required=true;question.maxLength=2000;question.minLength=3;question.placeholder="描述遇到的问题、操作步骤或功能建议";
  const contact=make("input");contact.type="email";contact.maxLength=254;contact.placeholder="邮箱（选填，方便人工回复）";contact.autocomplete="email";
  const device=make("input");device.maxLength=100;device.placeholder="机型 / 系统（选填）";
  const version=make("input");version.maxLength=60;version.placeholder="应用版本（选填）";
  const trap=make("input");trap.name="website";trap.autocomplete="off";trap.tabIndex=-1;trap.className="nl-support-hidden";trap.setAttribute("aria-hidden","true");
  const consent=make("input");consent.type="checkbox";consent.required=true;
  const consentLabel=make("label","nl-support-consent");const consentText=make("span","","同意将上述信息发送至邻证客服工单系统，仅用于处理咨询及反馈。我已阅读");const policy=make("a","","隐私政策");policy.href="/privacy-policy";policy.target="_blank";policy.rel="noopener noreferrer";consentText.append(policy,document.createTextNode("。"));consentLabel.append(consent,consentText);
  const ticketStatus=make("div","nl-support-status");ticketStatus.setAttribute("role","status");
  const submit=btn("nl-support-submit","提交工单","submit"),cancel=btn("nl-support-secondary","取消");
  const formActions=make("div","nl-support-form-actions");formActions.append(cancel,submit);
  ticket.append(label("问题类型",ticketCategory),label("问题描述",question),label("联系邮箱（选填）",contact),label("设备信息（选填）",device),label("应用版本（选填）",version),trap,consentLabel,formActions,ticketStatus);main.append(ticket);
  const compose=make("div","nl-support-compose"),composeForm=make("form"),query=make("input");query.type="text";query.maxLength=500;query.placeholder="例如：激活失败怎么办？";query.setAttribute("aria-label","输入客服问题");query.autocomplete="off";const send=btn("nl-support-send","发送","submit");composeForm.append(query,send);const cb=make("p","","无需登录 · 不使用 GPT · 客服不能代替应用商店处理订单");compose.append(composeForm,cb);
  panel.append(header,main,compose);document.body.append(launch,panel);
  function scrollToEnd(){main.scrollTop=main.scrollHeight}
  function addMessage(text,who){messages.append(make("p","nl-support-message nl-"+who,text));scrollToEnd();}
  function openTicket(topic=lastTopic,text=lastQuestion){ticketCategory.value=rules.topics.includes(topic)?topic:"其他问题";question.value=text||"";ticket.hidden=false;ticketStatus.textContent="";ticketKey="";lastPayload="";scrollToEnd();question.focus();}
  function respond(questionText,topic,forceHuman=false){lastQuestion=questionText;lastTopic=topic;addMessage(questionText,"user");const reply=rules.answer(channel.value,topic);if(reply)addMessage(reply.text,"bot");else addMessage("这个问题需要进一步确认。你可以提交人工工单，我们会收录并处理。","bot");actions.hidden=false;if(forceHuman||!reply||reply.human){openTicket(topic,questionText);}}
  for(const topic of rules.topics){const b=btn("nl-support-topic",topic);b.addEventListener("click",()=>respond(topic,topic,topic==="其他问题"||topic==="功能建议"));topics.append(b);}
  channel.addEventListener("change",()=>{lastQuestion="";lastTopic="其他问题";actions.hidden=true;ticket.hidden=true;messages.replaceChildren();});
  composeForm.addEventListener("submit",e=>{e.preventDefault();const text=query.value.trim();if(!text)return;const r=rules.match(text);query.value="";respond(text,r.topic,r.human);});
  solved.addEventListener("click",()=>{actions.hidden=true;ticket.hidden=true;addMessage("很高兴能帮到你！如有其他问题，欢迎继续咨询。","bot");});
  human.addEventListener("click",()=>openTicket());cancel.addEventListener("click",()=>{ticket.hidden=true;});
  ticket.addEventListener("submit",async e=>{
    e.preventDefault();if(sending)return;
    const payload={channel:channel.value,category:ticketCategory.value,question:question.value.trim(),email:contact.value.trim(),device:device.value.trim(),appVersion:version.value.trim(),consent:consent.checked,website:trap.value};
    if(!payload.question||!payload.consent)return;
    if(/NLX[A-Z0-9_-]{12,}|\b\d{17}[\dXx]\b/i.test(payload.question)){ticketStatus.className="nl-support-status nl-support-error";ticketStatus.textContent="请先遮挡完整激活码或身份证号码等敏感信息，再提交。";return}
    const serialized=JSON.stringify(payload);if(!ticketKey||serialized!==lastPayload)ticketKey=requestId();lastPayload=serialized;
    sending=true;submit.disabled=true;submit.textContent="提交中…";ticketStatus.className="nl-support-status";ticketStatus.textContent="";
    try{
      const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
      let res;try{res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,requestId:ticketKey}),credentials:"omit",cache:"no-store",redirect:"error",signal:controller.signal});}finally{clearTimeout(timer)}
      const body=await res.json().catch(()=>({}));if(!res.ok||typeof body.ticketId!=="string")throw new Error(res.status===429?"提交较频繁，请稍后再试。":res.status===400?(body.error||"请检查填写内容。"):"");
      ticket.hidden=true;actions.hidden=true;addMessage("已提交人工工单 "+body.ticketId+"。我们已收录，客服将按实际情况处理。"+(payload.email?"请留意你填写的邮箱。":"如希望收到回复，请在后续联系时注明工单编号。"),"bot");ticket.reset();ticketKey="";lastPayload="";
    }catch(err){
      ticketStatus.className="nl-support-status nl-support-error";ticketStatus.replaceChildren(document.createTextNode((err.message||"提交未确认成功，请检查网络后重试。")+" 或发送至 "));
      const mail=make("a","",email);mail.href="mailto:"+email;ticketStatus.append(mail,document.createTextNode("。当前填写内容仍保留。"));
    }finally{sending=false;submit.disabled=false;submit.textContent="提交工单";}
  });
  function setOpen(value){panel.hidden=!value;launch.setAttribute("aria-expanded",String(value));if(value){channel.focus();}else launch.focus();}
  launch.addEventListener("click",()=>setOpen(panel.hidden));close.addEventListener("click",()=>setOpen(false));
  panel.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();setOpen(false);}});
})();
