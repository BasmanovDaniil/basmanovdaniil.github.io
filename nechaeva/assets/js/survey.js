const STORAGE_KEY = "nechaeva_survey_v1";
const GOOGLE_SCRIPT_URL = "";

const Q17_COLUMNS = [
  { label: "Совсем нет", points: 0 },
  { label: "Немного", points: 1 },
  { label: "Умеренно", points: 2 },
  { label: "Сильно", points: 3 },
  { label: "Очень сильно", points: 4 }
];

const Q17_ROWS = [
  "Головные боли",
  "Нервозность или внутренняя дрожь",
  "Повторяющиеся неприятные неотвязные мысли",
  "Слабость или головокружения",
  "Потеря сексуального влечения или удовольствия",
  "Чувство недовольства другими",
  "Ощущение, что кто-то другой может управлять Вашими мыслями",
  "Ощущение, что почти во всех Ваших неприятностях виноваты другие",
  "Проблемы с памятью",
  "Ваша небрежность или неряшливость",
  "Легко возникающая досада или раздражение",
  "Боли в сердце или в грудной клетке",
  "Чувство страха в открытых местах или на улице",
  "Упадок сил или заторможенность",
  "Мысли о том, чтобы покончить с собой",
  "То, что Вы слышите голоса, которых не слышат другие",
  "Дрожь",
  "Чувство, что большинству людей нельзя доверять",
  "Плохой аппетит",
  "Слезливость",
  "Застенчивость или скованность в общении с лицами другого пола",
  "Ощущение, что Вы в западне или пойманы",
  "Неожиданный и беспричинный страх",
  "Вспышки гнева, которые Вы не могли сдержать",
  "Боязнь выйти из дома одному",
  "Чувство, что Вы сами во многом виноваты",
  "Боли в пояснице",
  "Ощущение, что что-то Вам мешает сделать что-либо",
  "Чувство одиночества",
  "Подавленное настроение, \"хандра\"",
  "Чрезмерное беспокойство по разным поводам",
  "Отсутствие интереса к чему бы то ни было",
  "Чувство страха",
  "То, что Ваши чувства легко задеть",
  "Ощущение, что другие проникают в Ваши мысли",
  "Ощущение, что другие не понимают Вас или не сочувствуют Вам",
  "Ощущение, что люди недружелюбны или Вы им не нравитесь",
  "Необходимость делать все очень медленно, чтобы не допустить ошибки",
  "Сильное или учащенное сердцебиение",
  "Тошнота или расстройство желудка",
  "Ощущение, что Вы хуже других",
  "Боли в мышцах",
  "Ощущение, что другие наблюдают за Вами или говорят о Вас",
  "То, что Вам трудно заснуть",
  "Потребность проверять и перепроверять то, что вы делаете",
  "Трудности в принятии решения",
  "Боязнь езды в автобусах, метро или поездах",
  "Затруднённое дыхание",
  "Приступы жара или озноба",
  "Необходимость избегать некоторых мест или действий, т.к. они Вас пугают",
  "То, что Вы легко теряете мысль",
  "Онемение или покалывание в различных частях тела",
  "Комок в горле",
  "Ощущение, что будущее безнадёжно",
  "То, что Вам трудно сосредоточится",
  "Ощущение слабости в различных частях тела",
  "Ощущение напряжённости или взвинченности",
  "Тяжесть в конечностях",
  "Мысли о смерти",
  "Переедание",
  "Ощущение неловкости, когда люди наблюдают за Вами или говорят о Вас",
  "То, что у Вас в голове чужие мысли",
  "Импульсы причинять телесные повреждения или вред кому-либо",
  "Бессонница по утрам",
  "Потребность повторять действия: прикасаться, мыться, перечитывать и т.д. и т.п.",
  "Беспокойный и тревожный сон",
  "Импульсы ломать или крушить что-нибудь",
  "Наличие у вас идей или верований, которые не разделяют другие",
  "Чрезмерная застенчивость при общении с другими",
  "Чувство неловкости в людных местах (магазинах, кинотеатрах)",
  "Чувство, что всё, что бы Вы ни делали, требует больших усилий",
  "Приступы ужаса или паники",
  "Чувство неловкости, когда Вы едите и пьёте на людях",
  "То, что Вы часто вступаете в спор",
  "Нервозность, когда Вы остались одни",
  "То, что другие недооценивают Ваши достижения",
  "Чувство одиночества, даже когда Вы с другими людьми",
  "Такое сильное беспокойство, что Вы не могли усидеть на месте",
  "Ощущение собственной никчемности",
  "Ощущение, что с Вами произойдёт что-то плохое",
  "То, что Вы кричите или швыряетесь вещами",
  "Боязнь, что Вы упадёте в обморок на людях",
  "Ощущение, что люди злоупотребляют Вашим доверием, если Вы им позволите",
  "Нервировавшие Вас сексуальные мысли",
  "Мысли, что Вы должны быть наказаны за ваши грехи",
  "Кошмарные мысли или видения",
  "Мысли о том, что с вашим телом что-то не в порядке",
  "То, что Вы не чувствуете близости ни к кому",
  "Чувство вины",
  "Мысли о том, что с Вашим рассудком творится что-то неладное"
];

