import { Job, JobCategory } from './types';

export const REGIONS = [
  { id: 'tashkent_city', name: { uz: 'Toshkent shahri', ru: 'г. Ташкент', en: 'Tashkent City' } },
  { id: 'tashkent_region', name: { uz: 'Toshkent viloyati', ru: 'Ташкентская область', en: 'Tashkent Region' } },
  { id: 'samarkand', name: { uz: 'Samarqand viloyati', ru: 'Самаркандская область', en: 'Samarkand Region' } },
  { id: 'fergana', name: { uz: 'Farg‘ona viloyati', ru: 'Ферганская область', en: 'Fergana Region' } },
  { id: 'andijan', name: { uz: 'Andijon viloyati', ru: 'Андижанская область', en: 'Andijan Region' } },
  { id: 'namangan', name: { uz: 'Namangan viloyati', ru: 'Наманганская область', en: 'Namangan Region' } },
  { id: 'bukhara', name: { uz: 'Buxoro viloyati', ru: 'Бухарская область', en: 'Bukhara Region' } },
  { id: 'navoiy', name: { uz: 'Navoiy viloyati', ru: 'Навоийская область', en: 'Navoiy Region' } },
  { id: 'qashqadaryo', name: { uz: 'Qashqadaryo viloyati', ru: 'Кашкадарьинская область', en: 'Qashqadaryo Region' } },
  { id: 'surxondaryo', name: { uz: 'Surxondaryo viloyati', ru: 'Сурхандарьинская область', en: 'Surxondaryo Region' } },
  { id: 'khwarazm', name: { uz: 'Xorazm viloyati', ru: 'Хорезмская область', en: 'Khwarazm Region' } },
  { id: 'jizzax', name: { uz: 'Jizzax viloyati', ru: 'Джизакская область', en: 'Jizzax Region' } },
  { id: 'sirdaryo', name: { uz: 'Sirdaryo viloyati', ru: 'Сырдарьинская область', en: 'Sirdaryo Region' } },
  { id: 'karakalpakstan', name: { uz: 'Qoraqalpog‘iston Res.', ru: 'Респ. Каракалпакстан', en: 'Rep. of Karakalpakstan' } }
];

export const JOB_CATEGORIES: JobCategory[] = [
  {
    id: 'all',
    name: { uz: 'Barcha sohalar', ru: 'Все сферы', en: 'All Categories' },
    iconName: 'Briefcase',
    count: 12
  },
  {
    id: 'it',
    name: { uz: 'IT va Dasturlash', ru: 'IT и Программирование', en: 'IT & Software' },
    iconName: 'Code',
    count: 4
  },
  {
    id: 'marketing',
    name: { uz: 'SMM va Marketing', ru: 'SMM и Маркетинг', en: 'SMM & Marketing' },
    iconName: 'Megaphone',
    count: 2
  },
  {
    id: 'sales',
    name: { uz: 'Sotuv va Tijorat', ru: 'Продажи и Торговля', en: 'Sales & Commerce' },
    iconName: 'BadgeDollarSign',
    count: 3
  },
  {
    id: 'design',
    name: { uz: 'Dizayn va Kreativ', ru: 'Дизайн и Креатив', en: 'Design & Creative' },
    iconName: 'Palette',
    count: 2
  },
  {
    id: 'finance',
    name: { uz: 'Moliya va Bank', ru: 'Финансы и Банк', en: 'Finance & Banking' },
    iconName: 'DollarSign',
    count: 2
  },
  {
    id: 'hr_edu_medicine',
    name: { uz: 'Ta’lim va Tibbiyot', ru: 'Образование и Медицина', en: 'Education & Health' },
    iconName: 'Users',
    count: 3
  }
];

