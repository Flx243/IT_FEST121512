'use strict';
Object.assign(copy,{
 aiName:['ИИ-тренер','AI tutor','ЖИ жаттықтырушы'],aiClose:['Закрыть','Close','Жабу'],
 aiQuestion:['Твой вопрос','Your question','Сұрағың'],aiSend:['Отправить','Send','Жіберу'],aiYou:['Ты','You','Сен'],
 aiHint:['С какой строки начать разбор?','Which line should I start with?','Талдауды қай жолдан бастаймын?'],
 aiPlan:['Что мне потренировать дальше?','What should I practise next?','Келесіде нені жаттықтыруым керек?'],
 aiThinking:['Тренер готовит ответ…','The tutor is thinking…','Жаттықтырушы жауап дайындап жатыр…'],
 aiShare:['При отправке Gemini получит вопрос, диалог, текущую задачу и учебные результаты.','Sending shares your question, conversation, current task and learning results with Gemini.','Жібергенде сұрақ, әңгіме, ағымдағы есеп және оқу нәтижелері Gemini қызметіне беріледі.'],
 aiStart:['Для чата запусти Start-AlgoLab.cmd и открой сайт в окне, которое он запустит.','For chat, run Start-AlgoLab.cmd and use the site it opens.','Чат үшін Start-AlgoLab.cmd файлын іске қосып, ашылған сайтқа кір.'],
 aiKey:['Для чата перезапусти Start-AlgoLab.cmd и введи действующий ключ Gemini.','Restart Start-AlgoLab.cmd and enter a valid Gemini key.','Start-AlgoLab.cmd файлын қайта іске қосып, жарамды Gemini кілтін енгіз.'],
 aiQuota:['Gemini сообщил об исчерпании квоты. Проверь лимиты проекта в AI Studio и попробуй позже.','Gemini quota reached. Check project limits in AI Studio and try again later.','Gemini квотасы таусылды. AI Studio ішіндегі жоба лимитін тексеріп, кейін қайтала.'],
 aiFail:['Ответ не получен. Проверь подключение и попробуй отправить ещё раз.','No reply received. Check the connection and try sending again.','Жауап келмеді. Байланысты тексеріп, қайта жібер.'],
 aiEmpty:['Gemini не вернул текст. Попробуй переформулировать вопрос.','Gemini returned no text. Try rephrasing the question.','Gemini мәтін қайтармады. Сұрақты басқаша қойып көр.'],
 aiModel:['Модель Gemini недоступна для этого проекта. Проверь GEMINI_MODEL в настройках запуска.','Gemini model unavailable. Check GEMINI_MODEL.','Gemini моделі қолжетімсіз. GEMINI_MODEL параметрін тексер.'],
 aiRequest:['Gemini отклонил запрос. Проверь ключ, модель и сообщения сервера.','Gemini rejected the request. Check the key, model and server logs.','Gemini сұрауды қабылдамады. Кілтті, модельді және сервер журналын тексер.'],
 aiBusy:['Сервер уже обрабатывает запрос. Попробуй ещё раз через несколько секунд.','The server is processing another request. Try again shortly.','Сервер басқа сұрауды өңдеп жатыр. Сәлден соң қайтала.']
});
const chatSessions=new Map();
let chatView=null;
function currentChat(){
  const round=active?.round;
  const id=round&&!round.finished?round.ids[round.answers.length-Number(round.locked)]:null;
  const task=id===null?null:card(id);
  const profile=coachProfile();
  const context={
    language:pref.language,syntax:pref.syntax,
    track:active?t(active.id):null,
    task:task?{topic:task.topic,question:task.question,code:snippet(id,pref.syntax,task.options),options:task.options,
      checked:round.locked,...(round.locked?{chosen:task.options[round.selection],explanation:task.why}:{})}:null,
    results:{distinct:learning.size,demonstrated:profile.best?.level??null,byLevel:profile.rows,
      needsPractice:profile.weak.map(i=>card(i).topic),corrected:profile.fixed.map(i=>card(i).topic),
      recommended:profile.weak.length?'review errors':profile.next}
  };
  const key=[pref.language,pref.syntax,active?.id??'catalog',id??'summary'].join('/');
  if(!chatSessions.has(key))chatSessions.set(key,{turns:[],draft:'',pending:'',error:''});
  return {context,round,id,state:chatSessions.get(key)};
}
function showChatLog(){
  const {state}=chatView;
  const log=el('chatLog');
  log.replaceChildren();
  const messages=state.pending?[...state.turns,{role:'user',text:state.pending}]:state.turns;
  for(const m of messages){
    const bubble=document.createElement('article'),who=document.createElement('b'),text=document.createElement('p');
    bubble.className='bubble '+m.role;who.textContent=m.role==='user'?t('aiYou'):'DojoByte';
    text.textContent=m.text;bubble.append(who,text);log.append(bubble);
  }
  log.scrollTop=log.scrollHeight;
  const local=location.protocol==='file:';
  el('chatInput').disabled=local||Boolean(state.pending);
  el('chatIdea').disabled=el('chatInput').disabled;
  el('chatSend').disabled=el('chatInput').disabled||!el('chatInput').value.trim();
  el('chatStatus').textContent=t(local?'aiStart':state.pending?'aiThinking':state.error||'aiShare');
}
function openTutor(){
  chatView=currentChat();
  const {context,state}=chatView;
  el('chatContext').textContent=(context.task?.topic??t('progress'))+' · '+context.syntax;
  el('chatIdea').textContent=t(context.task&&!context.task.checked?'aiHint':'aiPlan');
  el('chatInput').value=state.draft;
  el('chatDialog').showModal();showChatLog();
  if(!el('chatInput').disabled)el('chatInput').focus();
}
document.getElementById('openChat').onclick=openTutor;
document.getElementById('closeChat').onclick=()=>el('chatDialog').close();
document.getElementById('chatInput').oninput=()=>{
  chatView.state.draft=el('chatInput').value;
  el('chatSend').disabled=!el('chatInput').value.trim();
};
document.getElementById('chatIdea').onclick=()=>{
  chatView.state.draft=el('chatIdea').textContent;
  el('chatInput').value=chatView.state.draft;el('chatSend').disabled=false;el('chatInput').focus();
};
document.getElementById('chatForm').onsubmit=async event=>{
  event.preventDefault();
  const view=chatView,{state,round,id}=view;
  const context=currentChat().context;
  const text=el('chatInput').value.trim();
  if(!text||state.pending||location.protocol==='file:')return;
  state.pending=text;state.error='';el('chatInput').value='';showChatLog();
  const user={role:'user',text};
  try{
    const reply=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({context,turns:[...state.turns.slice(-8),user]}),signal:AbortSignal.timeout(50000)});
    const data=await reply.json();
    if(!reply.ok||typeof data.answer!=='string'){
      state.error=({key:'aiKey',credentials:'aiKey',model:'aiModel',request:'aiRequest',quota:'aiQuota',busy:'aiBusy',empty:'aiEmpty'})[data.error]||'aiFail';
    }else{
      state.turns.push(user,{role:'model',text:data.answer});state.draft='';
      if(window.dojoSpeak && chatView?.state===state && el('chatDialog').open)window.dojoSpeak(data.answer);
      if(round&&!round.finished&&!round.locked&&round.ids[round.answers.length]===id)round.aiHelp=true;
    }
  }catch{state.error='aiFail'}
  finally{
    state.pending='';
    if(state.error)state.draft=text;
    if(chatView?.state===state){
      el('chatInput').value=state.draft;showChatLog();
      if(el('chatDialog').open)el('chatInput').focus();
    }
  }
};