const Q18_SCALE = ["3", "2", "1", "0", "1", "2", "3"];
const Q18_ROWS = [
  ["Обычно мне очень скучно", "Обычно я полон энергии"],
  ["Жизнь кажется мне всегда волнующей и захватывающей", "Жизнь кажется мне совершенно спокойной и рутинной"],
  ["В жизни я не имею определенных целей и намерений", "В жизни я имею очень ясные цели и намерения"],
  ["Моя жизнь представляется мне крайне бессмысленной и бесцельной", "Моя жизнь представляется мне вполне осмысленной и целеустремлённой"],
  ["Каждый день кажется мне всегда новым и непохожим на другие", "Каждый день кажется мне совершенно похожим на другие"],
  ["Когда я уйду на пенсию, я займусь интересными вещами, которыми всегда мечтал заняться", "Когда я уйду на пенсию, я постараюсь не обременять себя никакими заботами"],
  ["Моя жизнь сложилась именно так, как я мечтал", "Моя жизнь сложилась совсем не так как я мечтал"],
  ["Я не добился успехов в осуществлении своих жизненных планов", "Я осуществил многое из того, что было мною запланировано в жизни"],
  ["Моя жизнь пуста и неинтересна", "Моя жизнь наполнена интересными делами"],
  ["Если бы мне пришлось подводить сегодня итог моей жизни, то я бы сказал, что она была вполне осмысленной", "Если бы мне пришлось подводить сегодня итог моей жизни, то я бы сказал, что она не имела смысла"],
  ["Если бы я мог выбирать, то я бы построил свою жизнь совершенно иначе", "Если бы я мог выбирать, то я бы прожил жизнь еще раз так же, как живу сейчас"],
  ["Когда я смотрю на окружающий меня мир, он часто приводит меня в растерянность и беспокойство", "Когда я смотрю на окружающий меня мир, он совсем не вызывает у меня беспокойства и растерянности"],
  ["Я человек очень обязательный", "Я человек совсем не обязательный"],
  ["Я полагаю, что человек имеет возможность осуществить свой жизненный выбор по своему желанию", "Я полагаю, что человек лишен возможности выбирать из-за влияния природных способностей и обстоятельств"],
  ["Я определенно могу назвать себя целеустремленным человеком", "Я не могу назвать себя целеустремлённым человеком"],
  ["В жизни а еще не нашел своего призвания и ясных целей", "В жизни я нашёл своё призвание и цели"],
  ["Мои жизненные взгляды еще не определились", "Мои жизненные взгляды вполне определились"],
  ["Я считаю, что мне удалось найти призвание и интересные цели в жизни", "Я едва ли способен найти призвание и интересные цели в жизни"],
  ["Моя жизнь в моих руках, и я сам управляю ею", "Моя жизнь неподвластна мне и она управляется внешними событиями"],
  ["Мои повседневные дела приносят мне удовольствие и удовлетворение", "Мои повседневные дела приносят мне сплошные неприятности и переживания"]
];

const Q19_COLUMNS = ["Да", "Нет"];
const Q19_ROWS = [
  "Члены семьи оказывают реальную помощь и поддержку друг другу",
  "Члены семьи часто скрывают свои чувства",
  "Мы много ссоримся в нашей семье",
  "Мы не очень часто делаем что-либо самостоятельно в нашей семье",
  "Мы считаем это важным - быть лучшим в любом деле, которое делаешь",
  "Мы часто говорим о социальных и политических проблемах",
  "Мы проводим большую часть времени выходных дней и вечеров дома",
  "Члены моей семьи часто слушают лекции на морально-этические темы",
  "Вся деятельность нашей семьи тщательно планируется",
  "У нас редко командуют членами семьи",
  "Мы часто дома убиваем время",
  "В своем доме мы говорим всё, что хотим",
  "Члены семьи редко открыто сердятся",
  "В нашей семье очень поощряется независимость",
  "Жизненный успех очень важен в нашей семье",
  "Мы редко ходим на лекции, концерты или спектакли",
  "Друзья часто навещают нас",
  "Мы считаем, что семья не несет ответственности за своих членов",
  "Мы, как правило, очень опрятны и организованы",
  "Число правил, которыми мы следуем в нашей семье, очень невелико",
  "Мы вкладываем много энергии в наши домашние дела",
  "Трудно «разрядиться» дома, не расстроив кого-нибудь",
  "Члены семьи иногда настолько разозлятся, что швыряют вещи",
  "Мы обдумываем наши дела в одиночку в нашей семье",
  "Для нас не очень важно, сколько зарабатывает человек",
  "В нашей семье считается важным узнать о новых и разнообразных вещах (придаётся большое значение информации)",
  "Никто в нашей семье активно не занимается спортом",
  "Мы часто говорим на морально-нравственные темы",
  "В нашем доме трудно найти вещь, когда она потребуется",
  "Один член семьи принимает большинство решений",
  "В нашей семье существует взаимопонимание",
  "Мы рассказываем друг другу о своих личных проблемах",
  "Члены семьи редко выходят из себя",
  "В нашей семье мы приходим и уходим, когда хотим",
  "Мы верим в соревнование и девиз: «пусть победит сильнейший»",
  "Мы не очень интересуемся культурной жизнью",
  "Мы часто ходим в кино, на стадион, туристические походы",
  "Мы не верим ни в рай ни в ад",
  "Быть пунктуальным в нашей семье очень важно",
  "В нашей семье все делается по раз и навсегда заведенным правилам",
  "У нас редко находятся добровольцы, когда что-то нужно сделать",
  "Если что-то надо сделать быстро, мы тут же собираемся и идём",
  "Члены семьи часто критикуют друг друга",
  "В нашей семье очень мало тайн",
  "Мы стремимся с каждым разом всё делать лучше и лучше",
  "У нас редко бывают интеллектуальные дискуссии",
  "Все в нашей семье имеют хобби и даже не одно",
  "У членов семьи строгие понятия о том, что правильно и неправильно",
  "В нашей семье все часто меняют мнения",
  "В нашей семье придается большое значение соблюдению правил",
  "Члены семьи оказывают реальную поддержку друг другу",
  "Если в нашей семье начнёшь жаловаться, кто-то обычно расстроится",
  "Члены семьи иногда могут ударить друг друга",
  "Каждый полагается сам на себя, если возникает какая-то проблема",
  "Нас мало волнуют продвижения по работе, школьные оценки и т.д.",
  "Кто-то из членов семьи играет на музыкальном инструменте",
  "Мы мало принимаем участия в развлекательных мероприятиях на работе или в школе",
  "Мы убеждены, что некоторые вещи надо принимать на веру",
  "Мы содержим квартиру в опрятности",
  "В семейных решениях все имеют право голоса",
  "В нашей семье не развит дух коллективизма",
  "Денежные дела в нашей семье обсуждаются открыто",
  "Если в нашей семье возникают разногласия, мы изо всех сил стараемся сгладить углы и сохранить мир",
  "Члены семьи усиленно поощряют друг друга отстаивать свои права",
  "В нашей семье мы не стремимся к успеху",
  "Члены семьи часто ходят в библиотеку",
  "Члены семьи иногда посещают курсы или берут уроки после школы по своим интересам",
  "В нашей семье у каждого свои понятия, что правильно, а что нет",
  "Обязанность каждого четко определена в нашей семье",
  "В нашей семье мы можем делать всё, что хотим",
  "Мы редко по настоящему ладим друг с другом",
  "Обычно мы следим за тем. что говорим друг другу",
  "Члены семьи часто пытаются превзойти друг друга",
  "В нашем доме трудно побыть одному, не обидев этим никого",
  "«Делу время, потехе - час-, такое правило в нашей семье",
  "Смотреть телевизор в нашей семье предпочитают чтению",
  "Члены семьи много общаются вне дома",
  "Наша семья придерживается строгих моральных правил",
  "В нашей семье с деньгами обращаются не очень бережно",
  "В нашем доме существуют довольно жёсткие правила",
  "В нашей семье всем уделяется много времени и внимания",
  "В нашей семье часто возникают спонтанные дискуссии",
  "Мы считаем, что повышением голоса ничего не добьешься",
  "В нашей семье не поощряется, чтобы каждый высказывался сам за себя",
  "Членов семьи часто сравнивают с другими по их успешности на работе или учебе",
  "Мы по настоящему любим музыку, живопись и литературу",
  "Главная форма развлечений у нас - телевизор и радио",
  "Мы верим в торжество справедливости",
  "Посуда у нас моется обычно сразу после еды",
  "В нашей семье ничто не проходит безнаказанно"
];

