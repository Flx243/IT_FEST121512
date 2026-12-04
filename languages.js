'use strict';
const translations = {
en: [
 ['Variables','What is the value of x after this code runs?','Add 2 to the old value, 3, and store 5 back in x.'],
 ['Loops','How many times does the program print the signal?','Each of the four loop iterations prints the signal once.'],
 ['Conditions','What result does a student with 70 points receive?','The ≥ comparison includes equality. A score of 69 fails, but 70 passes.',['Pass','Fail']],
 ['Input and output','The program adds two integers. What does it output?','Both values are numbers, so 19 + 27 = 46.'],
 ['Indices','Which colour does the program print?','Indices start at zero, so index 1 selects the second colour.',['lime','kiwi','mint']],
 ['Strings','Words longer than 10 letters become their first letter, the number of inner letters and their last letter. How is this word written?','There are 11 letters, with nine between p and g.'],
 ['Accumulation','What does the program output?','Only even numbers pass the test. Their sum is 8 + 4 = 12.'],
 ['Stacks','Which letter remains on top of the stack?','B is removed first, then D. A and C remain, with C on top.'],
 ['Prefix sums','P[k] stores the sum of the first k elements. Find the sum from the third to the fifth element, inclusive.','Subtract the first two elements from the first five: P[5] − P[2] = 22 − 10 = 12.'],
 ['Binary search','Which index is probed on the second step when searching for 14? Indices start at zero and both bounds are inclusive.','The first midpoint is 3 and a[3] = 11. The next interval is 4 through 6, with midpoint 5.'],
 ['Greedy algorithms','Each group must travel together. What is the minimum number of four-seat taxis needed?','Each group of three needs its own car. The pair needs a fourth car. The single passenger can join any group of three.'],
 ['Dynamic programming','How many ways lead from step 0 to step 6 if step 4 is closed? You can move up one or two steps and jump over the closed step.','The path counts for steps 0 through 6 are 1, 1, 2, 3, 0, 3, 3. Add the previous two counts for each open step.'],
 ['Shortest path','What is the minimum cost of a path from A to D in this directed graph?','A → C → B → D costs 2 + 1 + 4 = 7. Both two-edge paths cost 10.'],
 ['Subsequences','What is the length of the longest strictly increasing subsequence? You may skip elements while preserving their order.','One solution is 1, 2, 3, 7. The maximum lengths ending at each position are 1, 1, 2, 2, 3, 4.'],
 ['Knapsack','What is the maximum total value that fits in a 7 kg bag? Each item can be used once. Each pair gives weight in kg and value in points.','C and D weigh 7 kg and score 13. Among the other feasible pairs, A and B score the most, 11. Any three items are too heavy.']
],
kk: [
 ['Айнымалылар','Код орындалғаннан кейін x мәні нешеге тең болады?','Бастапқы 3 мәніне 2 қосылады да, шыққан 5 саны x айнымалысына жазылады.'],
 ['Циклдер','Бағдарлама сигналды неше рет шығарады?','Цикл төрт рет орындалады. Әр айналымда бір сигнал шығады.'],
 ['Шарттар','70 ұпай жинаған оқушы қандай нәтиже алады?','≥ белгісі теңдікті де қамтиды. 69 ұпай жеткіліксіз, ал 70 ұпай шартқа сай.',['Өтті','Өтпеді']],
 ['Енгізу және шығару','Бағдарлама екі бүтін санды қосады. Экранға не шығады?','Екі мән де сан. Олардың қосындысы 19 + 27 = 46.'],
 ['Индекстер','Бағдарлама қай түсті шығарады?','Индекстер нөлден басталады. Индексі 1 болатын элемент тізімде екінші тұр.',['лайм','киви','жалбыз']],
 ['Жолдар','10 әріптен ұзын сөзді бірінші әрпі, арадағы әріп саны және соңғы әрпі арқылы қысқартады. Мына сөз қалай жазылады?','Сөзде 11 әріп бар. p мен g арасында 9 әріп тұр.'],
 ['Қосынды','Бағдарлама қандай сан шығарады?','Шартқа тек жұп сандар сай келеді. Олардың қосындысы 8 + 4 = 12.'],
 ['Стек','Стектің төбесінде қай әріп қалады?','Алдымен B, содан кейін D алынады. Стекте A және C қалады, төбесінде C тұр.'],
 ['Префикстік қосындылар','P[k] алғашқы k элементтің қосындысын сақтайды. Үшінші элементтен бесінші элементке дейінгі қосындыны тап.','Алғашқы бес элементтің қосындысынан алғашқы екеуінің қосындысын азайтамыз: P[5] − P[2] = 12.'],
 ['Екілік іздеу','14 санын іздеудің екінші қадамында қай индекс тексеріледі? Индекстер нөлден басталады, екі шекара да аралыққа кіреді.','Алғашқы ортаңғы индекс 3, ал a[3] = 11. Келесі аралық 4 пен 6 арасында, ортаңғы индексі 5.'],
 ['Ашкөз алгоритм','Әр топ бірге жүруі керек. Барлығына кемінде неше төрт орындық такси қажет?','Үш адамдық үш топқа үш көлік керек. Екі адамдық топқа тағы бір көлік қажет. Жалғыз жолаушы үш адамдық кез келген топқа қосыла алады.'],
 ['Динамикалық бағдарламалау','Төртінші басқыш жабық болса, нөлінші басқыштан алтыншысына неше жолмен жетуге болады? Бір не екі басқыш аттауға және жабық басқыштан секіріп өтуге болады.','0-ден 6-ға дейінгі басқыштарға жету жолдарының саны: 1, 1, 2, 3, 0, 3, 3. Әр ашық басқыш үшін алдыңғы екі мәнді қосамыз.'],
 ['Ең қысқа жол','Мына бағытталған графта A-дан D-ға баратын жолдың ең аз құны қанша?','A → C → B → D жолының құны 2 + 1 + 4 = 7. Екі қырдан тұратын екі жолдың да құны 10.'],
 ['Ішкі тізбектер','Ең ұзын қатаң өспелі ішкі тізбектің ұзындығы қандай? Ретін сақтай отырып, элементтерді өткізіп жіберуге болады.','Бір шешімі — 1, 2, 3, 7. Әр орында аяқталатын ең ұзын тізбектердің ұзындықтары: 1, 1, 2, 2, 3, 4.'],
 ['Арқа қоржын','Сыйымдылығы 7 кг қоржынға ең көбі қанша ұпайлық зат сыяды? Әр затты бір рет алуға болады. Жұпта салмақ пен ұпай берілген.','C және D бірге 7 кг тартады және 13 ұпай береді. Қалған жарамды жұптардың ең тиімдісі — A мен B, 11 ұпай. Кез келген үш зат тым ауыр.']
]};
const copy = {
 language:['Язык','Language','Тіл'],code:['Язык кода','Code language','Код тілі'],zoom:['Масштаб','Zoom','Масштаб'],vision:['Для слабовидящих','Low vision','Нашар көретіндерге'],
 heading:['Тренажёр алгоритмов','Algorithm dojo','Алгоритмдер тренажері'],intro:['Выбери уровень и пройди раунд в своём темпе.','Pick a level and practise at your own pace.','Деңгейді таңдап, өз қарқыныңмен жаттық.'],
 heading2:['Выбери уровень','Choose your level','Деңгей таңда'],easy:['Лёгкий','Easy','Жеңіл'],medium:['Средний','Medium','Орташа'],hard:['Сложный','Hard','Күрделі'],
 easyDesc:['Проследи, как меняется переменная, сколько раз работает цикл и какую ветку выбирает программа.','Trace a variable, count loop iterations and follow a decision.','Айнымалының өзгерісін, циклдің қайталануын және шарттың орындалуын бақыла.'],mediumDesc:['Разбери стек, префиксные суммы и шаги бинарного поиска.','Work through stacks, prefix sums and binary search.','Стекті, префикстік қосындыларды және екілік іздеуді талда.'],hardDesc:['Найди кратчайший путь и выбери лучшее решение при ограничениях.','Find the shortest path and optimise under constraints.','Ең қысқа жолды тап және шектеулерге сай тиімді шешім таңда.'],
 three:['3 задачи','3 questions','3 есеп'],five:['5 задач','5 questions','5 есеп'],extra:['Лёгкий · Закрепление','Easy · Extra practice','Жеңіл · Бекіту'],more:['Закрепить ещё на 2 задачах','Practise with 2 more questions','Тағы 2 есеппен бекіту'],
 lab:['Разобрать по шагам','Explore step by step','Қадамдап талдау'],labHelp:['Измени входное значение и проследи, что напечатает программа.','Change the input and step through the program to see its output.','Кіріс мәнін өзгертіп, бағдарламаның не шығаратынын қадамдап бақыла.'],
 inputX:['Начальное x','Starting x','Бастапқы x'], inputN:['Число повторений','Number of iterations','Қайталау саны'],inputScore:['Баллы ученика','Student score','Оқушының ұпайы'],
 step:['Шаг','Step','Қадам'],prevStep:['Назад','Previous','Артқа'],nextStep:['Вперёд','Next step','Алға'],output:['Вывод','Output','Нәтиже'],memory:['Переменные','Variables','Айнымалылар'],silent:['Пока пусто','No output yet','Әзірге бос'],stopped:['Цикл завершён','Loop finished','Цикл аяқталды'],line:['Строка','Line','Жол'],
 case:['Кейс школьной лиги','School league case','Мектеп лигасының кейсі'],caseDesc:['Три исходные задачи Co-Pilot 2026','Three original Co-Pilot 2026 questions','Co-Pilot 2026 сайысының үш бастапқы есебі'],
 saved:['Мои закладки','My bookmarks','Менің бетбелгілерім'],empty:['Отмечай задачи во время раунда, чтобы повторить их здесь.','Bookmark questions during a round to practise them here.','Есептерді осында қайталау үшін раунд кезінде бетбелгі қой.'],
 count:['Задач','Questions','Есеп саны'],begin:['Начать','Start','Бастау'],resume:['Продолжить','Resume','Жалғастыру'],result:['Результат','Result','Нәтиже'],back:['Все уровни','All levels','Барлық деңгейлер'],
 map:['Карта раунда','Round map','Раунд картасы'],progress:['Прогресс','Progress','Барысы'],first:['Первая попытка','First attempt','Алғашқы талпыныс'],retry:['Повтор','Retry','Қайталау'],correct:['Верно','Correct','Дұрыс'],wrong:['Ошибка','Incorrect','Қате'],now:['Сейчас','Current','Қазір'],later:['Далее','Upcoming','Алда'],
 checked:['Проверено','Checked','Тексерілді'],score:['Верных ответов','Correct answers','Дұрыс жауаптар'],done:['Раунд завершён','Round complete','Раунд аяқталды'],win:['Отлично! Все задачи решены','Well done! All questions solved','Жарайсың! Барлық есепті шығардың'],
 again:['Повторить ошибки','Retry missed questions','Қате кеткен есептерді қайталау'],restart:['Начать заново','Start again','Қайта бастау'],question:['Задача','Question','Есеп'],answer:['Правильный ответ','Correct answer','Дұрыс жауап'],next:['Следующая задача','Next question','Келесі есеп'],show:['Показать результат','Show result','Нәтижені көру'],check:['Проверить ответ','Check answer','Жауапты тексеру'],
 add:['В закладки','Bookmark','Бетбелгіге қосу'],remove:['В закладках','Bookmarked','Бетбелгіге қосылды'],source:['По мотивам','Adapted from','Негізге алынған есеп'],original:['Авторская задача','Original question','Авторлық есеп'],bank:['Банк задач','Question bank','Есептер жинағы'], workspace:['Учебный терминал','Practice terminal','Оқу терминалы']
};
