const topicGuides=[
 ['Классы описывают данные и поведение объектов. Экземпляр — отдельный объект, созданный вызовом класса.','Раздели определение класса и его вызов. Найди, какие атрибуты записывает __init__, затем проследи вызов метода и его return.','class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def add(self):\n        self.value += 1','https://docs.python.org/3/tutorial/classes.html'],
 ['Алгоритм — порядок действий для решения задачи. Сложность показывает, как растёт число операций при увеличении входа.','Назови размер входа n. Найди повторяемую операцию и посчитай, сколько раз она выполняется в худшем случае. Последовательные шаги складывай, независимые вложенные циклы перемножай.','Один проход по n элементам → O(n)\nДва вложенных прохода по n → O(n²)\nДеление области поиска пополам → O(log n)','https://en.wikipedia.org/wiki/Time_complexity'],
 ['Процессор выполняет команды, RAM хранит рабочие данные, SSD сохраняет файлы после отключения питания.','Определи, идёт ли речь об обработке данных, временной памяти или постоянном хранении. Для двоичных чисел подпиши веса разрядов справа налево: 1, 2, 4, 8…','1010₂ = 8 + 2 = 10₁₀','https://en.wikipedia.org/wiki/Computer_architecture'],
 ['Реляционная база хранит данные в таблицах. SQL позволяет выбирать, фильтровать, соединять и группировать строки.','Начни с FROM, затем отбери строки через WHERE. GROUP BY объединяет строки, а COUNT и SUM считают значения в группах.','SELECT city, COUNT(*)\nFROM users\nWHERE age >= 18\nGROUP BY city;','https://www.postgresql.org/docs/current/tutorial-select.html'],
 ['Сеть соединяет устройства. DNS находит адрес по имени. HTTPS использует TLS для защиты соединения.','Проследи путь запроса: имя → адрес → соединение → ответ. В задачах по защите сначала назови угрозу и затем выбери меру, которая её ограничивает.','DNS: имя → IP\nHTTPS: HTTP поверх TLS\nMFA: второй фактор при входе','https://en.wikipedia.org/wiki/Computer_network'],
 ['Логические операции работают со значениями True и False. AND требует оба истинных входа, OR — хотя бы один, NOT меняет значение на противоположное.','Начни со скобок. Для двух переменных выпиши четыре пары значений и вычисли выражение в каждой строке.','True AND False → False\nTrue OR False → True\nNOT True → False','https://en.wikipedia.org/wiki/Truth_table']
];
const moreTopicTasks=[
 [['Какой метод обычно задаёт начальное состояние экземпляра?','class Counter: …',['__init__','__len__','print'],0,'__init__ вызывается при создании экземпляра.'],['Что означает self в методе экземпляра?','def add(self): …',['Текущий объект','Модуль Python','Класс родителя'],0,'self — ссылка на объект, чей метод вызван.'],['Как объявить наследование Dog от Animal?','Python',['class Animal(Dog):','class Dog(Animal):','Dog = import Animal'],1,'В круглых скобках после имени класса указывают базовый класс.']],
 [['Какова сложность двух вложенных циклов по n итераций каждый?','for i in range(n):\n    for j in range(n): …',['O(n)','O(n²)','O(log n)'],1,'На каждую из n внешних итераций приходится n внутренних.'],['Какова сложность поиска делением отсортированного массива пополам?','n → n/2 → n/4 → …',['O(log n)','O(n²)','O(n)'],0,'Число делений до одного элемента растёт логарифмически.']],
 [['Сколько различных комбинаций можно записать тремя битами?','000 … 111',['6','8','9'],1,'У каждого из трёх битов два значения: 2³ = 8.'],['Какой блок процессора выполняет арифметические и логические операции?','CPU',['SSD','DNS','ALU'],2,'ALU — арифметико-логическое устройство.'],['Сколько битов в байте?','1 B',['4','8','16'],1,'Один байт содержит восемь битов.']],
 [['Какой оператор сортирует строки?','SELECT name FROM users …',['ORDER BY','WHERE','GROUP BY'],0,'ORDER BY задаёт порядок строк результата.'],['Какая функция находит среднее?','SELECT …(price) FROM products;',['MAX','COUNT','AVG'],2,'AVG вычисляет среднее ненулевых значений в смысле SQL NULL.'],['Как объединить строки двух таблиц по общему ключу?','users.id = orders.user_id',['JOIN','LIMIT','DROP'],0,'JOIN соединяет строки по условию.']],
 [['Какой протокол защищает HTTP-соединение в HTTPS?','HTTPS',['TLS','DNS','ARP'],0,'TLS шифрует соединение и позволяет проверить подлинность сервера.'],['Что стоит сделать при подозрительном письме с запросом пароля?','Письмо просит войти по незнакомой ссылке.',['Ввести пароль','Открыть сервис через знакомый адрес','Переслать пароль в ответ'],1,'Открой сервис через известный адрес и проверь уведомление там.'],['Какой адрес обозначает текущий компьютер в IPv4?','IPv4',['127.0.0.1','8.8.8.8','1.1.1.1'],0,'127.0.0.1 — адрес обратной петли.']],
 [['Чему равно NOT False?','NOT False',['True','False','Ошибка'],0,'NOT инвертирует логическое значение.'],['Когда XOR даёт True?','A XOR B',['Когда оба входа равны','Когда входы различны','Только при False и False'],1,'Исключающее ИЛИ истинно, когда ровно один вход истинен.'],['Как по закону де Моргана раскрыть NOT (A AND B)?','NOT (A AND B)',['NOT A AND NOT B','A OR B','NOT A OR NOT B'],2,'Отрицание конъюнкции равно дизъюнкции отрицаний.']]
];
for(const [i,track] of dojoTracks.entries()){
 for(const [question,display,options,key,why] of moreTopicTasks[i]){
  track.ids.push(questions.push({topic:track.name,question,display,options,key,why,localized:{}})-1);
 }
}
function openTopicDetail(track){
 const dialog=el('topicDialog'),body=el('topicBody');
 const [intro,steps,example,link]=topicGuides[dojoTracks.indexOf(track)];
 el('topicTitle').textContent=track.name;
 function tab(docs){
  el('topicTasks').setAttribute('aria-pressed',String(!docs));el('topicDocs').setAttribute('aria-pressed',String(docs));
  if(docs){
   body.innerHTML='<h3>Что это</h3><p>'+intro+'</p><h3>Как решать</h3><p>'+steps+'</p><pre class="code">'+escapeHtml(example)+'</pre><a target="_blank" rel="noopener" href="'+link+'">Читать подробнее</a>';
  }else{
   body.innerHTML='<ul>'+track.ids.map(id=>'<li>'+escapeHtml(card(id).question)+'</li>').join('')+'</ul><button class="primary" id="topicStart">Начать тренировку · '+track.ids.length+'</button>';
   el('topicStart').onclick=()=>{dialog.close();openTrack(track.key,track.ids)};
  }
 }
 el('topicTasks').onclick=()=>tab(false);el('topicDocs').onclick=()=>tab(true);
 tab(false);dialog.showModal();
}