const Q20_COLUMNS = ["никогда", "почти никогда", "иногда", "часто", "очень часто"];
const Q20_ROWS = [
  "... расстраивались из-за того, что происходило неожиданно?",
  "...чувствовали, что не способны контролировать важные моменты своей жизни?",
  "... нервничали и испытывали стресс?",
  "... успешно справлялись с нервировавшими Вас жизненными трудностями?",
  "... эффективно справляетесь с важными изменениями, происходящими в Вашей жизни?",
  "... чувствовали уверенность в своей способности справляться с личными проблемами?",
  "... чувствовали, что всё идёт так, как это нужно Вам?",
  "... обнаруживали, что не можете справиться со всем, что Вам приходилось делать?",
  "... могли контролировать свою раздражительность?",
  "... чувствовали, что находитесь на вершине успеха?",
  "... злились из-за того, что происходило без контроля с Вашей стороны?",
  "... ловили себя на мыслях о том, что Вам предстоит выполнить?",
  "... могли контролировать то, на что тратите своё время?",
  "... чувствовали, что Вам не преодолеть всех скопившихся трудностей?"
];

const Q21_COLUMNS = [
  "совершенно не\u00a0согласен",
  "не\u00a0согласен",
  "не\u00a0совсем согласен",
  "в\u00a0общем\u2011то, согласен",
  "согласен",
  "полностью согласен"
];
const Q21_ROWS = [
  "Как правило, несчастья случаются с людьми из-за ошибок, которые они совершили",
  "Мне часто кажется, что во мне слишком мало хорошего",
  "В общем-то, судьба ко мне благосклонна",
  "Вряд ли что-то сможет помешать мне получить от жизни все, что я хочу",
  "Я полагаю, что людям доверять нельзя",
  "Непорядочные люди очень редко получают по заслугам",
  "У меня есть основания быть о себе невысокого мнения",
  "Мне кажется, что я не так удачлив(а), как большинство людей",
  "Как правило, я в состоянии действовать так, чтобы получить максимально благоприятный результат",
  "Я опасаюсь, что человек, которому я доверюсь, может предать меня",
  "Как правило, хорошим людям сопутствуют счастье и удача",
  "Можно сказать, что я себе нравлюсь",
  "Люди по природе своей недружелюбны и злы",
  "В моей жизни, как правило, не приходится рассчитывать на удачное стечение обстоятельств",
  "В целом, люди достойны доверия",
  "Полагаю, что я в силах сделать все возможное, чтобы предотвратить неудачи",
  "Меня вполне можно назвать интересным и привлекательным человеком",
  "По большому счету, людей не очень-то волнуют проблемы других",
  "Вряд ли я могу полностью довериться кому-либо",
  "Удача улыбается мне значительно реже, чем другим",
  "Если посмотреть внимательно, то увидишь, что мир полон добра",
  "В большинстве случаев хорошие люди получают то, что заслуживают в жизни",
  "Мои достоинства вполне перевешивают мои недостатки",
  "Я считаю, что в целом бессмысленно предпринимать какие-либо меры для защиты себя от неудач",
  "Фортуна слишком часто поворачивается ко мне спиной",
  "Сомневаюсь, что я в состоянии контролировать события, которые происходят в моей жизни",
  "Мне кажется, что если я буду откровенен(а) с людьми, они используют это против меня",
  "Я считаю, что мне часто везет",
  "С достойными, хорошими людьми неудачи случаются так же часто, как и с плохими",
  "Мне вполне по силам выбрать максимально выигрышную стратегию поведения в сложных жизненных ситуациях",
  "Люди в большинстве своем добры и готовы прийти на помощь",
  "Оглядываясь назад, я понимаю, что случай был ко мне благосклонен",
  "Доверять людям небезопасно",
  "Если человек совершает хорошие поступки, то судьба, как правило, к нему благосклонна",
  "В общем-то, я ценю себя достаточно высоко",
  "Я вполне везучий человек",
  "Сомневаюсь, что могу быть достаточно интересным(ой) и привлекательным(ой) для многих людей"
];

