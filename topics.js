const dojoTopics=[
 ['Python & OOP','{py}','#245dc4',[
 ['Что выведет код?','class Dog:\n    def speak(self):\n        return "woof"\n\nprint(Dog().speak())',['Dog','woof','None'],1,'Метод speak возвращает строку, а print её выводит.'],
 ['Как называется создание отдельного объекта класса?','pet = Dog()',['Наследование','Создание экземпляра','Импорт'],1,'Dog() создаёт экземпляр класса Dog.']]],
 ['Algorithms & Complexity','O(n)','#693aba',[
 ['Как растёт число операций линейного поиска в худшем случае?','for x in items:\n    if x == target:\n        break',['O(1)','O(log n)','O(n)'],2,'Если цели нет, проверяется каждый элемент.']]],
 ['Computer Architecture','CPU','#08786d',[
 ['Каково десятичное значение двоичного числа 1011?','1011₂ = 1×8 + 0×4 + 1×2 + 1×1',['9','11','13'],1,'Разряды имеют веса 8, 4, 2 и 1.'],
 ['Что обычно теряет данные при отключении питания?','CPU · RAM · SSD',['RAM','SSD','Файл на SSD'],0,'Оперативная память RAM энергозависима.']]],
 ['Databases & SQL','SQL','#a04372',[
 ['Какой запрос вернёт только пользователей с возрастом от 18 лет?','users(id, age)',['SELECT * FROM users;','SELECT * FROM users WHERE age >= 18;','SELECT * FROM users WHERE age < 18;'],1,'WHERE фильтрует строки по условию.'],
 ['Что возвращает COUNT(*) без GROUP BY?','SELECT COUNT(*) FROM users;',['Число строк','Сумму возрастов','Последний идентификатор'],0,'COUNT(*) считает все строки результата.']]],
 ['Networks & Security','NET','#2e6384',[
 ['Какая служба обычно сопоставляет доменное имя с IP-адресом?','example.com → IP',['DNS','USB','SQL'],0,'DNS позволяет получить IP-адрес по доменному имени.'],
 ['Что лучше защищает учётную запись при утечке пароля?','Выбери дополнительную меру защиты.',['Короткий пароль','Второй фактор входа','Тот же пароль везде'],1,'Второй фактор требует дополнительного подтверждения входа.']]],
 ['Computational Logic','∧ ∨','#a24c20',[
 ['Чему равно выражение?','(True and False) or True',['True','False','Ошибка'],0,'Скобки дают False, затем False or True даёт True.'],
 ['Какая операция истинна, только если истинны оба входа?','A = True, B = True',['OR','XOR','AND'],2,'AND требует истинности обоих входов.']]]
];
const dojoTracks=dojoTopics.map(([name,icon,color,rows],i)=>{
 const key='topic'+i;
 copy[key]=[name,name,name];
 const ids=rows.map(([question,display,options,key,why])=>questions.push({topic:name,question,display,options,key,why})-1);
 if(i===1)ids.unshift(0,1,2,8,9);
 return {key,name,icon,color,ids};
});
let dojoSaved={}; try{dojoSaved=JSON.parse(localStorage.getItem(profilePrefix+'onboarding'))||{}}catch{}
const dojoPrefs={done:false,topics:[],methods:[],suit:'ninja',color:'#7C3AED',...dojoSaved};
const dojoMethods=['Решать задачи','Читать конспекты','Проверять себя карточками','Заниматься с ИИ-тренером'];
function persistDojo(){saveDojo();renderDojo();}
function saveDojo(){try{localStorage.setItem(profilePrefix+'onboarding',JSON.stringify(dojoPrefs))}catch{}}
function renderDojo(){
 state.suit=['ninja','architect','scholar'].includes(dojoPrefs.suit)?dojoPrefs.suit:'ninja';
 state.bandColor=/^#[0-9a-f]{6}$/i.test(dojoPrefs.color)?dojoPrefs.color:'#7C3AED';
 document.querySelector('.dojo-symbol').innerHTML=getDojoByteSVG(learning.size?'study':'sleeping');
 el('dojoTopics').innerHTML='<div class="sectionbar"><h2>My Informatics Topics</h2><button id="changeTopics" class="mark">⇄ Change topics</button></div><div class="topic-grid">'+[...dojoTracks].sort((a,b)=>Number(dojoPrefs.topics.includes(b.key))-Number(dojoPrefs.topics.includes(a.key))).map(x=>'<button class="topic-tile" data-topic="'+x.key+'" style="--topic:'+x.color+'"><strong>'+x.name+'</strong><span>Open · '+x.ids.length+'</span><i aria-hidden="true">'+escapeHtml(x.icon)+'</i></button>').join('')+'</div>';
 el('changeTopics').onclick=()=>showSurvey(false);
 document.querySelectorAll('[data-topic]').forEach(button=>button.onclick=()=>{const track=dojoTracks.find(x=>x.key===button.dataset.topic);openTopicDetail(track)});
 el('dojoTutor').innerHTML='<div class="dojo-feature"><div>'+getDojoByteSVG('sleeping')+'</div><section><h2>'+t('aiName')+'</h2><p>Задай свой вопрос о коде или попроси объяснить тему.</p><button id="dojoTutorOpen" class="primary">'+t('aiQuestion')+'</button></section></div>';
 el('dojoTutorOpen').onclick=openTutor;
 el('dojoMascot').innerHTML='<div class="dojo-feature"><div>'+getDojoByteSVG('front')+'</div><section><h2>Настрой DojoByte</h2><label>Костюм <select id="byteSuit"><option value="ninja">Ниндзя</option><option value="architect">Архитектор</option><option value="scholar">Учёный</option></select></label> <label>Повязка <input id="byteColor" type="color"></label></section></div><div class="pose-list">'+['front','study','happy','thinking','navigating','sleeping'].map((pose,i)=>'<button class="mark" data-pose="'+pose+'">'+['Приветствие','Учёба','Радость','Размышление','Поиск','Сон'][i]+'</button>').join('')+'</div>';
 el('byteSuit').value=state.suit;el('byteColor').value=state.bandColor;
 const customize=(control,key)=>{control.onchange=()=>{dojoPrefs[key]=control.value;saveDojo();state[key==='color'?'bandColor':key]=control.value;document.querySelector('#dojoMascot .dojo-feature > div').innerHTML=getDojoByteSVG('front');document.querySelector('.dojo-symbol').innerHTML=getDojoByteSVG('study');el('dojoTutor').querySelector('.dojo-feature > div').innerHTML=getDojoByteSVG('sleeping');}};
 customize(el('byteSuit'),'suit');customize(el('byteColor'),'color');
 document.querySelectorAll('[data-pose]').forEach(b=>b.onclick=()=>document.querySelector('#dojoMascot .dojo-feature > div').innerHTML=getDojoByteSVG(b.dataset.pose));
}
function showSurvey(first){
 const dialog=el('dojoIntro');
 const methods=new Set(dojoPrefs.methods),topics=new Set(dojoPrefs.topics);
 let step=first?0:2;
 function draw(){
  const sections=[['Добро пожаловать в InformaticsDojo',[]],['Как хочешь учиться?',dojoMethods.map((x,i)=>[i,x])],['Что будешь изучать?',dojoTracks.map(x=>[x.key,x.name])]];
  const [title,items]=sections[step],set=step===1?methods:topics;
  dialog.innerHTML='<div class="intro-byte">'+getDojoByteSVG(['front','study','happy'][step])+'</div><h2 id="introTitle">'+title+'</h2>'+items.map(([id,label],i)=>'<label class="survey-choice"><input type="checkbox" value="'+i+'" '+(set.has(id)?'checked':'')+'>'+label+'</label>').join('')+'<div class="chat-actions">'+(step?'<button id="surveyAll" class="mark">Выбрать всё</button>':'')+'<button id="surveyNext" class="primary">'+(step===2?'Готово':'Продолжить')+'</button></div>';
  dialog.querySelectorAll('input').forEach(input=>input.onchange=()=>{const id=items[Number(input.value)][0];input.checked?set.add(id):set.delete(id)});
  if(step)el('surveyAll').onclick=()=>{items.forEach(([id])=>set.add(id));draw();el('surveyNext').focus()};
  el('surveyNext').onclick=()=>{if(step<2){step++;draw();dialog.querySelector('input').focus();return}
    dojoPrefs.done=true;dojoPrefs.topics=[...topics];dojoPrefs.methods=[...methods];dialog.close();persistDojo();el('changeTopics').focus();
  };
 }
 draw();dialog.showModal();
}



