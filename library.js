/* Спільна бібліотека для motion-prompts.html і prompts-2.html: промпти трьома мовами й анімовані мініатюри.
   Новий стиль, глибину чи модифікатор додавай у кінець масиву і в LD (en, ru) у тому самому порядку. */
const Lib=(()=>{
const master=[{n:'Майстер-промпт',t:`Зроби моушн-ролик за моїм сюжетом (нижче).
1) Спершу — одна наскрізна ідея й розкадровка. Для кожної сцени запропонуй 3–5 різних коротких варіантів, обери найсильніший і зафіксуй: смисловий акцент, композицію й шари, дію, текст і його рух, камеру, світло/фокус, звук, вхід з попередньої сцени й вихід у наступну.
2) Камера живе весь час: плавні розгони й гальмування, нахили, діагоналі, обльоти, паралакс переднього, середнього й заднього планів. Один лінійний зум плоскої картинки — не рішення.
3) Об'єкти мають вагу, інерцію, матеріал і вторинні реакції. Типографіка бере участь у дії, а не просто з'являється підписом.
4) Додай музику й звукові ефекти, синхронні з діями та переходами.
5) Першу збірку вважай чернеткою: переглянь ролик повністю, виправ провисання темпу, нечитабельний текст, артефакти й стики сцен — і лише потім віддавай.
Результат: MP4 1920×1080, 60 fps, H.264, звук AAC + вихідний HTML/JS.`},
{n:'Короткий варіант',t:`Зроби динамічний моушн-ролик за сюжетом нижче: спершу розкадровка з варіантами для кожної сцени, далі збірка з живою камерою, паралаксом, виразною типографікою, музикою й SFX у ритм. Після першої версії переглянь, виправ слабкі місця й віддай MP4 1920×1080 60 fps зі звуком.`}];

/* k = тип мініатюри, c = [фон, основний, другий, контур] */
const S=[
{k:'line',n:'Рисунок від руки',s:'lesson',c:['#fbf8f1','#1b1b1b','#1b1b1b','#1b1b1b'],t:`Стиль — ручний скетч тушшю на світлому папері.
Лінія: жива, нерівна, з натиском; місцями подвійна, з дрібними розривами; без заливок і штрихування.
Рух: штрих домальовується вздовж траєкторії пера; контури «кип'ять» — перемальовуються 8–12 разів на секунду. Камера й рухи м'які, стримані.
Уникай: ідеально рівних векторних контурів і друкованого шрифту, що вдає рукопис.`},
{k:'paper',n:'Паперовий колаж',s:'lesson',c:['#f4e9d8','#f2a541','#e4572e','#2f6f73'],t:`Стиль — аплікація з кольорового паперу.
Форми: вирізані вручну, з нерівним краєм і видимою фактурою; кожен шар кидає м'яку тінь на нижній.
Рух: шари зсуваються й повертаються, як вирізки на столі, з легкою stop-motion ступінчастістю; глибина — паралаксом шарів.
Уникай: глянцю, градієнтів і випадкового тремтіння без дії.`},
{k:'flat',n:'Векторна ілюстрація',s:'lesson',c:['#e8f1f2','#3d5a80','#ee6c4d','#98c1d9'],t:`Стиль — плоска векторна ілюстрація.
Форми: чисті геометричні, 4–5 кольорів стриманої палітри, без текстур; багато повітря, композиція по сітці.
Рух: точний і плавний, ease-in-out, акуратні трансформації та морфінг форм.
Уникай: шуму, обводок різної товщини, зайвих дрібних деталей.`},
{k:'comic',n:'Комікс і стікери',s:'lesson',c:['#ffe600','#ff2e63','#2ec4ff','#111111'],t:`Стиль — комікс і стікери.
Форми: товста чорна обводка, яскраві плоскі кольори, біла облямівка-вирубка навколо стікерів, растрові точки, звукові написи («БАХ!», «ВЖУХ»).
Рух: короткий і пружний — стрибки, стиснення-розтягнення, відскок із перельотом, лінії руху.
Уникай: м'яких градієнтів і повільних наїздів.`},
{k:'pixel',n:'Піксель-арт',s:'lesson',c:['#2b2d62','#ffb703','#fb5607','#3a86ff'],t:`Стиль — піксель-арт.
Сітка: одна низька роздільність на весь кадр, палітра 12–16 кольорів, чіткі силуети без згладжування.
Рух: покадровий, 8–12 кадрів на секунду; об'єкти зсуваються лише на цілі пікселі; при масштабуванні пікселі лишаються різкими (nearest neighbor).
Уникай: пікселів різного розміру в одному кадрі та розмиття.`},
{k:'type',n:'Кінетична типографіка',s:'lesson',c:['#111827','#ffffff','#ff5b2e','#ffcf33'],t:`Головний герой — текст.
Типографіка: великі слова, контраст розмірів і накреслень; одне ключове слово виділене кольором.
Рух: слова входять у ритм мови чи музики — зсуви, маски, зміна масштабу й ракурсу. Кожне слово тримається на екрані достатньо, щоб його прочитати.
Уникай: дрібного тексту, мерехтіння й хаотичних змін шрифтів.`},
{k:'glow',n:'Неоновий технологічний',s:'lesson',c:['#060b14','#22e1ff','#ff3df2','#1b2a44'],t:`Стиль — технологічний неон.
Елементи: тонкі світні лінії 2–3 кольорів на майже чорному тлі, HUD-інтерфейс, сітка, цифри й дані; м'яке світіння без пересвіту.
Рух: лінії прокреслюються, сканують і пульсують, таймінги точні.
Уникай: дзеркальної підлоги, зайвих відблисків і перенасичення.`},
{k:'3d',n:'Преміальний 3D',s:'lesson',c:['#f7e3ea','#ff9fb6','#9db4ff','#e9c9d4'],t:`Стиль — преміальний стилізований 3D.
Форми: спрощені об'ємні, із заокругленими краями; глянцеві й матові матеріали; пастельна палітра.
Світло: м'яке студійне, контактні тіні; глибина різкості виділяє головне.
Камера: плавний обліт об'єкта. Це графіка, а не фотореалізм.`},
{k:'ui',n:'SaaS / UI',s:'lesson',c:['#eef2fb','#4f46e5','#22c55e','#0f172a'],t:`Стиль — продуктова анімація інтерфейсу.
Елементи: світлі UI-картки із заокругленнями й м'якими тінями в легкій 3D-перспективі, великий помітний курсор.
Дія крок за кроком: наведення → клік → зміна стану → результат. Переходи плавні, текст інтерфейсу читається.
Уникай: вигаданих функцій чи цифр продукту.`},
{k:'clay',n:'Пластилін (claymation)',s:'new',c:['#fde4c3','#f4845f','#7bb6a8','#f6bd60'],t:`Стиль — пластилінова stop-motion анімація.
Матеріал: матовий пластилін із відбитками пальців і дрібними нерівностями, насичені, але не кислотні кольори.
Світло: м'яке, як у міні-студії, з контактними тінями на столі.
Рух: 12 кадрів на секунду, легкі деформації при контакті, предмети «сплющуються» при приземленні.
Уникай: глянцю, ідеальних форм і надто плавного руху.`},
{k:'iso',n:'Ізометрична діорама',s:'new',c:['#cfe8ff','#ff8fa3','#ffd166','#5c7cfa'],t:`Стиль — ізометрична мініатюра-діорама.
Простір: ізометрична сітка під 30°, ортографічна камера без перспективних спотворень, сцена на «острівці»-платформі.
Рух: будиночки, дерева й об'єкти виростають із площини, по доріжках рухаються крихітні персонажі; камера плавно обертає діораму.
Уникай: змішування ізометрії з перспективою.`},
{k:'blue',n:'Креслення (blueprint)',s:'new',c:['#0b4aa2','#ffffff','#9cc3ff','#ffffff'],t:`Стиль — технічне креслення.
Елементи: синій фон-калька з дрібною сіткою, тонкі білі лінії, розмірні стрілки, виноски й підписи креслярським шрифтом.
Рух: об'єкт прокреслюється лінія за лінією, потім розкладається у вибухову схему й збирається назад; камера повільно ковзає по аркушу.
Уникай: заливок і кольорових акцентів понад один.`},
{k:'water',n:'Акварель',s:'new',c:['#fbfaf7','#7fb7d6','#e07a5f','#f2cc8f'],t:`Стиль — акварельна ілюстрація.
Фактура: зерно паперу, м'які краї, плями, що розтікаються й накладаються, легкі олівцеві контури.
Рух: переходи — фарба розтікається у воді й проявляє нову сцену; об'єкти рухаються повільно, ніби пливуть.
Уникай: різких векторних країв і насичених «цифрових» кольорів.`},
{k:'riso',n:'Різографія / ретро-друк',s:'new',c:['#f6f1e7','#ff48b0','#0078bf','#ffe800'],t:`Стиль — різографічний друк.
Кольори: 2–3 плашкові фарби з навмисним зсувом друку, зерно, растрові напівтони, накладання фарб дає третій колір.
Рух: ступінчастий, 12 кадрів на секунду; текстура зерна живе між кадрами.
Уникай: градієнтів і чистих цифрових заливок.`},
{k:'poly',n:'Low-poly',s:'new',c:['#ffd9a8','#2a9d8f','#264653','#e76f51'],t:`Стиль — low-poly 3D.
Форми: гранчасті моделі з малою кількістю полігонів, пласке затінення по гранях, обмежена палітра.
Рух: грані перебудовуються при трансформаціях, камера повільно облітає сцену, м'який туман на задньому плані дає глибину.
Уникай: згладжених поверхонь і фотореалістичних текстур.`},
{k:'data',n:'Інфографіка',s:'new',c:['#ffffff','#ff5b2e','#0f2a33','#ffcf33'],t:`Стиль — пояснювальна інфографіка.
Елементи: графіки, що ростуть із нуля, лічильники цифр, стрілки-зв'язки, іконки; підписи стоять прямо біля даних, без окремої легенди.
Рух: кожна цифра з'являється в момент, коли про неї йдеться; камера переходить від загального до деталі.
Правило: усі цифри — лише з мого брифу, нічого не вигадуй.`},
{k:'map',n:'Анімована мапа',s:'new',c:['#a8d5e2','#efe3c8','#c0392b','#5d4e37'],t:`Стиль — історична/географічна анімація мапи.
Елементи: рельєфна або стилізована мапа, кордони й маршрути прокреслюються, армії чи потоки — стрілки, що рухаються, дати й назви підписані на місцях.
Камера: пролітає над рельєфом, нахиляється й наближається до ключових точок.
Уникай: вигаданих кордонів і дат — тільки те, що в брифі.`},
{k:'board',n:'Дошка з маркером',s:'new',c:['#fdfdfb','#1d3557','#e63946','#1d3557'],t:`Стиль — пояснення на білій дошці.
Елементи: рука з маркером малює прості схеми, стрілки й підписи, ключові слова обведено.
Рух: малювання в реальному темпі пояснення, прискорене на дрібницях; сцени змінюються стиранням або зсувом дошки.
Уникай: перевантаження кадру — не більше 3–4 елементів одночасно.`}
];

const D=[
{k:'flat',n:'2D',c:['#163a45','#ffcf33','#ff5b2e','#2a4751'],t:`Зроби анімацію в 2D: плоскі форми, чіткі силуети, рух лише в площині кадру. Композиція проста й читається з першого погляду.`},
{k:'layers',n:'2,5D',c:['#163a45','#ffcf33','#ff5b2e','#2a4751'],t:`Зроби 2,5D: рознеси плоскі елементи на кілька планів. Глибину створюй паралаксом, м'якими тінями й невеликими рухами камери. Справжньої товщини в об'єктів немає.`},
{k:'3d',n:'3D',c:['#163a45','#ff8a3d','#ffcf33','#0f2a33'],t:`Зроби справжній 3D: стилізовані об'ємні форми з товщиною, краями й боковими поверхнями у тривимірному просторі. Перспектива, м'яке освітлення й змістовний рух камери — обліт, проліт, наїзд.`}
];

const E=[
{n:'Жива камера',t:`Камера не стоїть: плавні розгони й гальмування, мотивовані нахили, діагональні проходи, обльоти. Передній, середній і задній плани рухаються з різною швидкістю.`},
{n:'Музика + SFX',t:`Створи музику й звуковий дизайн під стиль ролику. Переходи, склейки й важливі дії синхронізуй з акцентами музики та ефектів (не обов'язково кожен біт).`},
{n:'Без звуку',t:`Ролик без звуку: не додавай музику й ефекти, ритм тримай самою анімацією.`},
{n:'Motion blur + DOF',t:`Додай motion blur за відносним рухом і керовану глибину різкості в близьких і просторових планах. Читабельність тексту понад усе.`},
{n:'Shorts 9:16',t:`Формат вертикальний: 1080×1920, 60 fps, 30–45 секунд. Перші 2 секунди — найсильніший гачок; важливий текст тримай у безпечній зоні по центру.`},
{n:'Розкадровка спершу',t:`Не збирай ролик одразу. Спершу покажи мені ідею й розкадровку зі сценами (по 3–5 варіантів на сцену та обраний), дочекайся мого «ок», потім збирай.`},
{n:'Перевірка після збірки',t:`Після першої збірки переглянь фінальний експорт повністю: початок, кінець, межі сцен, текст, темп, звук. Виправ знайдені проблеми і коротко напиши, що саме змінив.`},
{n:'Жива типографіка',t:`Типографіка бере участь у дії: виразна гарнітура, слова й літери рухаються, деформуються та взаємодіють з об'єктами сцени, а не просто з'являються підписом.`},
{n:'4K',t:`Експортуй у 3840×2160, 60 fps, H.264, звук AAC. Перевір, що дрібні деталі й текст різкі.`}
];

const F=[
{n:'Розбір відеореференсу',t:`Ось фрагмент відео до 60 секунд. Розбери його візуальний стиль і рух: палітра, форми, типографіка, рух камери, таймінги й easing, переходи між сценами, робота зі звуком. Склади список прийомів і застосуй їх до мого сюжету: [сюжет]. Не копіюй персонажів, логотипи й упізнавані елементи оригіналу.`},
{n:'Серія картинок для покадрової анімації',t:`(Для генератора зображень) Згенеруй серію з 5 зображень одного й того самого персонажа: [опис]. Однакові обличчя, пропорції, одяг, кольори, світло, ракурс і масштаб; фон прозорий (PNG). Змінюється лише поза й емоція: 1) здивування, 2) презентує щось рукою, 3) зацікавленість, 4) шепоче, 5) показує серце руками.`},
{n:'Анімація з серії картинок',t:`Ось серія зображень одного персонажа в різних позах. Зроби з них покадрову анімацію: збережи ідентичність персонажа, вирівняй масштаб і положення між кадрами, додай вторинний рух (тінь, легке погойдування) і камеру. Сюжет: [сюжет].`},
{n:'Анімація 3D-моделі',t:`Ось 3D-модель у форматі GLB. Зроби з нею анімацію: перевір масштаб, орієнтацію й матеріали, налаштуй м'яке студійне світло й контактні тіні, придумай змістовний рух камери (обліт, наїзд на деталь). Якщо в моделі є шарніри чи анімації — використай їх. Сюжет: [сюжет].`},
{n:'Ідеї для каналу',t:`Запропонуй 10 ідей коротких моушн-роликів для YouTube-каналу на тему [ніша]. Для кожної: назва, гачок у перші 3 секунди, візуальний стиль, тривалість і чому це зацікавить аудиторію.`},
{n:'Сценарій + озвучка',t:`Напиши сценарій моушн-ролика на [тема] тривалістю [N] секунд: текст диктора поділи на сцени, біля кожної — що відбувається на екрані та яке слово підсвітити кінетичною типографікою.`},
{n:'Рев\'ю готового ролика',t:`Переглянь мій ролик як режисер моушн-дизайну. Назви 5 найважливіших проблем (темп, читабельність, камера, переходи, звук) із таймкодами і для кожної — конкретне виправлення. Потім внеси виправлення.`}
];

/* переклад слів усередині мініатюр */
const TW={en:{'БАХ!':'BAM!','ідея → рух':'idea → motion','слово за словом':'word by word','ритм':'beat','РУХ':'MOVE','ДРУК':'PRINT','Готово':'Done'},
ru:{'БАХ!':'БАХ!','ідея → рух':'идея → движение','слово за словом':'слово за словом','ритм':'такт','РУХ':'РИТМ','ДРУК':'ПЕЧАТЬ','Готово':'Готово'}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* мініатюри стилів: SVG 320×180 */
const H1='M-20 132 C 50 96 120 100 190 128 S 300 140 340 112 V200 H-20Z';
const H2='M-20 152 C 70 128 160 146 230 138 S 310 146 340 144 V200 H-20Z';
function thumb(k,c,u,lang){const tx=s=>TW[lang]?.[s]??s;
  const [b,x,y,z]=c;
  /* затримка для петлі 2,8 с: від'ємна, щоб не було стрибка на старті */
  const dl=(t,d)=>`animation-delay:${(t-(d||2.8)).toFixed(2)}s`;
  const dd=t=>` class="dr" pathLength="1" style="${dl(t)}"`;
  const grid=(st,col,op,w)=>{let s='';for(let i=0;i<=320;i+=st)s+=`<path d="M${i} 0V180"/>`;for(let j=0;j<=180;j+=st)s+=`<path d="M0 ${j}H320"/>`;return `<g stroke="${col}" stroke-width="${w}" opacity="${op}">${s}</g>`};
  const cardS=`<rect x="34" y="36" width="112" height="70" rx="12" fill="#fff"/><rect x="48" y="52" width="54" height="9" rx="4.5" fill="${y}"/><rect x="48" y="70" width="82" height="7" rx="3.5" fill="${z}" opacity=".5"/><rect x="48" y="84" width="62" height="7" rx="3.5" fill="${z}" opacity=".5"/>`;
  const CI='M206 62 C206 45 219 32 236 32 C253 32 266 45 266 62 C266 79 253 92 236 92 C219 92 206 79 206 62Z';
  const SQ='M206 62 C206 32 206 32 236 32 C266 32 266 32 266 62 C266 92 266 92 236 92 C206 92 206 92 206 62Z';
  let g='';
  if(k==='flat')g=`<path d="${CI}" fill="${y}"><animate attributeName="d" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".65 0 .35 1;.65 0 .35 1" values="${CI};${SQ};${CI}"/></path><path class="fh1" d="${H1}" fill="${z}"/><path class="fh2" d="${H2}" fill="${x}"/><g class="fc">${cardS}</g>`;
  else if(k==='layers')g=`<circle class="lp0" cx="236" cy="62" r="30" fill="${y}"/><path class="fh1" d="${H1}" fill="${z}" opacity=".75"/><g class="fh2"><rect x="38" y="40" width="104" height="62" rx="8" fill="#000" opacity=".25" transform="translate(5 7)"/><rect x="38" y="40" width="104" height="62" rx="8" fill="#fff"/><rect x="52" y="56" width="50" height="9" rx="3" fill="${y}"/></g><g class="lp3"><path d="${H2}" fill="#000" opacity=".25" transform="translate(4 -4)"/><path d="${H2}" fill="${x}"/></g>`;
  else if(k==='line'){const s=`fill="none" stroke="${x}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
    g=`<g class="boil" ${s}><circle cx="236" cy="62" r="30"${dd(0)}/><circle cx="238" cy="60" r="31" opacity=".45"${dd(.15)}/><path d="${H1}"${dd(.3)}/><path d="M-20 154 C 70 130 160 148 230 140 S 310 148 340 146"${dd(.45)}/><rect x="34" y="40" width="112" height="66" rx="8"${dd(.6)}/><path d="M48 58 h50 M48 76 h76 M48 90 h40"${dd(.8)}/></g>`}
  else if(k==='board'){const s=`fill="none" stroke="${x}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
    g=`<g ${s}><rect x="40" y="56" width="70" height="44" rx="6"${dd(0)}/><path d="M118 78 h58 m-10 -8 l10 8 l-10 8"${dd(.3)}/><circle cx="222" cy="78" r="26"${dd(.55)}/></g><ellipse cx="222" cy="78" rx="38" ry="32" fill="none" stroke="${y}" stroke-width="3"${dd(.8)}/><g class="fi"><text x="48" y="128" font-family="Onest" font-weight="700" font-size="18" fill="${x}">${tx('ідея → рух')}</text><path d="M48 136 h92" stroke="${y}" stroke-width="3" stroke-linecap="round"/></g>`}
  else if(k==='blue')g=`${grid(20,y,.35,.6)}<g fill="none" stroke="${x}" stroke-width="2"><circle cx="160" cy="90" r="44"${dd(0)}/><path d="M116 90 H204 M160 46 V134" stroke-dasharray="4 4" opacity=".7"/><path d="M60 148 H260 M60 142 v12 M260 142 v12"${dd(.4)}/></g><g class="ex"><circle cx="160" cy="90" r="16" fill="${b}" stroke="${x}" stroke-width="2"/><path d="M152 90 h16 M160 82 v16" stroke="${x}" stroke-width="1.5"/></g><text class="fi" x="146" y="170" font-family="Onest" font-size="11" fill="${x}">Ø 88</text>`;
  else if(k==='paper'){const sh=d=>`<path d="${d}" fill="#000" opacity=".2" transform="translate(4 5)"/>`;const C='M200 62 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0';
    g=`<g class="pps">${sh(C)}<path d="${C}" fill="${x}"/></g><g class="pp1">${sh(H1)}<path d="${H1}" fill="${z}"/></g><g class="pp2">${sh(H2)}<path d="${H2}" fill="${y}"/></g><g class="ppc"><rect x="38" y="40" width="104" height="62" rx="6" fill="#000" opacity=".2" transform="translate(4 5)"/><rect x="38" y="40" width="104" height="62" rx="6" fill="#fff"/><rect x="52" y="56" width="50" height="9" rx="2" fill="${y}"/><rect x="52" y="74" width="70" height="7" rx="2" fill="${z}" opacity=".4"/></g>`}
  else if(k==='comic')g=`<defs><pattern id="ht${u}" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="${z}" opacity=".35"/></pattern></defs><rect width="320" height="180" fill="url(#ht${u})"/><g class="pop"><path d="M210 30 l14 24 28 -8 -10 26 24 14 -26 10 6 28 -26 -12 -18 22 -6 -28 -28 -2 20 -20 -14 -24 28 4z" fill="${x}" stroke="${z}" stroke-width="5" stroke-linejoin="round"/></g><g class="sq"><rect x="30" y="64" width="130" height="70" rx="16" fill="#fff" stroke="${z}" stroke-width="5"/><text x="46" y="112" font-family="Unbounded" font-weight="800" font-size="30" fill="${y}" stroke="${z}" stroke-width="2">${tx('БАХ!')}</text></g><g class="ln"><path d="M176 140 l24 -10 M180 156 l28 -2 M176 170 l22 8" stroke="${z}" stroke-width="4" stroke-linecap="round"/></g>`;
  else if(k==='pixel'){let r='';const p=10;for(let i=0;i<32;i++){const h=Math.round(5+2.2*Math.sin(i/4)+Math.sin(i/1.7));r+=`<rect x="${i*p}" y="${180-h*p}" width="${p}" height="${h*p}" fill="${z}"/>`;const h2=Math.round(3+1.4*Math.sin(i/3+2));r+=`<rect x="${i*p}" y="${180-h2*p}" width="${p}" height="${h2*p}" fill="${y}"/>`}
    const sun=[[22,3],[23,3],[24,3],[21,4],[22,4],[23,4],[24,4],[25,4],[21,5],[22,5],[23,5],[24,5],[25,5],[22,6],[23,6],[24,6]].map(([a,bb])=>`<rect x="${a*p}" y="${bb*p}" width="${p}" height="${p}" fill="${x}"/>`).join('');
    g=`<g class="pb">${sun}</g>${r}<g class="px"><rect x="50" y="50" width="20" height="20" fill="#fff"/><rect x="60" y="40" width="10" height="10" fill="#fff"/><rect x="40" y="70" width="40" height="10" fill="#fff"/><rect x="60" y="50" width="10" height="10" fill="${x}"/></g>`}
  else if(k==='type')g=`<g class="t1"><text x="24" y="96" font-family="Unbounded" font-weight="800" font-size="62" fill="${x}">${tx('РУХ')}</text></g><g class="t2" style="${dl(.3,2.6)}"><rect x="180" y="42" width="116" height="40" rx="8" fill="${y}"/><text x="194" y="70" font-family="Unbounded" font-weight="800" font-size="20" fill="#fff">${tx('ритм')}</text></g><defs><clipPath id="ct${u}"><rect x="24" y="118" width="0" height="30"><animate attributeName="width" dur="2.6s" repeatCount="indefinite" keyTimes="0;.3;.7;1" values="0;0;190;190"/></rect></clipPath></defs><text x="26" y="138" clip-path="url(#ct${u})" font-family="Onest" font-weight="500" font-size="20" fill="${x}" opacity=".75">${tx('слово за словом')}</text><rect class="ul" x="26" y="150" width="64" height="6" rx="3" fill="${z}"/>`;
  else if(k==='glow'){const pl='M20 140 L70 120 L110 128 L150 84 L190 100 L230 56 L300 70';
    g=`${grid(32,z,1,1)}<defs><filter id="bl${u}"><feGaussianBlur stdDeviation="4"/></filter></defs><path d="${pl}" fill="none" stroke="${x}" stroke-width="6" filter="url(#bl${u})" opacity=".35"/><path d="${pl}" fill="none" stroke="${x}" stroke-width="2.5"${dd(0)}/><g class="spin"><circle cx="250" cy="120" r="30" fill="none" stroke="${y}" stroke-width="2" stroke-dasharray="40 10"/></g><circle cx="250" cy="120" r="18" fill="none" stroke="${y}" stroke-width="1"/><circle class="pb" cx="250" cy="120" r="4" fill="${y}"/><text class="pb" x="20" y="34" font-family="Onest" font-size="13" fill="${x}">SCAN 87.2</text>`}
  else if(k==='3d'||k==='clay'){const gl=k==='3d';
    g=`<defs><radialGradient id="s${u}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity="${gl?.9:.45}"/><stop offset=".45" stop-color="${x}"/><stop offset="1" stop-color="${x}" stop-opacity=".95"/></radialGradient><linearGradient id="p${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${gl?.7:.3}"/><stop offset=".4" stop-color="${y}"/><stop offset="1" stop-color="${y}"/></linearGradient></defs><ellipse class="s3" cx="110" cy="152" rx="56" ry="9" fill="#000"/><ellipse cx="228" cy="152" rx="50" ry="8" fill="#000" opacity=".14"/><g class="b3"><circle cx="110" cy="100" r="46" fill="url(#s${u})"/>${gl?'':'<circle cx="96" cy="88" r="3" fill="#000" opacity=".12"/>'}</g><g class="r3"><rect x="186" y="68" width="84" height="82" rx="${gl?26:30}" fill="url(#p${u})"/>${gl?'':`<circle cx="210" cy="96" r="3" fill="#000" opacity=".12"/><circle cx="236" cy="118" r="2.5" fill="#000" opacity=".12"/>`}</g><g class="b3" style="animation-delay:-.6s"><circle cx="272" cy="44" r="14" fill="${z}"/></g>`}
  else if(k==='ui')g=`<rect x="30" y="26" width="200" height="128" rx="14" fill="#fff"/><rect x="46" y="44" width="80" height="10" rx="5" fill="${z}"/><rect x="46" y="66" width="168" height="26" rx="8" fill="${b}"/><rect x="56" y="75" width="60" height="8" rx="4" fill="${z}" opacity=".35"/><rect class="tg" x="176" y="72" width="30" height="14" rx="7" fill="#cbd5e1"/><circle class="knob" cx="199" cy="79" r="5" fill="#fff"/><g class="btn3"><rect x="46" y="106" width="86" height="30" rx="10" fill="${x}"/><rect class="ok" x="46" y="106" width="86" height="30" rx="10" fill="${y}" opacity="0"/><text x="62" y="126" font-family="Onest" font-weight="600" font-size="13" fill="#fff">${tx('Готово')}</text></g><rect x="248" y="40" width="54" height="100" rx="12" fill="#fff" opacity=".8"/><path d="M262 90 l10 10 l20 -22" fill="none" stroke="${y}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"${dd(1.4)}/><g class="cur"><path d="M88 116 l0 40 l11 -10 l8 17 l8 -4 l-8 -16 l14 0z" fill="${z}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  else if(k==='iso'){const cube=(cx,cy,s,c1)=>{const h=s*1.4,w=s*1.7,L=`M${cx-w} ${cy} l${w} ${s} v${h} l${-w} ${-s}z`,R=`M${cx+w} ${cy} l${-w} ${s} v${h} l${w} ${-s}z`;return `<path d="M${cx} ${cy-s} l${w} ${s} l${-w} ${s} l${-w} ${-s}z" fill="${c1}"/><path d="${L}" fill="${c1}"/><path d="${L}" fill="#000" opacity=".18"/><path d="${R}" fill="${c1}"/><path d="${R}" fill="#000" opacity=".34"/>`};
    g=`<path d="M160 70 l120 60 l-120 60 l-120 -60z" fill="#fff" opacity=".7"/><g class="gr" style="${dl(0)}">${cube(130,100,20,x)}</g><g class="gr" style="${dl(.25)}">${cube(200,112,14,y)}</g><g class="gr" style="${dl(.5)}">${cube(170,74,12,z)}</g>`}
  else if(k==='water'){const rg=(id,col)=>`<radialGradient id="${id}${u}"><stop offset="0" stop-color="${col}" stop-opacity=".85"/><stop offset=".65" stop-color="${col}" stop-opacity=".5"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
    g=`<defs>${rg('wx',x)}${rg('wy',y)}${rg('wz',z)}</defs><circle class="sp" cx="232" cy="62" r="44" fill="url(#wz${u})" style="${dl(0)}"/><circle class="sp" cx="96" cy="72" r="54" fill="url(#wx${u})" style="${dl(.4)}"/><ellipse class="sp" cx="170" cy="140" rx="150" ry="44" fill="url(#wx${u})" style="${dl(.8)}"/><ellipse class="sp" cx="220" cy="160" rx="120" ry="34" fill="url(#wy${u})" style="${dl(1.1)}"/><path d="${H1}" fill="none" stroke="#555" stroke-width=".8" opacity=".4"${dd(0)}/>`}
  else if(k==='riso')g=`<g class="rs"><circle cx="160" cy="84" r="52" fill="${x}" opacity=".85"/></g><g class="mis"><circle cx="166" cy="80" r="52" fill="${y}" opacity=".6"/></g><rect x="36" y="112" width="250" height="40" fill="${z}" opacity=".85"/><g class="mis" style="animation-delay:-.2s"><rect x="40" y="108" width="250" height="40" fill="${x}" opacity=".55"/></g><g class="mis"><text x="44" y="60" font-family="Unbounded" font-weight="800" font-size="24" fill="${y}">${tx('ДРУК')}</text></g>`;
  else if(k==='poly')g=`<g class="fh1"><path d="M0 180 L70 70 L130 180Z" fill="${x}"/><path d="M70 70 L130 180 L100 180Z" fill="${z}"/></g><g class="fh2"><path d="M90 180 L180 40 L270 180Z" fill="${y}"/><path d="M180 40 L270 180 L200 180Z" fill="${z}"/><path d="M180 40 L200 180 L150 180Z" fill="${x}" opacity=".6"/></g><g class="lp3"><path d="M210 180 L280 96 L360 180Z" fill="${x}"/><path d="M280 96 L360 180 L300 180Z" fill="${z}"/></g><g class="gem"><path d="M260 30 l14 8 v16 l-14 8 l-14 -8 v-16z" fill="${b}" stroke="${z}" stroke-width="1.5"/><path d="M260 30 v32 M246 38 l28 16" stroke="${z}" stroke-width="1" opacity=".5"/></g>`;
  else if(k==='data'){const hs=[40,64,52,88,110];g=`${hs.map((h,i)=>`<rect class="bar" style="${dl(i*.12)}" x="${40+i*44}" y="${150-h}" width="30" height="${h}" rx="6" fill="${i===4?x:y}" opacity="${i===4?1:.85}"/>`).join('')}<path d="M40 150 H280" stroke="${y}" stroke-width="2"/><path d="M55 104 L99 84 L143 96 L187 58 L231 36" fill="none" stroke="${z}" stroke-width="3" stroke-linecap="round"${dd(.6)}/><circle class="pop" style="${dl(.9,2.4)}" cx="231" cy="36" r="7" fill="${z}"/>`}
  else if(k==='map'){const R='M70 110 C 110 70 170 90 220 64';
    g=`<path d="M30 40 C 80 20 130 50 160 40 S 230 30 260 60 S 300 120 260 150 S 160 160 110 140 S 20 120 30 40Z" fill="${x}" stroke="${z}" stroke-width="1.5"/><path d="M160 40 C 150 80 180 110 160 148" fill="none" stroke="${z}" stroke-width="1.2" stroke-dasharray="3 4"/><path d="${R}" fill="none" stroke="${y}" stroke-width="4" stroke-linecap="round"${dd(0)}/><path d="M3 0 L-11 -7 L-11 7Z" fill="${y}"><animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyPoints="0;1;1" keyTimes="0;.5;1" keySplines=".42 0 .58 1;0 0 1 1" path="${R}"/></path><circle cx="70" cy="110" r="6" fill="${y}"/><circle class="pulse" cx="70" cy="110" r="6" fill="none" stroke="${y}" stroke-width="2"/><circle class="pulse" style="animation-delay:-.7s" cx="220" cy="64" r="5" fill="none" stroke="${z}" stroke-width="2"/><text class="fi" x="230" y="58" font-family="Onest" font-weight="700" font-size="13" fill="${z}">1812</text>`}
  return `<svg class="th a-${k}" viewBox="0 0 320 180" style="--y:${y}" aria-hidden="true"><rect width="320" height="180" fill="${b}"/>${g}</svg>`;
}

const LD={en:{
m:[['Master prompt',`Make a motion video from my story (below).
1) Start with one through-line idea and a storyboard. For each scene, pitch 3–5 short, clearly different options, pick the strongest and lock in: the key point, composition and layers, action, text and how it moves, camera, light/focus, sound, how it enters from the previous scene and exits into the next.
2) The camera never sits still: smooth ease-in and ease-out, tilts, diagonals, orbits, parallax between foreground, midground and background. One linear zoom on a flat picture doesn't count.
3) Objects have weight, inertia, material and secondary reactions. Typography takes part in the action and moves with it.
4) Add music and sound effects synced to actions and transitions.
5) Treat the first build as a draft: watch the whole video, fix sagging pace, unreadable text, artifacts and rough scene joins, and only then hand it over.
Output: MP4 1920×1080, 60 fps, H.264, AAC audio, plus the source HTML/JS.`],
['Short version',`Make a dynamic motion video from the story below: storyboard first with options for each scene, then build it with a moving camera, parallax, expressive typography, music and SFX on the beat. After the first version, review it, fix the weak spots and deliver an MP4 1920×1080 60 fps with sound.`]],
s:[['Hand-drawn',`Style: hand-drawn ink sketch on light paper.
Line: alive, uneven, with pressure; doubled in places, with small breaks; no fills or hatching.
Motion: each stroke draws on along the pen's path; outlines boil, redrawn 8–12 times per second. Camera and movement stay soft and restrained.
Avoid: perfectly even vector outlines and a printed font pretending to be handwriting.`],
['Paper collage',`Style: cut-paper collage.
Shapes: cut by hand, rough edges, visible paper texture; every layer casts a soft shadow on the one below.
Motion: layers slide and turn like cutouts on a table, with slight stop-motion stepping; depth comes from layer parallax.
Avoid: gloss, gradients and random jitter that isn't part of the action.`],
['Vector illustration',`Style: flat vector illustration.
Shapes: clean and geometric, a restrained palette of 4–5 colors, no textures; plenty of air, composition on a grid.
Motion: precise and smooth, ease-in-out, tidy transforms and shape morphing.
Avoid: noise, uneven stroke weights, extra small details.`],
['Comics & stickers',`Style: comics and stickers.
Shapes: thick black outline, bright flat colors, a white die-cut border around stickers, halftone dots, sound words ("BAM!", "WHOOSH").
Motion: short and springy: jumps, squash and stretch, bounce with overshoot, speed lines.
Avoid: soft gradients and slow push-ins.`],
['Pixel art',`Style: pixel art.
Grid: one low resolution for the whole frame, a 12–16 color palette, crisp silhouettes with no anti-aliasing.
Motion: frame by frame at 8–12 fps; objects move only in whole pixels; when scaled, pixels stay sharp (nearest neighbor).
Avoid: mixed pixel sizes in one frame, and blur.`],
['Kinetic typography',`The text is the hero.
Typography: big words, contrast in size and weight; one key word picked out in color.
Motion: words come in on the rhythm of the voice or music: slides, masks, changes of scale and angle. Every word stays on screen long enough to read.
Avoid: tiny text, flicker and random font switching.`],
['Neon tech',`Style: neon tech.
Elements: thin glowing lines in 2–3 colors on a near-black background, a HUD, grid, numbers and data; soft glow that never blows out.
Motion: lines draw on, scan and pulse, with precise timing.
Avoid: mirror floors, extra flares and oversaturation.`],
['Premium 3D',`Style: premium stylized 3D.
Shapes: simplified volumes with rounded edges; glossy and matte materials; a pastel palette.
Light: soft studio light, contact shadows; depth of field picks out the main subject.
Camera: a smooth orbit around the object. This is graphics, not photorealism.`],
['SaaS / UI',`Style: product UI animation.
Elements: light UI cards with rounded corners and soft shadows in slight 3D perspective, a big visible cursor.
Step-by-step action: hover → click → state change → result. Transitions are smooth and the interface text stays readable.
Avoid: made-up product features or numbers.`],
['Claymation',`Style: clay stop-motion.
Material: matte plasticine with fingerprints and small bumps; rich colors, but not acid ones.
Light: soft, like a tabletop studio, with contact shadows on the table.
Motion: 12 fps, slight deformation on contact, objects squash when they land.
Avoid: gloss, perfect shapes and overly smooth motion.`],
['Isometric diorama',`Style: isometric miniature diorama.
Space: a 30° isometric grid, an orthographic camera with no perspective distortion, the scene sits on a small island platform.
Motion: houses, trees and props grow out of the ground, tiny characters walk the paths; the camera slowly turns the diorama.
Avoid: mixing isometric and perspective views.`],
['Blueprint',`Style: technical drawing.
Elements: a blue tracing-paper background with a fine grid, thin white lines, dimension arrows, callouts and labels in a drafting font.
Motion: the object is drawn line by line, then splits into an exploded view and snaps back together; the camera slides slowly across the sheet.
Avoid: fills and more than one accent color.`],
['Watercolor',`Style: watercolor illustration.
Texture: paper grain, soft edges, washes that spread and overlap, light pencil outlines.
Motion: transitions are paint spreading in water and revealing the next scene; objects drift slowly, as if floating.
Avoid: hard vector edges and saturated digital colors.`],
['Risograph / retro print',`Style: risograph print.
Colors: 2–3 spot inks with deliberate misregistration, grain, halftones; overlapping inks make a third color.
Motion: stepped, 12 fps; the grain shifts between frames.
Avoid: gradients and clean digital fills.`],
['Low-poly',`Style: low-poly 3D.
Shapes: faceted models with few polygons, flat shading per face, a limited palette.
Motion: facets rebuild during transforms, the camera slowly orbits the scene, soft background fog adds depth.
Avoid: smooth surfaces and photoreal textures.`],
['Infographic',`Style: explainer infographic.
Elements: charts growing from zero, number counters, connector arrows, icons; labels sit right next to the data, with no separate legend.
Motion: each number shows up the moment it's mentioned; the camera moves from the big picture to the detail.
Rule: every number comes from my brief. Don't invent any.`],
['Animated map',`Style: historical or geographic map animation.
Elements: a relief or stylized map, borders and routes drawing on, armies or flows as moving arrows, dates and names labeled in place.
Camera: flies over the terrain, tilts and pushes in on key points.
Avoid: invented borders and dates; use only what's in the brief.`],
['Whiteboard',`Style: whiteboard explainer.
Elements: a hand with a marker draws simple diagrams, arrows and labels; key words get circled.
Motion: drawing at the pace of the explanation, sped up on small details; scenes change by erasing or sliding the board.
Avoid: a crowded frame (3–4 elements at a time at most).`]],
d:[['2D',`Animate in 2D: flat shapes, clear silhouettes, movement only within the plane of the frame. Keep the composition simple and readable at a glance.`],
['2.5D',`Make it 2.5D: spread flat elements across several planes. Build depth with parallax, soft shadows and small camera moves. The objects have no real thickness.`],
['3D',`Make it true 3D: stylized solid shapes with thickness, edges and side faces in three-dimensional space. Use perspective, soft lighting and purposeful camera moves: orbit, fly-through, push-in.`]],
e:[['Moving camera',`The camera keeps moving: smooth acceleration and braking, motivated tilts, diagonal passes, orbits. Foreground, midground and background move at different speeds.`],
['Music + SFX',`Create music and sound design that fit the style. Sync transitions, cuts and key actions to accents in the music and effects (not every single beat).`],
['No sound',`No sound: skip music and effects, and let the animation carry the rhythm.`],
['Motion blur + DOF',`Add motion blur based on relative movement, and controlled depth of field in close and spatial shots. Text readability comes first.`],
['Shorts 9:16',`Vertical format: 1080×1920, 60 fps, 30–45 seconds. The first 2 seconds are the strongest hook; keep important text in the safe zone in the center.`],
['Storyboard first',`Don't build the video right away. First show me the idea and a storyboard (3–5 options per scene plus the one you picked), wait for my OK, then build.`],
['Review after build',`After the first build, watch the final export start to finish: opening, ending, scene boundaries, text, pacing, sound. Fix what you find and tell me briefly what you changed.`],
['Living type',`Typography is part of the action: an expressive typeface, with words and letters that move, deform and interact with objects in the scene.`],
['4K',`Export at 3840×2160, 60 fps, H.264, AAC audio. Check that fine details and text are sharp.`]],
f:[['Video reference breakdown',`Here's a video clip up to 60 seconds long. Break down its visual style and motion: palette, shapes, typography, camera moves, timing and easing, scene transitions, use of sound. List the techniques and apply them to my story: [story]. Don't copy the original's characters, logos or recognizable elements.`],
['Image series for frame-by-frame',`(For an image generator) Generate a series of 5 images of the same character: [description]. Same face, proportions, clothes, colors, lighting, angle and scale; transparent background (PNG). Only the pose and emotion change: 1) surprise, 2) presenting something with one hand, 3) interest, 4) whispering, 5) making a heart with both hands.`],
['Animate the image series',`Here's a series of images of one character in different poses. Turn them into a frame-by-frame animation: keep the character consistent, align scale and position between frames, add secondary motion (shadow, a slight sway) and camera. Story: [story].`],
['Animate a 3D model',`Here's a 3D model in GLB format. Animate it: check scale, orientation and materials, set up soft studio light and contact shadows, and plan purposeful camera moves (orbit, push-in on a detail). If the model has joints or built-in animations, use them. Story: [story].`],
['Channel ideas',`Suggest 10 ideas for short motion videos for a YouTube channel about [niche]. For each: title, hook in the first 3 seconds, visual style, length, and why the audience will care.`],
['Script + voiceover',`Write a script for a motion video about [topic], [N] seconds long. Split the narration into scenes, and next to each one note what happens on screen and which word to highlight with kinetic typography.`],
['Finished video review',`Review my video like a motion design director. Name the 5 biggest problems (pacing, readability, camera, transitions, sound) with timecodes and give a concrete fix for each. Then make the fixes.`]]},
ru:{
m:[['Мастер-промпт',`Сделай моушн-ролик по моему сюжету (ниже).
1) Сначала — одна сквозная идея и раскадровка. Для каждой сцены предложи 3–5 разных коротких вариантов, выбери самый сильный и зафиксируй: смысловой акцент, композицию и слои, действие, текст и его движение, камеру, свет/фокус, звук, вход из предыдущей сцены и выход в следующую.
2) Камера живёт всё время: плавные разгоны и торможения, наклоны, диагонали, облёты, параллакс переднего, среднего и заднего планов. Один линейный зум плоской картинки не считается.
3) У объектов есть вес, инерция, материал и вторичные реакции. Типографика участвует в действии, а не просто появляется подписью.
4) Добавь музыку и звуковые эффекты, синхронные с действиями и переходами.
5) Первую сборку считай черновиком: посмотри ролик целиком, исправь провисания темпа, нечитаемый текст, артефакты и стыки сцен, и только потом отдавай.
Результат: MP4 1920×1080, 60 fps, H.264, звук AAC + исходный HTML/JS.`],
['Короткий вариант',`Сделай динамичный моушн-ролик по сюжету ниже: сначала раскадровка с вариантами для каждой сцены, потом сборка с живой камерой, параллаксом, выразительной типографикой, музыкой и SFX в ритм. После первой версии посмотри, исправь слабые места и отдай MP4 1920×1080 60 fps со звуком.`]],
s:[['Рисунок от руки',`Стиль — ручной скетч тушью на светлой бумаге.
Линия: живая, неровная, с нажимом; местами двойная, с мелкими разрывами; без заливок и штриховки.
Движение: штрих дорисовывается вдоль траектории пера; контуры «кипят», то есть перерисовываются 8–12 раз в секунду. Камера и движения мягкие, сдержанные.
Избегай: идеально ровных векторных контуров и печатного шрифта, который притворяется рукописным.`],
['Бумажный коллаж',`Стиль — аппликация из цветной бумаги.
Формы: вырезаны вручную, с неровным краем и заметной фактурой; каждый слой отбрасывает мягкую тень на нижний.
Движение: слои сдвигаются и поворачиваются, как вырезки на столе, с лёгкой stop-motion ступенчатостью; глубину даёт параллакс слоёв.
Избегай: глянца, градиентов и случайного дрожания без действия.`],
['Векторная иллюстрация',`Стиль — плоская векторная иллюстрация.
Формы: чистые геометрические, 4–5 цветов сдержанной палитры, без текстур; много воздуха, композиция по сетке.
Движение: точное и плавное, ease-in-out, аккуратные трансформации и морфинг форм.
Избегай: шума, обводок разной толщины, лишних мелких деталей.`],
['Комиксы и стикеры',`Стиль — комикс и стикеры.
Формы: толстая чёрная обводка, яркие плоские цвета, белая вырубка вокруг стикеров, растровые точки, звуковые надписи («БАХ!», «ВЖУХ»).
Движение: короткое и упругое: прыжки, сжатие-растяжение, отскок с перелётом, линии движения.
Избегай: мягких градиентов и медленных наездов.`],
['Пиксель-арт',`Стиль — пиксель-арт.
Сетка: одно низкое разрешение на весь кадр, палитра 12–16 цветов, чёткие силуэты без сглаживания.
Движение: покадровое, 8–12 кадров в секунду; объекты сдвигаются только на целые пиксели; при масштабировании пиксели остаются резкими (nearest neighbor).
Избегай: пикселей разного размера в одном кадре и размытия.`],
['Кинетическая типографика',`Главный герой — текст.
Типографика: крупные слова, контраст размеров и начертаний; одно ключевое слово выделено цветом.
Движение: слова входят в ритм речи или музыки: сдвиги, маски, смена масштаба и ракурса. Каждое слово держится на экране достаточно, чтобы его прочитать.
Избегай: мелкого текста, мерцания и хаотичной смены шрифтов.`],
['Неоновый технологичный',`Стиль — технологичный неон.
Элементы: тонкие светящиеся линии 2–3 цветов на почти чёрном фоне, HUD-интерфейс, сетка, цифры и данные; мягкое свечение без пересвета.
Движение: линии прочерчиваются, сканируют и пульсируют, тайминги точные.
Избегай: зеркального пола, лишних бликов и перенасыщенности.`],
['Премиальный 3D',`Стиль — премиальный стилизованный 3D.
Формы: упрощённые объёмные, со скруглёнными краями; глянцевые и матовые материалы; пастельная палитра.
Свет: мягкий студийный, контактные тени; глубина резкости выделяет главное.
Камера: плавный облёт объекта. Это графика, а не фотореализм.`],
['SaaS / UI',`Стиль — продуктовая анимация интерфейса.
Элементы: светлые UI-карточки со скруглениями и мягкими тенями в лёгкой 3D-перспективе, крупный заметный курсор.
Действие по шагам: наведение → клик → смена состояния → результат. Переходы плавные, текст интерфейса читается.
Избегай: выдуманных функций или цифр продукта.`],
['Пластилин (claymation)',`Стиль — пластилиновая stop-motion анимация.
Материал: матовый пластилин с отпечатками пальцев и мелкими неровностями, насыщенные, но не кислотные цвета.
Свет: мягкий, как в мини-студии, с контактными тенями на столе.
Движение: 12 кадров в секунду, лёгкие деформации при контакте, предметы сплющиваются при приземлении.
Избегай: глянца, идеальных форм и слишком плавного движения.`],
['Изометрическая диорама',`Стиль — изометрическая миниатюра-диорама.
Пространство: изометрическая сетка под 30°, ортографическая камера без перспективных искажений, сцена на платформе-«островке».
Движение: домики, деревья и предметы вырастают из плоскости, по дорожкам ходят крошечные персонажи; камера плавно вращает диораму.
Избегай: смешения изометрии и перспективы.`],
['Чертёж (blueprint)',`Стиль — технический чертёж.
Элементы: синий фон-калька с мелкой сеткой, тонкие белые линии, размерные стрелки, выноски и подписи чертёжным шрифтом.
Движение: объект прочерчивается линия за линией, потом раскладывается во взрыв-схему и собирается обратно; камера медленно скользит по листу.
Избегай: заливок и больше чем одного цветового акцента.`],
['Акварель',`Стиль — акварельная иллюстрация.
Фактура: зерно бумаги, мягкие края, пятна, которые растекаются и накладываются, лёгкие карандашные контуры.
Движение: в переходах краска растекается в воде и проявляет новую сцену; объекты двигаются медленно, будто плывут.
Избегай: резких векторных краёв и насыщенных «цифровых» цветов.`],
['Ризография / ретро-печать',`Стиль — ризографическая печать.
Цвета: 2–3 плашечные краски с намеренным сдвигом печати, зерно, растровые полутона; наложение красок даёт третий цвет.
Движение: ступенчатое, 12 кадров в секунду; зерно меняется от кадра к кадру.
Избегай: градиентов и чистых цифровых заливок.`],
['Low-poly',`Стиль — low-poly 3D.
Формы: гранёные модели с малым числом полигонов, плоское затенение по граням, ограниченная палитра.
Движение: грани перестраиваются при трансформациях, камера медленно облетает сцену, мягкий туман на заднем плане даёт глубину.
Избегай: сглаженных поверхностей и фотореалистичных текстур.`],
['Инфографика',`Стиль — объясняющая инфографика.
Элементы: графики, растущие с нуля, счётчики цифр, стрелки-связи, иконки; подписи стоят прямо у данных, без отдельной легенды.
Движение: каждая цифра появляется в момент, когда о ней говорят; камера переходит от общего плана к детали.
Правило: все цифры только из моего брифа, ничего не выдумывай.`],
['Анимированная карта',`Стиль — историческая или географическая анимация карты.
Элементы: рельефная или стилизованная карта, границы и маршруты прочерчиваются, армии или потоки показаны движущимися стрелками, даты и названия подписаны на местах.
Камера: пролетает над рельефом, наклоняется и приближается к ключевым точкам.
Избегай: выдуманных границ и дат; только то, что есть в брифе.`],
['Доска с маркером',`Стиль — объяснение на белой доске.
Элементы: рука с маркером рисует простые схемы, стрелки и подписи, ключевые слова обведены.
Движение: рисование в темпе объяснения, на мелочах ускоренное; сцены меняются стиранием или сдвигом доски.
Избегай: перегруженного кадра, не больше 3–4 элементов одновременно.`]],
d:[['2D',`Сделай анимацию в 2D: плоские формы, чёткие силуэты, движение только в плоскости кадра. Композиция простая и читается с первого взгляда.`],
['2,5D',`Сделай 2,5D: разнеси плоские элементы на несколько планов. Глубину создавай параллаксом, мягкими тенями и небольшими движениями камеры. Настоящей толщины у объектов нет.`],
['3D',`Сделай настоящий 3D: стилизованные объёмные формы с толщиной, гранями и боковыми поверхностями в трёхмерном пространстве. Перспектива, мягкое освещение и осмысленное движение камеры: облёт, пролёт, наезд.`]],
e:[['Живая камера',`Камера не стоит на месте: плавные разгоны и торможения, мотивированные наклоны, диагональные проходы, облёты. Передний, средний и задний планы движутся с разной скоростью.`],
['Музыка + SFX',`Создай музыку и звуковой дизайн под стиль ролика. Переходы, склейки и важные действия синхронизируй с акцентами музыки и эффектов (не обязательно каждый бит).`],
['Без звука',`Ролик без звука: не добавляй музыку и эффекты, ритм держи самой анимацией.`],
['Motion blur + DOF',`Добавь motion blur по относительному движению и управляемую глубину резкости в близких и пространственных планах. Читаемость текста важнее всего.`],
['Shorts 9:16',`Вертикальный формат: 1080×1920, 60 fps, 30–45 секунд. Первые 2 секунды — самый сильный крючок; важный текст держи в безопасной зоне по центру.`],
['Сначала раскадровка',`Не собирай ролик сразу. Сначала покажи мне идею и раскадровку со сценами (по 3–5 вариантов на сцену и выбранный), дождись моего «ок», потом собирай.`],
['Проверка после сборки',`После первой сборки посмотри финальный экспорт полностью: начало, конец, границы сцен, текст, темп, звук. Исправь найденные проблемы и коротко напиши, что именно изменил.`],
['Живая типографика',`Типографика участвует в действии: выразительная гарнитура, слова и буквы двигаются, деформируются и взаимодействуют с объектами сцены, а не просто появляются подписью.`],
['4K',`Экспортируй в 3840×2160, 60 fps, H.264, звук AAC. Проверь, что мелкие детали и текст резкие.`]],
f:[['Разбор видеореференса',`Вот фрагмент видео до 60 секунд. Разбери его визуальный стиль и движение: палитра, формы, типографика, движение камеры, тайминги и easing, переходы между сценами, работа со звуком. Составь список приёмов и примени их к моему сюжету: [сюжет]. Не копируй персонажей, логотипы и узнаваемые элементы оригинала.`],
['Серия картинок для покадровой анимации',`(Для генератора изображений) Сгенерируй серию из 5 изображений одного и того же персонажа: [описание]. Одинаковые лицо, пропорции, одежда, цвета, свет, ракурс и масштаб; фон прозрачный (PNG). Меняются только поза и эмоция: 1) удивление, 2) что-то показывает рукой, 3) интерес, 4) шепчет, 5) показывает сердце руками.`],
['Анимация из серии картинок',`Вот серия изображений одного персонажа в разных позах. Сделай из них покадровую анимацию: сохрани узнаваемость персонажа, выровняй масштаб и положение между кадрами, добавь вторичное движение (тень, лёгкое покачивание) и камеру. Сюжет: [сюжет].`],
['Анимация 3D-модели',`Вот 3D-модель в формате GLB. Сделай с ней анимацию: проверь масштаб, ориентацию и материалы, настрой мягкий студийный свет и контактные тени, придумай осмысленное движение камеры (облёт, наезд на деталь). Если в модели есть шарниры или анимации, используй их. Сюжет: [сюжет].`],
['Идеи для канала',`Предложи 10 идей коротких моушн-роликов для YouTube-канала на тему [ниша]. Для каждой: название, крючок в первые 3 секунды, визуальный стиль, длительность и чем это зацепит аудиторию.`],
['Сценарий + озвучка',`Напиши сценарий моушн-ролика на тему [тема] длительностью [N] секунд: раздели текст диктора на сцены и рядом с каждой укажи, что происходит на экране и какое слово подсветить кинетической типографикой.`],
['Ревью готового ролика',`Посмотри мой ролик как режиссёр моушн-дизайна. Назови 5 главных проблем (темп, читаемость, камера, переходы, звук) с таймкодами и для каждой дай конкретное исправление. Потом внеси исправления.`]]}};

/* готовий промпт бібліотеки, блоками. Його беруть обидві сторінки, тому текст завжди однаковий. Скіл завжди перший */
const W={skill:{uk:'Використай скіл vizavi-motion (Vizavi Motion) для цього ролика: працюй за його правилами від ідеї та розкадровки до перевіреного експорту.',en:'Use the vizavi-motion skill (Vizavi Motion) for this video: follow its rules from the idea and storyboard to a checked export.',ru:'Используй скилл vizavi-motion (Vizavi Motion) для этого ролика: работай по его правилам от идеи и раскадровки до проверенного экспорта.'},story:{uk:'Сюжет: ',en:'Story: ',ru:'Сюжет: '},none:{uk:'[опиши свій сюжет]',en:'[describe your story]',ru:'[опиши свой сюжет]'}};
const all={m:master,s:S,d:D,e:E,f:F},text=(g,i,lang)=>lang==='uk'?all[g][i]:{...all[g][i],n:LD[lang][g][i][0],t:LD[lang][g][i][1]};
function compose(o,lang){const p=[W.skill[lang]];
  if(o.m)p.push(text('m',0,lang).t);
  p.push(W.story[lang]+((o.story||'').trim()||W.none[lang]));
  if(S[o.s])p.push(text('s',o.s,lang).t);
  if(D[o.d])p.push(text('d',o.d,lang).t);
  o.e.slice().sort((a,b)=>a-b).forEach(i=>E[i]&&p.push(text('e',i,lang).t));
  return p}

/* анімації мініатюр: петлі 2,4–2,8 с */
const css=document.createElement('style');
css.textContent=`.th{display:block;width:100%;height:auto;aspect-ratio:16/9}
/* анімації мініатюр: петлі 2,4–2,8 с */
.th *{animation-play-state:paused}.th.play *{animation-play-state:running}
.th .dr{stroke-dasharray:1 1;stroke-dashoffset:1;animation:dr 2.8s ease-in-out infinite}
@keyframes dr{0%{stroke-dashoffset:1}50%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
.th .boil{animation:boil .3s steps(1) infinite}
@keyframes boil{0%{transform:translate(0,0)}33%{transform:translate(.9px,-.7px)}66%{transform:translate(-.8px,.6px)}}
.th .fh1{animation:fh1 2.6s cubic-bezier(.65,0,.35,1) infinite alternate}.th .fh2{animation:fh2 2.6s cubic-bezier(.65,0,.35,1) infinite alternate}
.th .lp3{animation:lp3 2.6s cubic-bezier(.65,0,.35,1) infinite alternate}.th .lp0{animation:lp0 2.6s cubic-bezier(.65,0,.35,1) infinite alternate}
@keyframes fh1{to{transform:translateX(-14px)}}@keyframes fh2{to{transform:translateX(-28px)}}@keyframes lp3{to{transform:translateX(-46px)}}@keyframes lp0{to{transform:translateX(-5px)}}
.th .fc{animation:fc 2.6s cubic-bezier(.65,0,.35,1) infinite alternate}@keyframes fc{from{transform:translateY(8px)}to{transform:translateY(-8px)}}
.th .pp1{animation:fh1 2.4s steps(5) infinite alternate}.th .pp2{animation:fh2 2.4s steps(5) infinite alternate}
.th .ppc{animation:ppc 2.4s steps(5) infinite alternate}@keyframes ppc{to{transform:translate(10px,-6px) rotate(3deg)}}
.th .pps{animation:pps 2.4s steps(6) infinite alternate}@keyframes pps{to{transform:translateY(-14px)}}
.th .pop,.th .sq,.th .b3,.th .s3,.th .r3,.th .gr,.th .sp,.th .gem,.th .bar,.th .spin,.th .pulse,.th .rs,.th .t2,.th .btn3,.th .ul,.th .ppc{transform-box:fill-box;transform-origin:center}
.th .sq,.th .b3,.th .gr,.th .bar{transform-origin:50% 100%}.th .ul{transform-origin:0 50%}
.th .pop{animation:pop 2.4s cubic-bezier(.3,1.5,.5,1) infinite}@keyframes pop{0%{transform:scale(0) rotate(-20deg)}22%{transform:scale(1.15) rotate(6deg)}34%,86%{transform:scale(1) rotate(0)}100%{transform:scale(0)}}
.th .sq{animation:sq 2.4s ease-in-out infinite}@keyframes sq{0%,100%{transform:translateY(0) scale(1.06,.92)}20%{transform:translateY(-22px) scale(.94,1.08)}40%{transform:translateY(0) scale(1.1,.88)}55%{transform:translateY(-8px) scale(.98,1.03)}70%{transform:none}}
.th .ln{animation:ln 2.4s steps(1) infinite}@keyframes ln{0%{opacity:0}35%{opacity:1}65%{opacity:0}}
.th .px{animation:px 2.4s steps(8) infinite alternate}@keyframes px{to{transform:translateX(80px)}}
.th .pb{animation:pb 1s steps(1) infinite}@keyframes pb{50%{opacity:.35}}
.th .t1{animation:t1 2.6s cubic-bezier(.2,.8,.2,1) infinite}@keyframes t1{0%{transform:translateY(26px);opacity:0}18%,80%{transform:none;opacity:1}100%{transform:translateY(-20px);opacity:0}}
.th .t2{animation:t2 2.6s cubic-bezier(.3,1.5,.5,1) infinite}@keyframes t2{0%,20%{transform:scale(0)}38%,85%{transform:scale(1)}100%{transform:scale(0)}}
.th .ul{animation:ul 2.6s ease-out infinite}@keyframes ul{0%,70%{transform:scaleX(0)}85%,100%{transform:scaleX(1)}}
.th .spin{animation:spin 3s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.th .b3{animation:b3 2.4s cubic-bezier(.45,0,.55,1) infinite}@keyframes b3{0%,100%{transform:translateY(-34px) scale(.97,1.03)}45%{transform:translateY(0)}52%{transform:translateY(0) scale(1.08,.92)}62%{transform:translateY(-6px)}}
.th .s3{animation:s3 2.4s cubic-bezier(.45,0,.55,1) infinite}@keyframes s3{0%,100%{transform:scale(.6);opacity:.07}50%{transform:scale(1.05);opacity:.18}}
.th .r3{animation:r3 2.4s ease-in-out infinite alternate}@keyframes r3{from{transform:rotate(-8deg) translateY(4px)}to{transform:rotate(8deg) translateY(-6px)}}
.a-clay .b3,.a-clay .s3,.a-clay .r3{animation-timing-function:steps(4)}
.th .cur{animation:cur 2.8s cubic-bezier(.65,0,.35,1) infinite}@keyframes cur{0%{transform:translate(80px,40px)}35%{transform:none}40%{transform:scale(.9)}46%,90%{transform:none}100%{transform:translate(80px,40px)}}
.th .btn3{animation:btn3 2.8s infinite}@keyframes btn3{0%,38%{transform:scale(1)}43%{transform:scale(.92)}50%,100%{transform:scale(1)}}
.th .ok{animation:ok 2.8s infinite}@keyframes ok{0%,42%{opacity:0}50%,90%{opacity:1}100%{opacity:0}}
.th .knob{animation:knob 2.8s cubic-bezier(.65,0,.35,1) infinite}@keyframes knob{0%,50%{transform:translateX(-16px)}60%,90%{transform:none}100%{transform:translateX(-16px)}}
.th .tg{animation:tg 2.8s infinite}@keyframes tg{0%,50%{fill:#cbd5e1}60%,90%{fill:var(--y)}100%{fill:#cbd5e1}}
.th .gr{animation:gr 2.8s cubic-bezier(.3,1.4,.5,1) infinite}@keyframes gr{0%{transform:scaleY(0)}28%,86%{transform:scaleY(1)}100%{transform:scaleY(0)}}
.th .ex{animation:ex 2.8s cubic-bezier(.65,0,.35,1) infinite}@keyframes ex{0%,45%{transform:none}62%,85%{transform:translate(48px,-24px)}100%{transform:none}}
.th .fi{animation:fi 2.8s infinite}@keyframes fi{0%,40%{opacity:0}55%,85%{opacity:1}100%{opacity:0}}
.th .sp{animation:sp 2.8s ease-in-out infinite}@keyframes sp{0%{transform:scale(.4);opacity:0}45%{transform:scale(1);opacity:1}85%{transform:scale(1.1);opacity:1}100%{transform:scale(1.12);opacity:0}}
.th .mis{animation:mis .45s steps(1) infinite}@keyframes mis{50%{transform:translate(3px,-2px)}}
.th .rs{animation:rs 2.4s steps(6) infinite alternate}@keyframes rs{to{transform:scale(1.12)}}
.th .gem{animation:gem 1.4s ease-in-out infinite alternate}@keyframes gem{from{transform:scaleX(1)}to{transform:scaleX(-1)}}
.th .bar{animation:bar 2.8s cubic-bezier(.3,1.3,.5,1) infinite}@keyframes bar{0%{transform:scaleY(0)}30%,88%{transform:scaleY(1)}100%{transform:scaleY(0)}}
.th .pulse{animation:pulse 1.4s ease-out infinite}@keyframes pulse{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.6);opacity:0}}`;
document.head.append(css);
return{master,S,D,E,F,LD,thumb,text,compose};
})();