const PAGE2_QUESTIONS = [
  { id: "Q2", type: "single", label: "Пол", options: ["мужской", "женский"] },
  { id: "Q3", type: "text", label: "Возраст", inputmode: "numeric" },
  { id: "Q4", type: "single", label: "Образование", options: ["неполное среднее", "среднее", "среднее специальное", "незаконченное высшее", "высшее"] },
  { id: "Q5", type: "single", label: "Трудовая деятельность", options: ["не работаю в настоящее время", "работаю в настоящее время"] },
  { id: "Q6", type: "text", label: "Род деятельности" },
  { id: "Q7", type: "single", label: "В каком семейном положении Вы находитесь?", options: ["холост", "в официальном браке / в отношениях", "вдовец / вдова", "в разводе"] },
  { id: "Q8", type: "single", label: "Считаете ли Вы человека, с которым находитесь в официальном браке / в отношениях членом своей семьи?", options: ["да", "нет"], showIf: (a) => a.Q7 === "в официальном браке / в отношениях" },
  { id: "Q9", type: "single", label: "Есть ли у Вас дети?", options: ["да", "нет"] },
  { id: "Q10", type: "text", label: "Количество детей", inputmode: "numeric", showIf: (a) => a.Q9 === "да" },
  { id: "Q11", type: "text", label: "Возраст детей", showIf: (a) => a.Q9 === "да" },
  { id: "Q12", type: "single", label: "Наличие инвалидности", options: ["да", "нет"] },
  { id: "Q13", type: "single", label: "Употребление алкоголя", options: ["не употребляю", "редко (несколько раз в год)", "периодически (раз в неделю)", "регулярно (практически каждый день)"] },
  { id: "Q14", type: "single", label: "Употребление наркотиков", options: ["не употребляю", "редко (несколько раз в год)", "периодически (раз в неделю)", "регулярно (практически каждый день)"] },
  { id: "Q15", type: "multi", label: "Наличие у членов семьи (родителей, братьев, сестёр, супругов, детей)", options: ["инвалидности", "психических заболеваний", "алкогольной зависимости", "наркотической зависимости", "зависимости от азартных игр"] },
  { id: "Q16", type: "single", label: "Есть ли в Вашей жизни человек (родственник или член семьи) старше 18 лет, о котором Вы постоянно или периодически заботитесь, даёте эмоциональную поддержку, оказываете безмозмездную материальную помощь, помогаете в решении социально-бытовых вопросов в связи с наличием у него/неё инвалидности, психических заболеваний и/или зависимости?", options: ["да", "нет"] }
];

const TOTAL_PAGES = 11;

const PAGE_CONFIG = {
  3:  { type: "matrix", qid: "Q17", prompt: "В ТЕЧЕНИЕ ПОСЛЕДНЕЙ НЕДЕЛИ, ВКЛЮЧАЯ СЕГОДНЯ, НАСКОЛЬКО СИЛЬНО ВАС ТРЕВОЖИЛИ:", columns: Q17_COLUMNS.map(c => c.label), rows: Q17_ROWS, start: 0,  end: 30, scored: true },
  4:  { type: "matrix", qid: "Q17", prompt: "В ТЕЧЕНИЕ ПОСЛЕДНЕЙ НЕДЕЛИ, ВКЛЮЧАЯ СЕГОДНЯ, НАСКОЛЬКО СИЛЬНО ВАС ТРЕВОЖИЛИ:", columns: Q17_COLUMNS.map(c => c.label), rows: Q17_ROWS, start: 30, end: 60, scored: true },
  5:  { type: "matrix", qid: "Q17", prompt: "В ТЕЧЕНИЕ ПОСЛЕДНЕЙ НЕДЕЛИ, ВКЛЮЧАЯ СЕГОДНЯ, НАСКОЛЬКО СИЛЬНО ВАС ТРЕВОЖИЛИ:", columns: Q17_COLUMNS.map(c => c.label), rows: Q17_ROWS, start: 60, end: 90, scored: true },
  6:  { type: "bipolar", qid: "Q18", rows: Q18_ROWS, start: 0, end: Q18_ROWS.length },
  7:  { type: "matrix", qid: "Q19", prompt: "", columns: Q19_COLUMNS, rows: Q19_ROWS, start: 0,  end: 30, scored: false, milestone: "Половина пути позади" },
  8:  { type: "matrix", qid: "Q19", prompt: "", columns: Q19_COLUMNS, rows: Q19_ROWS, start: 30, end: 60, scored: false },
  9:  { type: "matrix", qid: "Q19", prompt: "", columns: Q19_COLUMNS, rows: Q19_ROWS, start: 60, end: 90, scored: false },
  10: { type: "matrix", qid: "Q20", prompt: "В ТЕЧЕНИЕ ПРОШЕДШЕГО МЕСЯЦА КАК ЧАСТО ВЫ...", columns: Q20_COLUMNS, rows: Q20_ROWS, start: 0, end: Q20_ROWS.length, scored: false, milestone: "Осталось совсем немного" },
  11: { type: "matrix", qid: "Q21", prompt: "Оцените, пожалуйста, насколько Вы согласны или не согласны с приведенными ниже утверждениями и отметьте одну из граф напротив каждого утверждения в соответствии со шкалой", columns: Q21_COLUMNS, rows: Q21_ROWS, start: 0, end: Q21_ROWS.length, scored: false, milestone: "Последний раздел — вы почти закончили" }
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.sessionId) parsed.sessionId = makeSessionId();
      if (!parsed.startedAt) parsed.startedAt = new Date().toISOString();
      return parsed;
    }
  } catch (_) {}
  return { page: 1, sessionId: makeSessionId(), startedAt: new Date().toISOString(), answers: {} };
}