export const MOCK_JOBS: Job[] = [
  // --- ZAMONAVIY ISHLAR (MODERN JOBS) ---
  {
    id: 'job-1',
    title: {
      uz: 'Senior Frontend (React) Dasturchi',
      ru: 'Senior Frontend (React) Разработчик',
      en: 'Senior Frontend (React) Developer'
    },
    company: 'U-Tech Solutions',
    logoBg: 'bg-emerald-600',
    region: 'tashkent_city',
    classification: 'modern',
    category: 'it',
    type: 'Remote',
    salary: '22,000,000 - 28,000,000 UZS',
    minSalary: 22000000,
    postedDate: { uz: 'Bugun', ru: 'Сегодня', en: 'Today' },
    description: {
      uz: 'Bizning tez o‘sib borayotgan jamoamizga milliy va xalqaro miqyosdagi moliyaviy texnologiyalar loyihasida ishtirok etish uchun tajribali Frontend muhandisi kerak.',
      ru: 'В нашу быстрорастущую команду требуется опытный Frontend-инженер для участия в национальном и международном финтех-проекте.',
      en: 'Our rapidly growing team is looking for an experienced Frontend Engineer to participate in national and international fintech projects.'
    },
    requirements: [
      {
        uz: 'React.js va uning ekotizimi bilan kamida 3 yillik tajriba',
        ru: 'Минимум 3 года опыта работы с React.js и его экосистемой',
        en: 'At least 3 years of commercial experience with React.js and its ecosystem'
      },
      {
        uz: 'TypeScript va zamonaviy JavaScript (ES6+) ni mukammal bilish',
        ru: 'Отличное знание TypeScript и современного JavaScript (ES6+)',
        en: 'Excellent knowledge of TypeScript and modern JavaScript (ES6+)'
      },
      {
        uz: 'State manager-lar (Zustand, Redux Toolkit) bilan ishlash malakasi',
        ru: 'Опыт работы со стейт-менеджерами (Zustand, Redux Toolkit)',
        en: 'Proficiency with state managers like Zustand or Redux Toolkit'
      }
    ],
    responsibilities: [
      {
        uz: 'Murakkab moliyaviy dashboardlar va foydalanuvchi interfeyslarini yaratish',
        ru: 'Создание сложных финансовых панелей и пользовательских интерфейсов',
        en: 'Developing complex financial dashboards and user interfaces'
      },
      {
        uz: 'Kodni optimallashtirish va uning yuklanish tezligini oshirish',
        ru: 'Оптимизация кода и повышение скорости загрузки',
        en: 'Optimizing application performance and speed'
      }
    ],
    benefits: [
      {
        uz: '100% masofaviy ishlash imkoniyati',
        ru: '100% возможность удаленной работы',
        en: '100% remote work flexibility'
      },
      {
        uz: 'Zamonaviy texnika (MacBook Pro) bilan ta’minlash',
        ru: 'Предоставление современной техники (MacBook Pro)',
        en: 'Provision of modern hardware (MacBook Pro)'
      }
    ],
    contactPhone: '+998 71 200 44 55',
    contactEmail: 'hr@utech.uz'
  },
  {
    id: 'job-2',
    title: {
      uz: 'Python Backend Dasturchi (AI & ML integratsiya)',
      ru: 'Python Backend Разработчик (Интеграция ИИ)',
      en: 'Python Backend Developer (AI & ML integration)'
    },
    company: 'Smart AI Solutions',
    logoBg: 'bg-blue-600',
    region: 'tashkent_city',
    classification: 'modern',
    category: 'it',
    type: 'Full-time',
    salary: '18,000,000 - 25,000,000 UZS',
    minSalary: 18000000,
    postedDate: { uz: 'Bugun', ru: 'Сегодня', en: 'Today' },
    description: {
      uz: 'Biz sun’iy intellekt va LLM modellarini korporativ tizimlarga integratsiya qilish bilan shug‘ullanamiz. Kuchli Python/Django dasturchi qidirmoqdamiz.',
      ru: 'Мы занимаемся интеграцией искусственного интеллекта и моделей LLM в корпоративные системы. Ищем сильного разработчика Python/Django.',
      en: 'We specialize in integrating artificial intelligence and LLM models into enterprise systems. Looking for a strong Python/Django developer.'
    },
    requirements: [
      {
        uz: 'Python va FastAPI / Django bilan kamida 2 yillik tajriba',
        ru: 'Минимум 2 года опыта работы с Python и FastAPI / Django',
        en: 'At least 2 years of experience with Python and FastAPI / Django'
      },
      {
        uz: 'PostgreSQL, Redis va Celery bilan ishlash ko‘nikmasi',
        ru: 'Опыт работы с PostgreSQL, Redis и Celery',
        en: 'Experience working with PostgreSQL, Redis, and Celery'
      },
      {
        uz: 'OpenAI yoki Gemini API-lari bilan ishlash tajribasi',
        ru: 'Опыт работы с API OpenAI или Gemini',
        en: 'Experience with OpenAI or Gemini APIs is a plus'
      }
    ],
    responsibilities: [
      {
        uz: 'LLM modellarini backend infratuzilmasiga integratsiya qilish',
        ru: 'Интеграция моделей LLM в бэкенд-инфраструктуру',
        en: 'Integrating LLM models into backend infrastructure'
      },
      {
        uz: 'Tezkor va xavfsiz API-larni loyihalashtirish',
        ru: 'Проектирование быстрых и безопасных API',
        en: 'Designing fast, secure, and robust APIs'
      }
    ],
    benefits: [
      {
        uz: 'Zamonaviy A-klass ofis Toshkent markazida',
        ru: 'Современный офис класса А в центре Ташкента',
        en: 'Modern Class-A office in Tashkent center'
      },
      {
        uz: 'Ingliz tili darslari va bepul tushlik',
        ru: 'Уроки английского языка и бесплатные обеды',
        en: 'Free English classes and catered lunches'
      }
    ],
    contactPhone: '+998 90 321 00 11',
    contactEmail: 'jobs@smartai.uz'
  },
  {
    id: 'job-3',
    title: {
      uz: 'Senior UI/UX Dizayner (Bento dizayn uslubi)',
      ru: 'Senior UI/UX Дизайнер (Bento стиль)',
      en: 'Senior UI/UX Designer (Bento layout focus)'
    },
    company: 'Creative Pixels Agency',
    logoBg: 'bg-purple-600',
    region: 'samarkand',
    classification: 'modern',
    category: 'design',
    type: 'Remote',
    salary: '12,000,000 - 18,000,000 UZS',
    minSalary: 12000000,
    postedDate: { uz: 'Kecha', ru: 'Вчера', en: 'Yesterday' },
    description: {
      uz: 'Zamonaviy interfeyslar, Web3 va dashboard dizaynlari ustida ishlaydigan, yuqori estetik didli UI/UX dizayner taklif etamiz. Ish to‘liq masofaviy.',
      ru: 'Мы приглашаем UI/UX дизайнера с высоким эстетическим вкусом для работы над современными интерфейсами, Web3 и дизайнами панелей.',
      en: 'We invite a UI/UX designer with a high aesthetic taste to work on modern interfaces, Web3 applications, and dashboard designs.'
    },
    requirements: [
      {
        uz: 'Figma, Auto Layout, Components va dizayn tizimlarini professional bilish',
        ru: 'Профессиональное знание Figma, Auto Layout, компонентов и дизайн-систем',
        en: 'Professional knowledge of Figma, Auto Layout, components, and design systems'
      },
      {
        uz: 'Behance yoki Dribbble saytlarida kreativ portfolio bo‘lishi shart',
        ru: 'Обязательно наличие креативного портфолио на Behance или Dribbble',
        en: 'Must have a creative portfolio on Behance or Dribbble'
      }
    ],
    responsibilities: [
      {
        uz: 'Mobil va veb ilovalari uchun zamonaviy dizayn konsepsiyalarini tayyorlash',
        ru: 'Подготовка современных дизайн-концепций для мобильных и веб-приложений',
        en: 'Creating state-of-the-art layout concepts for web and mobile apps'
      }
    ],
    benefits: [
      {
        uz: 'Moslashuvchan grafik va erkin ish tartibi',
        ru: 'Гибкий график и свободный режим работы',
        en: 'Flexible hours and fully self-managed schedule'
      }
    ],
    contactPhone: '+998 93 111 22 33',
    contactEmail: 'ui@pixels.io'
  },
  {
    id: 'job-4',
    title: {
      uz: 'Kreativ SMM va Mobilograf',
      ru: 'Креативный SMM-специалист и Мобилограф',
      en: 'Creative SMM Specialist & Mobilographer'
    },
    company: 'Zamon Media Group',
    logoBg: 'bg-amber-500',
    region: 'fergana',
    classification: 'modern',
    category: 'marketing',
    type: 'Full-time',
    salary: '7,000,000 - 10,000,000 UZS',
    minSalary: 7000000,
    postedDate: { uz: '2 kun oldin', ru: '2 дня назад', en: '2 days ago' },
    description: {
      uz: 'Brendimiz sahifalarini Instagram va TikTok platformalarida yuritadigan, professional darajada reels/shorts oladigan yosh va shijoatli xodim kerak.',
      ru: 'Ищем молодого и энергичного сотрудника для ведения наших страниц в Instagram и TikTok, профессионально снимающего Reels/Shorts.',
      en: 'Looking for a young, enthusiastic creator to manage our Instagram & TikTok profiles, shooting professional reels/shorts on mobile.'
    },
    requirements: [
      {
        uz: 'iPhone 13 Pro va undan yuqori telefonda professional syomka qilish mahorati',
        ru: 'Навыки профессиональной съемки на iPhone 13 Pro и выше',
        en: 'Professional shooting skills using iPhone 13 Pro or higher'
      },
      {
        uz: 'CapCut, Adobe Premiere va boshqa video tahrirlash ilovalarini mukammal bilish',
        ru: 'Отличное знание CapCut, Adobe Premiere и других видеоредакторов',
        en: 'Superb skills in CapCut, Adobe Premiere, and mobile editing tools'
      }
    ],
    responsibilities: [
      {
        uz: 'Haftalik/oylik kontent reja tayyorlash va kreativ g‘oyalar berish',
        ru: 'Подготовка еженедельного/ежемесячного контент-плана и креативных идей',
        en: 'Developing weekly/monthly content calendars and creative concepts'
      }
    ],
    benefits: [
      {
        uz: 'Professional yorug‘lik va mikrofon uskunalari bilan ta’minlash',
        ru: 'Предоставление профессионального освещения и микрофонов',
        en: 'Access to professional studio lighting and wireless mics'
      }
    ],
    contactPhone: '+998 90 444 55 66',
    contactEmail: 'media@zamon.uz'
  },

  // --- ODDIY ISHLAR (ORDINARY / SERVICE JOBS) ---
  {
    id: 'job-5',
    title: {
      uz: 'Katta sotuvchi-maslahatchi',
      ru: 'Старший продавец-консультант',
      en: 'Senior Sales Consultant'
    },
    company: 'Texnomart Do‘konlar Tarmog‘i',
    logoBg: 'bg-yellow-500',
    region: 'andijan',
    classification: 'ordinary',
    category: 'sales',
    type: 'Full-time',
    salary: '5,000,000 - 8,000,000 UZS',
    minSalary: 5000000,
    postedDate: { uz: 'Bugun', ru: 'Сегодня', en: 'Today' },
    description: {
      uz: 'Andijon shahridagi markaziy filialimizga maishiy texnika va smartfonlar savdosiga mas’ul bo‘lgan hushmuomala sotuvchi maslahatchilarni taklif qilamiz.',
      ru: 'Приглашаем вежливых продавцов-консультантов, ответственных за продажи бытовой техники и смартфонов в наш центральный филиал в Андижане.',
      en: 'We invite friendly sales assistants to manage household appliances and smartphone sales at our central branch in Andijan.'
    },
    requirements: [
      {
        uz: 'Muloqotga tez kirishish va xushmuomalalik',
        ru: 'Коммуникабельность и вежливость',
        en: 'Excellent communication and friendly attitude'
      },
      {
        uz: 'Texnika va telefonlar haqida boshlang‘ich tushunchalar',
        ru: 'Базовое понимание техники и телефонов',
        en: 'Basic understanding of electronics and smartphones'
      }
    ],
    responsibilities: [
      {
        uz: 'Mijozlarga tovarlarni tanlashda yordam berish va ularni namoyish qilish',
        ru: 'Помощь клиентам в выборе товаров и их демонстрация',
        en: 'Helping customers choose products and demonstrating features'
      },
      {
        uz: 'Vitrina tozaligi va tovarlar tartibini saqlash',
        ru: 'Поддержание чистоты витрины и порядка товаров',
        en: 'Maintaining window cleanliness and proper shelf placement'
      }
    ],
    benefits: [
      {
        uz: 'Oylik maosh + sotuvdan foiz (bonuslar)',
        ru: 'Оклад + процент от продаж (бонусы)',
        en: 'Base salary + competitive sales commission bonuses'
      },
      {
        uz: 'Kompaniya hisobidan bepul tushlik va korporativ forma',
        ru: 'Бесплатный обед и корпоративная форма за счет компании',
        en: 'Free catered lunch and corporate uniform'
      }
    ],
    contactPhone: '+998 78 123 55 55',
    contactEmail: 'hr@texnomart.uz'
  },
  {
    id: 'job-6',
    title: {
      uz: 'Yetkazib berish xizmati haydovchisi (Kuryer)',
      ru: 'Водитель службы доставки (Курьер)',
      en: 'Delivery Service Courier (With car)'
    },
    company: 'Express Express',
    logoBg: 'bg-rose-600',
    region: 'namangan',
    classification: 'ordinary',
    category: 'sales',
    type: 'Part-time',
    salary: '4,500,000 - 9,000,000 UZS',
    minSalary: 4500000,
    postedDate: { uz: 'Kecha', ru: 'Вчера', en: 'Yesterday' },
    description: {
      uz: 'O‘zining shaxsiy avtomobiliga ega bo‘lgan, buyurtmalarni tez va xavfsiz yetkazib bera oladigan kuryerlarni jamoamizga chorlaymiz.',
      ru: 'Приглашаем в нашу команду курьеров со своим автомобилем, способных быстро и безопасно доставлять заказы.',
      en: 'We invite couriers with personal cars who can deliver packages quickly and safely across the region to join our team.'
    },
    requirements: [
      {
        uz: 'B toifali haydovchilik guvohnomasi va shaxsiy mashina',
        ru: 'Водительское удостоверение категории B и личный автомобиль',
        en: 'Category B driver license and a personal operational car'
      },
      {
        uz: 'Namangan shahrini yaxshi bilish',
        ru: 'Хорошее знание города Наманган',
        en: 'Good knowledge of Namangan city streets'
      }
    ],
    responsibilities: [
      {
        uz: 'Do‘kondan buyurtmalarni olib, mijozlar manziliga vaqtida eltish',
        ru: 'Забор заказов из магазина и своевременная доставка клиентам',
        en: 'Picking up orders and delivering them to clients on time'
      }
    ],
    benefits: [
      {
        uz: 'Yoqilg‘i xarajatlari kompaniya tomonidan to‘liq qoplanadi',
        ru: 'Расходы на топливо полностью компенсируются компанией',
        en: 'Fuel and petrol expenses are fully covered by the employer'
      }
    ],
    contactPhone: '+998 99 888 77 66',
    contactEmail: 'delivery@express.uz'
  },
  {
    id: 'job-7',
    title: {
      uz: 'Mehmonxona Administratori',
      ru: 'Администратор отеля',
      en: 'Hotel Front Desk Administrator'
    },
    company: 'Bukhara Plaza Hotel',
    logoBg: 'bg-slate-700',
    region: 'bukhara',
    classification: 'ordinary',
    category: 'hr_edu_medicine',
    type: 'Full-time',
    salary: '4,000,000 - 6,000,000 UZS',
    minSalary: 4000000,
    postedDate: { uz: '3 kun oldin', ru: '3 дня назад', en: '3 days ago' },
    description: {
      uz: 'Buxoroning tarixiy qismida joylashgan zamonaviy mehmonxonaga xorijiy va mahalliy sayyohlarni kutib oladigan administrator qidirilmoqda.',
      ru: 'В современный отель в исторической части Бухары требуется администратор для приема иностранных и местных туристов.',
      en: 'A modern boutique hotel in the historic heart of Bukhara is seeking an administrator to welcome international and local tourists.'
    },
    requirements: [
      {
        uz: 'O‘zbek va rus tillarini bilish shart (Ingliz tili afzallik beradi)',
        ru: 'Обязательное знание узбекского и русского языков (английский приветствуется)',
        en: 'Fluent Uzbek and Russian are required (English conversational is a big plus)'
      },
      {
        uz: 'Kompyuter va MS Office dasturlarini bilish',
        ru: 'Знание компьютера и программ MS Office',
        en: 'Good computer literacy and knowledge of MS Office tools'
      }
    ],
    responsibilities: [
      {
        uz: 'Mehmonlarni ro‘yxatdan o‘tkazish va xonalarga joylashtirish',
        ru: 'Регистрация и размещение гостей по номерам',
        en: 'Registering guests, check-in/check-out coordination'
      }
    ],
    benefits: [
      {
        uz: 'Ahil jamoa va chiroyli muhit',
        ru: 'Дружный коллектив и приятная атмосфера',
        en: 'Friendly team environment and pristine traditional setting'
      }
    ],
    contactPhone: '+998 65 222 33 44',
    contactEmail: 'info@bukharaplaza.uz'
  },
  {
    id: 'job-8',
    title: {
      uz: 'Bosh Oshpaz yordamchisi (Milliy taomlar)',
      ru: 'Помощник шеф-повара (Национальная кухня)',
      en: 'Assistant Chef (National Uzbek cuisine)'
    },
    company: 'Milliy Taomlar Choyxonasi',
    logoBg: 'bg-orange-600',
    region: 'navoiy',
    classification: 'ordinary',
    category: 'sales',
    type: 'Full-time',
    salary: '4,500,000 - 6,500,000 UZS',
    minSalary: 4500000,
    postedDate: { uz: '4 kun oldin', ru: '4 дня назад', en: '4 days ago' },
    description: {
      uz: 'Navoiy shahridagi mashhur oilaviy restoranimizga milliy taomlar pishirishda epchil bo‘lgan, tajribali oshpaz yordamchisi zarur.',
      ru: 'В наш известный семейный ресторан в городе Навои требуется опытный помощник повара, умеющий готовить национальные блюда.',
      en: 'Our popular family restaurant in Navoiy is looking for a handy kitchen assistant experienced in national Uzbek dishes.'
    },
    requirements: [
      {
        uz: 'Oshxona sohasida kamida 1 yillik tajriba va tozalikka rioya qilish',
        ru: 'Опыт работы на кухне не менее 1 года и соблюдение чистоты',
        en: 'At least 1 year of professional kitchen experience and strong hygiene focus'
      }
    ],
    responsibilities: [
      {
        uz: 'Masalliqlarni tayyorlash va taom pishirish jarayonida yordamlashish',
        ru: 'Подготовка ингредиентов и помощь в процессе приготовления блюд',
        en: 'Preparing fresh ingredients and assisting during the main cooking processes'
      }
    ],
    benefits: [
      {
        uz: 'Kompaniya hisobidan kuniga 3 mahal issiq ovqat',
        ru: '3-разовое горячее питание за счет заведения',
        en: '3 hot delicious meals a day completely free'
      }
    ],
    contactPhone: '+998 79 221 00 99',
    contactEmail: 'hr@milliytomlar.uz'
  },

  // --- DAVLAT ISHLARI (STATE / GOVERNMENT JOBS) ---
  {
    id: 'job-9',
    title: {
      uz: 'Maktab Informatika O‘qituvchisi',
      ru: 'Учитель информатики в школе',
      en: 'School Computer Science & IT Teacher'
    },
    company: 'Xalq Ta’limi Vazirligi (12-maktab)',
    logoBg: 'bg-teal-700',
    region: 'qashqadaryo',
    classification: 'state',
    category: 'hr_edu_medicine',
    type: 'Full-time',
    salary: '3,500,000 - 5,500,000 UZS',
    minSalary: 3500000,
    postedDate: { uz: 'Bugun', ru: 'Сегодня', en: 'Today' },
    description: {
      uz: 'Qarshi shahridagi davlat maktabiga yuqori sinf o‘quvchilariga dasturlash asoslari va kompyuter savodxonligini o‘rgatadigan oliy ma’lumotli o‘qituvchi taklif etiladi.',
      ru: 'Государственная школа в городе Карши приглашает дипломированного учителя для обучения учащихся старших классов основам программирования.',
      en: 'A public secondary school in Karshi is seeking a qualified teacher to instruct high school students in programming fundamentals and general IT literacy.'
    },
    requirements: [
      {
        uz: 'Pedagogik yoki IT yo‘nalishida oliy ma’lumot (Diplom shart)',
        ru: 'Высшее педагогическое или ИТ-образование (обязателен диплом)',
        en: 'Higher degree in Pedagogy or Computer Science (diploma required)'
      },
      {
        uz: 'Scratch, Python va MS Office dasturlari bo‘yicha bilim',
        ru: 'Знание Scratch, Python и программ MS Office',
        en: 'Familiarity with Scratch, basic Python, and office suites'
      }
    ],
    responsibilities: [
      {
        uz: 'Davlat o‘quv dasturi asosida darslarni qiziqarli o‘tish',
        ru: 'Проведение уроков в соответствии с государственной учебной программой',
        en: 'Conducting classes excitingly in accordance with the national school curricula'
      },
      {
        uz: 'Maktab kompyuter xonasi jihozlarini nazorat qilish',
        ru: 'Контроль оборудования школьного компьютерного класса',
        en: 'Supervising school computer lab equipment and status'
      }
    ],
    benefits: [
      {
        uz: 'Rasmiy davlat ish staji va barcha ijtimoiy kafolatlar (Mehnat kodeksi)',
        ru: 'Официальный стаж государственной работы и социальный пакет',
        en: 'Official state work records and full social security benefits (Labor Code)'
      },
      {
        uz: 'Ustama haqlar olish imkoniyati (sertifikatlar mavjud bo‘lsa)',
        ru: 'Возможность получения надбавок (при наличии сертификатов)',
        en: 'Eligibility for government premium bonuses (with relevant certifications)'
      }
    ],
    contactPhone: '+998 75 221 40 12',
    contactEmail: 'qashqadaryo-edu@gov.uz'
  },
  {
    id: 'job-10',
    title: {
      uz: 'Katta Mutaxassis (Moliya Bo‘limi)',
      ru: 'Старший специалист (Финансовый отдел)',
      en: 'Senior Specialist (Finance Department)'
    },
    company: 'Viloyat Davlat Soliq Boshqarmasi',
    logoBg: 'bg-indigo-900',
    region: 'surxondaryo',
    classification: 'state',
    category: 'finance',
    type: 'Full-time',
    salary: '5,000,000 - 7,500,000 UZS',
    minSalary: 5000000,
    postedDate: { uz: 'Kecha', ru: 'Вчера', en: 'Yesterday' },
    description: {
      uz: 'Termiz shahridagi viloyat davlat idorasiga hisobotlarni tekshirish va byudjet hisob-kitoblarini yuritish bo‘yicha katta mutaxassis lavozimiga tanlov e’lon qilinadi.',
      ru: 'Объявляется конкурс на должность старшего специалиста по проверке отчетности и ведению бюджетных расчетов в Термезе.',
      en: 'A public selection process is opened for the position of Senior Financial Analyst for report audits and budget estimations in Termez.'
    },
    requirements: [
      {
        uz: 'Iqtisodiy, moliya yoki buxgalteriya sohasida oliy ma’lumot',
        ru: 'Высшее экономическое, финансовое или бухгалтерское образование',
        en: 'University degree in Economics, Finance, or Accounting'
      },
      {
        uz: 'Kamida 2 yillik ish staji (Davlat tizimlarida tajriba afzallik beradi)',
        ru: 'Опыт работы не менее 2 лет (желателен опыт в госсистемах)',
        en: 'Minimum of 2 years professional experience (public sector background is a plus)'
      }
    ],
    responsibilities: [
      {
        uz: 'Moliyaviy hisobotlarni oylik va choraklik tahlil qilish',
        ru: 'Ежемесячный и ежеквартальный анализ финансовых отчетов',
        en: 'Preparing and reviewing monthly and quarterly financial analysis reports'
      }
    ],
    benefits: [
      {
        uz: 'Mehnat kodeksi asosida to‘liq kafolatlar, davlat xizmatchisi maqomi',
        ru: 'Полные гарантии ТК, статус государственного служащего',
        en: 'Full employment rights, civil servant official registry status'
      }
    ],
    contactPhone: '+998 76 223 88 99',
    contactEmail: 'surxon-soliq@soliq.uz'
  },
  {
    id: 'job-11',
    title: {
      uz: 'Kardiolog Shifokor (Davlat shifoxonasi)',
      ru: 'Врач-кардиолог (Государственная больница)',
      en: 'Cardiologist MD (Public District Hospital)'
    },
    company: 'Sog‘liqni Saqlash Vazirligi (Tibbiyot birlashmasi)',
    logoBg: 'bg-emerald-700',
    region: 'khwarazm',
    classification: 'state',
    category: 'hr_edu_medicine',
    type: 'Full-time',
    salary: '4,500,000 - 8,500,000 UZS',
    minSalary: 4500000,
    postedDate: { uz: '3 kun oldin', ru: '3 дня назад', en: '3 days ago' },
    description: {
      uz: 'Urganch tuman ko‘p tarmoqli markaziy shifoxonasiga yuqori malakali Kardiolog shifokor doimiy ishga taklif qilinadi.',
      ru: 'В Ургенчскую районную многопрофильную больницу требуется квалифицированный врач-кардиолог на постоянную работу.',
      en: 'Urgench District Central Hospital is seeking a qualified Cardiologist MD for a full-time permanent position.'
    },
    requirements: [
      {
        uz: 'Oliy tibbiy ma’lumot va kardiologiya yo‘nalishida tor mutaxassislik sertifikati',
        ru: 'Высшее медицинское образование и сертификат по кардиологии',
        en: 'Medical Doctor degree and certified specialization in Cardiology'
      }
    ],
    responsibilities: [
      {
        uz: 'Bemorlarni qabul qilish, tashxis qo‘yish va davolash kurslarini belgilash',
        ru: 'Прием пациентов, диагностика и назначение курсов лечения',
        en: 'Inpatient and outpatient checkups, diagnosis, and treatment curation'
      }
    ],
    benefits: [
      {
        uz: 'Davlat tomonidan uy-joy ajratish imtiyozlari (qishloq joylarida)',
        ru: 'Государственные жилищные льготы (в сельской местности)',
        en: 'Eligibility for rural medical housing subsidies from the government'
      }
    ],
    contactPhone: '+998 62 225 11 12',
    contactEmail: 'xorazm-health@ssv.uz'
  },
  {
    id: 'job-12',
    title: {
      uz: 'Yetakchi Arxivist (Davlat Arxiv)',
      ru: 'Ведущий архивист (Государственный архив)',
      en: 'Lead Archivist (State National Archives)'
    },
    company: 'O‘zbekiston Milliy Arxiv boshqarmasi',
    logoBg: 'bg-slate-600',
    region: 'karakalpakstan',
    classification: 'state',
    category: 'hr_edu_medicine',
    type: 'Full-time',
    salary: '3,000,000 - 4,500,000 UZS',
    minSalary: 3000000,
    postedDate: { uz: '5 kun oldin', ru: '5 дней назад', en: '5 days ago' },
    description: {
      uz: 'Nukus shahridagi Qoraqalpog‘iston Respublikasi Markaziy davlat arxiviga tarixiy hujjatlarni tartibga solish va saqlash uchun mutaxassis kerak.',
      ru: 'В Центральный государственный архив Республики Каракалпакстан в Нукусе требуется специалист для упорядочения документов.',
      en: 'The Central State Archives of Karakalpakstan in Nukus is looking for a specialist to catalog and preserve historic records.'
    },
    requirements: [
      {
        uz: 'Tarix, arxivshunoslik yoki kutubxonashunoslik bo‘yicha oliy ma’lumot',
        ru: 'Высшее образование в области истории или архивного дела',
        en: 'Degree in History, Archival Science, or Library management'
      }
    ],
    responsibilities: [
      {
        uz: 'Hujjatlarni raqamlashtirish va elektron bazaga kiritish',
        ru: 'Оцифровка документов и внесение их в электронную базу',
        en: 'Scanning historic papers and entering metadata into state search indexes'
      }
    ],
    benefits: [
      {
        uz: 'Tinch, xavfsiz va ilmiy tadqiqotlar uchun mos muhit',
        ru: 'Спокойная обстановка, идеально подходящая для исследований',
        en: 'Quiet, secure, and academic research-supportive environment'
      }
    ],
    contactPhone: '+998 61 222 99 88',
    contactEmail: 'nukus-archive@archive.uz'
  }
];