function makeSessionId() {
  return (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + "-" + Math.random().toString(36).slice(2, 10));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
}

function computeScore() {
  // Scoring: S1 = sum of Q17 (0..4 per item, max 360)
  const q17 = state.answers.Q17 || {};
  let total = 0;
  let answered = 0;
  for (let i = 0; i < Q17_ROWS.length; i++) {
    const v = q17[i];
    if (v !== undefined && v !== null) {
      total += Number(v);
      answered++;
    }
  }
  return { s1Total: total, s1Max: 360, q17Answered: answered, q17Total: Q17_ROWS.length };
}

function pageToHash(page) {
  return page === "results" ? "#done" : `#page-${page}`;
}

function hashToPage(hash) {
  if (hash === "#done") return "results";
  const m = /^#page-(\d+)$/.exec(hash || "");
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1 && n <= TOTAL_PAGES ? n : null;
}

function pageOrder(page) {
  return page === "results" ? TOTAL_PAGES + 1 : Number(page) || 1;
}

function computeProgressPct() {
  if (state.page === "results") return 100;
  const a = state.answers || {};
  let answered = 0;
  PAGE2_QUESTIONS.forEach((q) => {
    const v = a[q.id];
    if (typeof v === "string" && v.trim().length > 0) answered++;
    else if (Array.isArray(v) && v.length > 0) answered++;
  });
  const matrixTotals = [
    ["Q17", Q17_ROWS.length],
    ["Q18", Q18_ROWS.length],
    ["Q19", Q19_ROWS.length],
    ["Q20", Q20_ROWS.length],
    ["Q21", Q21_ROWS.length]
  ];
  const baseDemoCount = PAGE2_QUESTIONS.filter((q) => !q.showIf).length;
  let total = baseDemoCount;
  matrixTotals.forEach(([qid, len]) => {
    total += len;
    if (a[qid]) answered += Object.keys(a[qid]).length;
  });
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
  return Math.min(99, Math.max(4, pct));
}

function updateProgress() {
  const progress = document.getElementById("progress");
  const bar = document.getElementById("progress-bar");
  const pct = computeProgressPct();
  if (bar) bar.style.width = `${pct}%`;
  if (progress) progress.setAttribute("aria-valuenow", String(pct));
}

function updateTopbarIndicator() {
  const indicator = document.getElementById("step-indicator");
  if (!indicator) return;
  if (state.page === "results") {
    indicator.textContent = "Завершено";
    return;
  }
  const cfg = PAGE_CONFIG[state.page];
  if (cfg) {
    const saved = state.answers[cfg.qid] || {};
    let answered = 0;
    for (let i = cfg.start; i < cfg.end; i++) {
      if (saved[i] !== undefined && saved[i] !== null) answered++;
    }
    const count = cfg.end - cfg.start;
    indicator.textContent = `Страница ${state.page} из ${TOTAL_PAGES} · ${answered} / ${count}`;
  } else {
    indicator.textContent = `Страница ${state.page} из ${TOTAL_PAGES}`;
  }
}

function normalizeValue(s) {
  return String(s).replace(/\u00a0/g, " ").replace(/\u2011/g, "-");
}

function render(direction = "fade", historyMode = "push") {
  const app = document.getElementById("app");

  if (historyMode === "push" || historyMode === "replace") {
    const targetHash = pageToHash(state.page);
    if (historyMode === "replace") {
      history.replaceState({ page: state.page }, "", targetHash);
    } else if (location.hash !== targetHash) {
      history.pushState({ page: state.page }, "", targetHash);
    }
  }

  window.scrollTo({ top: 0, behavior: "instant" });

  app.classList.remove("page-enter--forward", "page-enter--backward", "page-enter--fade");
  void app.offsetWidth;
  app.classList.add(`page-enter--${direction}`);

  if (state.page === "results") {
    updateTopbarIndicator();
    updateProgress();
    app.innerHTML = renderResults();
    bindResultsEvents();
    return;
  }

  updateTopbarIndicator();
  updateProgress();

  let content = "";
  const cfg = PAGE_CONFIG[state.page];
  if (state.page === 1) content = renderPage1();
  else if (state.page === 2) content = renderPage2();
  else if (cfg && cfg.type === "matrix") content = renderMatrixPage(cfg);
  else if (cfg && cfg.type === "bipolar") content = renderBipolarPage(cfg);

  app.innerHTML = content + renderNav();
  bindPageEvents();
  syncTopbarHeight();
}

function renderPage1() {
  return `
    <div class="card intro-text">
      <p>Здравствуйте!</p>
      <p>Мы, сотрудники НМИЦ психиатрии и неврологии им. В.М. Бехтерева, проводим исследование, направленное на изучение особенностей личностного и семейного функционирования людей, которые опекают родственников, страдающих психическими и соматическими расстройствами.</p>
      <p>В настоящее время нам необходимо сформировать контрольную группу. Основным критерием включения в неё является отсутствие у потенциального участника совершеннолетнего родственника или члена семьи, которому требуется постоянная эмоциональная и материальная поддержка.</p>
      <p>Приглашаем Вас принять участие в исследовании, которое займёт не более 30 минут. Ваши ответы останутся полностью анонимными, а обобщённые результаты будут использованы исключительно в научных целях.</p>
      <p>Заранее благодарим за ваш вклад и уделённое время!</p>
    </div>
    <p class="reassure-note">Ответы сохраняются автоматически — опрос можно прервать и продолжить позже.</p>`;
}

function renderPage2() {
  const a = state.answers;
  let baseNum = 0;
  const blocks = PAGE2_QUESTIONS.map((q) => {
    const isSub = Boolean(q.showIf);
    const numHtml = isSub ? "" : `<span class="q-num">${++baseNum}.</span>`;
    const subCls = isSub ? " q-block--sub" : "";
    const hidden = q.showIf && !q.showIf(a) ? " hidden" : "";
    let field = "";
    if (q.type === "text") {
      const val = a[q.id] || "";
      const im = q.inputmode ? ` inputmode="${q.inputmode}"` : "";
      field = `<input class="input-text" id="input-${q.id}" type="text" autocomplete="off" data-qid="${q.id}" value="${esc(val)}"${im}>`;
    } else if (q.type === "single") {
      field = `<div class="options">` + q.options.map((opt) => {
        const checked = a[q.id] === opt ? " checked" : "";
        return `<label class="opt"><input type="radio" name="${q.id}" data-qid="${q.id}" value="${esc(opt)}"${checked}><span>${esc(opt)}</span></label>`;
      }).join("") + `</div>`;
    } else if (q.type === "multi") {
      const selected = Array.isArray(a[q.id]) ? a[q.id] : [];
      field = `<div class="options">` + q.options.map((opt) => {
        const checked = selected.includes(opt) ? " checked" : "";
        return `<label class="opt"><input type="checkbox" data-qid="${q.id}" data-multi="1" value="${esc(opt)}"${checked}><span>${esc(opt)}</span></label>`;
      }).join("") + `</div>`;
    }
    const labelHtml = q.type === "text"
      ? `<label class="q-label" for="input-${q.id}">${numHtml}${esc(q.label)}</label>`
      : `<span class="q-label">${numHtml}${esc(q.label)}</span>`;
    return `
      <div class="q-block${subCls}" data-block="${q.id}"${hidden}>
        ${labelHtml}
        ${field}
      </div>`;
  }).join("");

  return `
    <div class="page-header">
      <h1>Общие сведения</h1>
    </div>
    <div class="card">${blocks}</div>`;
}

function renderMatrixPage(cfg) {
  const { qid, prompt, columns, rows, start, end, scored, milestone } = cfg;
  const saved = state.answers[qid] || {};
  const ths = columns.map((c, cIdx) => `<th data-col="${cIdx}">${esc(c)}</th>`).join("");
  const trs = [];
  for (let rIdx = start; rIdx < end; rIdx++) {
    const row = rows[rIdx];
    const current = saved[rIdx];
    const answeredCls = current !== undefined && current !== null ? ' class="is-answered"' : "";
    const tds = columns.map((col, cIdx) => {
      const val = scored ? String(cIdx) : normalizeValue(col);
      const checked = current !== undefined && current !== null && normalizeValue(current) === val ? " checked" : "";
      return `
        <td data-col="${cIdx}">
          <label class="matrix-cell-label">
            <input type="radio" name="${qid}_${rIdx}" data-matrix="${qid}" data-row="${rIdx}" value="${esc(val)}" aria-label="${esc(val)}"${checked}>
            <span class="matrix-mobile-label">${esc(col)}</span>
          </label>
        </td>`;
    }).join("");
    trs.push(`<tr${answeredCls}><td><span class="q-num">${rIdx + 1}.</span>${esc(row)}</td>${tds}</tr>`);
  }

  const headerHtml = (prompt || milestone)
    ? `<div class="page-header">${milestone ? `<p class="milestone">${esc(milestone)}</p>` : ""}${prompt ? `<div class="matrix-prompt">${esc(prompt)}</div>` : ""}</div>`
    : "";

  return `
    ${headerHtml}
    <div class="card">
      <table class="matrix-table">
        <thead>
          <tr><th>Утверждение</th>${ths}</tr>
        </thead>
        <tbody>${trs.join("")}</tbody>
      </table>
    </div>`;
}

function renderBipolarPage(cfg) {
  const saved = state.answers.Q18 || {};
  const rowsHtml = Q18_ROWS.map(([left, right], rIdx) => {
    const current = saved[rIdx];
    const answeredCls = current !== undefined && current !== null ? " is-answered" : "";
    const pills = Q18_SCALE.map((label, cIdx) => {
      const val = String(cIdx + 1);
      const checked = String(current) === val ? " checked" : "";
      const ariaLabel = cIdx < 3
        ? `${label} — ${left}`
        : (cIdx === 3 ? "0 — оба утверждения одинаково верны" : `${label} — ${right}`);
      return `
        <label class="bipolar-pill">
          <input type="radio" name="Q18_${rIdx}" data-matrix="Q18" data-row="${rIdx}" value="${val}" aria-label="${esc(ariaLabel)}"${checked}>
          <span>${label}</span>
        </label>`;
    }).join("");
    return `
      <div class="bipolar-row${answeredCls}">
        <div class="bipolar-left"><span class="q-num">${rIdx + 1}.</span>${esc(left)}</div>
        <div class="bipolar-scale">${pills}</div>
        <div class="bipolar-right">${esc(right)}</div>
      </div>`;
  }).join("");

  return `
    <div class="page-header">
      <div class="matrix-prompt">Вам будут предложены пары противоположных утверждений. Ваша задача - выбрать одно из двух утверждений, которое, по Вашему мнению, больше соответствует действительности, и отметить одну из цифр 1, 2, 3, в зависимости от того насколько Вы уверены в выборе (или 0, если оба утверждения на Ваш взгляд одинаково верны)</div>
    </div>
    <div class="card">${rowsHtml}</div>`;
}

function hasAnyAnswers() {
  return Object.values(state.answers || {}).some((v) => {
    if (typeof v === "string") return v.trim().length > 0;
    if (Array.isArray(v)) return v.length > 0;
    if (v && typeof v === "object") return Object.keys(v).length > 0;
    return false;
  });
}

function updateSaveVisibility() {
  const saveBtn = document.getElementById("btn-save-later");
  if (saveBtn) saveBtn.hidden = !hasAnyAnswers();
}

function renderNav() {
  const prevBtn = state.page > 1
    ? `<button type="button" class="btn btn--ghost" id="btn-prev">← Назад</button>`
    : "";
  const nextLabel = state.page < TOTAL_PAGES ? "Далее →" : "Завершить опрос";
  const hiddenAttr = hasAnyAnswers() ? "" : " hidden";
  const cfg = PAGE_CONFIG[state.page];
  const missingCount = cfg ? getMissingOnPage(cfg).missingCount : 0;
  const skipHintHtml = cfg
    ? `<p class="skip-hint" id="skip-notice"${missingCount > 0 ? "" : " hidden"}>Не отвечено на странице: <span id="skip-count">${missingCount}</span> · <button type="button" class="skip-hint__link" id="btn-jump-missing">показать первый пропущенный</button></p>`
    : "";
  return `
    <div id="submit-error" class="banner banner--error" role="alert" hidden></div>
    ${skipHintHtml}
    <div id="resume-box" class="banner banner--info" role="status" aria-live="polite" hidden></div>
    <div class="nav-bar">
      <div class="nav-group nav-group--secondary">
        ${prevBtn}
      </div>
      <div class="nav-group nav-group--primary">
        <button type="button" class="btn btn--subtle" id="btn-save-later"${hiddenAttr}>Продолжить позже</button>
        <button type="button" class="btn btn--primary" id="btn-next">${nextLabel}</button>
      </div>
    </div>`;
}

function renderResults() {
  return `
    <div class="page-header">
      <h1>Спасибо за участие!</h1>
    </div>
    <div class="card intro-text">
      <p>Благодарим Вас за уделённое время и вклад в исследование. Ваши ответы полностью анонимны и будут использованы исключительно в научных целях.</p>
      <div class="results-actions">
        <a class="btn btn--primary" href="index.html">Вернуться на главную</a>
        <button type="button" class="btn btn--subtle" id="btn-restart">Пройти ещё раз</button>
      </div>
    </div>`;
}

function getMissingOnPage(cfg) {
  const saved = state.answers[cfg.qid] || {};
  let firstMissing = -1;
  let missingCount = 0;
  for (let i = cfg.start; i < cfg.end; i++) {
    if (saved[i] === undefined || saved[i] === null) {
      if (firstMissing === -1) firstMissing = i;
      missingCount++;
    }
  }
  return { firstMissing, missingCount };
}

function updateSkipNotice() {
  const notice = document.getElementById("skip-notice");
  const cfg = PAGE_CONFIG[state.page];
  if (!notice || !cfg) return;
  const { missingCount } = getMissingOnPage(cfg);
  notice.hidden = missingCount === 0;
  const countEl = document.getElementById("skip-count");
  if (countEl) countEl.textContent = String(missingCount);
}

function bindPageEvents() {
  const app = document.getElementById("app");

  app.querySelectorAll("[data-qid]").forEach((el) => {
    const qid = el.dataset.qid;
    if (el.dataset.multi) {
      el.addEventListener("change", () => {
        const vals = Array.from(app.querySelectorAll(`[data-qid="${qid}"]:checked`)).map((i) => i.value);
        state.answers[qid] = vals;
        saveState();
        updateSaveVisibility();
        updateProgress();
      });
    } else if (el.type === "radio") {
      el.addEventListener("change", () => {
        state.answers[qid] = el.value;
        saveState();
        updateConditionalVisibility();
        updateSaveVisibility();
        updateProgress();
      });
    } else {
      el.addEventListener("input", () => {
        state.answers[qid] = el.value;
        saveState();
        updateSaveVisibility();
        updateProgress();
      });
    }
  });

  app.querySelectorAll("[data-matrix]").forEach((el) => {
    el.addEventListener("change", () => {
      const qid = el.dataset.matrix;
      const row = Number(el.dataset.row);
      if (!state.answers[qid]) state.answers[qid] = {};
      state.answers[qid][row] = el.value;
      saveState();
      updateSaveVisibility();
      updateProgress();
      updateTopbarIndicator();
      const rowEl = el.closest("tr, .bipolar-row");
      if (rowEl) rowEl.classList.add("is-answered");
      updateSkipNotice();
    });
  });

  const table = app.querySelector(".matrix-table");
  if (table) {
    let activeTh = null;
    const setActiveCol = (col) => {
      if (activeTh) activeTh.classList.remove("is-col-active");
      activeTh = col !== null ? table.querySelector(`thead th[data-col="${col}"]`) : null;
      if (activeTh) activeTh.classList.add("is-col-active");
    };
    table.addEventListener("mouseover", (e) => {
      const td = e.target.closest("td[data-col]");
      setActiveCol(td ? td.dataset.col : null);
    });
    table.addEventListener("mouseleave", () => setActiveCol(null));
    table.addEventListener("focusin", (e) => {
      const td = e.target.closest("td[data-col]");
      if (td) setActiveCol(td.dataset.col);
    });
    table.addEventListener("focusout", (e) => {
      if (!table.contains(e.relatedTarget)) setActiveCol(null);
    });
  }

  const prev = document.getElementById("btn-prev");
  if (prev) prev.addEventListener("click", () => { state.page--; saveState(); render("backward"); });

  const jumpBtn = document.getElementById("btn-jump-missing");
  if (jumpBtn) jumpBtn.addEventListener("click", () => {
    const cfg = PAGE_CONFIG[state.page];
    if (!cfg) return;
    const { firstMissing } = getMissingOnPage(cfg);
    if (firstMissing === -1) return;
    const input = document.querySelector(`[data-matrix="${cfg.qid}"][data-row="${firstMissing}"]`);
    const rowEl = input ? input.closest("tr, .bipolar-row") : null;
    if (rowEl) {
      rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
      rowEl.classList.add("is-highlighted");
      setTimeout(() => rowEl.classList.remove("is-highlighted"), 1800);
    }
  });

  const next = document.getElementById("btn-next");
  if (next) next.addEventListener("click", () => advanceOrSubmit(next));

  const saveLater = document.getElementById("btn-save-later");
  if (saveLater) saveLater.addEventListener("click", () => handleSaveLater(saveLater));
}

function updateConditionalVisibility() {
  PAGE2_QUESTIONS.forEach((q) => {
    if (!q.showIf) return;
    const block = document.querySelector(`[data-block="${q.id}"]`);
    if (!block) return;
    const wasHidden = block.hidden;
    const visible = q.showIf(state.answers);
    block.hidden = !visible;
    if (visible && wasHidden) {
      block.classList.remove("q-block--reveal");
      void block.offsetWidth;
      block.classList.add("q-block--reveal");
    }
    if (!visible) delete state.answers[q.id];
  });
  saveState();
}

function bindResultsEvents() {
  document.getElementById("btn-restart").addEventListener("click", performReset);
}

function advanceOrSubmit(btn) {
  if (state.page < TOTAL_PAGES) {
    state.page++;
    saveState();
    saveDraftRemote();
    render("forward");
  } else {
    submitSurvey(btn);
  }
}

function getDurationSec() {
  const start = Date.parse(state.startedAt || "");
  return Number.isFinite(start) ? Math.max(0, Math.round((Date.now() - start) / 1000)) : 0;
}

function saveDraftRemote() {
  if (!GOOGLE_SCRIPT_URL) return Promise.resolve();
  const payload = {
    action: "draft",
    startedAt: state.startedAt,
    submittedAt: new Date().toISOString(),
    durationSec: getDurationSec(),
    sessionId: state.sessionId,
    page: state.page,
    scoring: computeScore(),
    answers: state.answers
  };
  return fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  }).catch(() => {});
}

async function handleSaveLater(btn) {
  const box = document.getElementById("resume-box");
  const resumeUrl = `${location.origin}${location.pathname}?id=${encodeURIComponent(state.sessionId)}`;
  btn.disabled = true;
  btn.textContent = "Сохранение...";
  await saveDraftRemote();
  btn.disabled = false;
  btn.textContent = "Продолжить позже";

  let copied = false;
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(resumeUrl);
      copied = true;
    }
  } catch (_) {}

  if (box) {
    box.hidden = false;
    const note = copied
      ? "Ваши ответы сохранены, ссылка скопирована в буфер обмена. Добавьте её в закладки, сохраните в заметках или отправьте себе в мессенджер, чтобы вернуться к опросу с этого же места:"
      : "Ваши ответы сохранены. Скопируйте эту ссылку — добавьте её в закладки, сохраните в заметках или отправьте себе в мессенджер, чтобы вернуться к опросу с этого же места:";
    box.innerHTML = `${note}<br><a class="resume-link" href="${esc(resumeUrl)}">${esc(resumeUrl)}</a>`;
  }
}

async function submitSurvey(btn) {
  const errBox = document.getElementById("submit-error");
  if (errBox) errBox.hidden = true;

  if (!GOOGLE_SCRIPT_URL) {
    state.page = "results";
    saveState();
    render("forward", "replace");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Отправка...";

  const payload = {
    action: "submit",
    startedAt: state.startedAt,
    submittedAt: new Date().toISOString(),
    durationSec: getDurationSec(),
    sessionId: state.sessionId,
    page: TOTAL_PAGES,
    scoring: computeScore(),
    answers: state.answers
  };

  try {
    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.status !== "ok" && data.status !== "already_completed") {
      throw new Error(data.message || "Ошибка сервера");
    }

    localStorage.removeItem(STORAGE_KEY);
    state = { page: "results", sessionId: makeSessionId(), startedAt: new Date().toISOString(), answers: {} };
    render("forward", "replace");
  } catch (_) {
    btn.disabled = false;
    btn.textContent = "Попробовать снова";
    if (errBox) {
      errBox.textContent = "Не удалось отправить ответы. Проверьте подключение к интернету и нажмите «Попробовать снова» — ваши ответы сохранены.";
      errBox.hidden = false;
    }
  }
}

function performReset() {
  state = { page: 1, sessionId: makeSessionId(), startedAt: new Date().toISOString(), answers: {} };
  saveState();
  render("fade", "replace");
}

function syncTopbarHeight() {
  const topbar = document.querySelector(".topbar");
  if (topbar) {
    document.documentElement.style.setProperty("--topbar-h", `${topbar.offsetHeight}px`);
  }
}

window.addEventListener("resize", syncTopbarHeight);
window.addEventListener("popstate", () => {
  const target = hashToPage(location.hash);
  if (!target || target === state.page) return;
  if (state.page === "results" && !hasAnyAnswers()) {
    history.replaceState({ page: "results" }, "", pageToHash("results"));
    return;
  }
  const dir = pageOrder(target) < pageOrder(state.page) ? "backward" : "forward";
  state.page = target;
  saveState();
  render(dir, "none");
});

async function init() {
  syncTopbarHeight();
  const resumeId = new URLSearchParams(location.search).get("id");
  if (resumeId && GOOGLE_SCRIPT_URL) {
    const app = document.getElementById("app");
    app.innerHTML = `<div class="card"><p class="loading-text">Загрузка сохранённого опроса…</p></div>`;
    try {
      const res = await fetch(`${GOOGLE_SCRIPT_URL}?id=${encodeURIComponent(resumeId)}`);
      const data = await res.json();
      if (data.status === "ok") {
        state = {
          page: data.page || 1,
          sessionId: resumeId,
          startedAt: data.startedAt || new Date().toISOString(),
          answers: data.answers || {}
        };
        saveState();
      } else if (data.status === "completed") {
        state = { page: "results", sessionId: makeSessionId(), startedAt: new Date().toISOString(), answers: {} };
      }
    } catch (_) {}
  } else {
    const hashPage = hashToPage(location.hash);
    if (hashPage) state.page = hashPage;
  }
  render("fade", "replace");
}

init();
