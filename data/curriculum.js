// Helper functions
const L = (name, url) => `<a href="${url}" target="_blank">${name}</a>`;
const AI = `<span class="ai-badge">AI</span>`;

const T = {
  heroTitle: { en: "THE LAUNCHPAD", ar: "منصة الانطلاق" },
  heroSub: { en: "A 24-Week Guided Self-Education Program for Saudi Youth — 2026 Edition", ar: "برنامج تعليم ذاتي موجّه لمدة 24 أسبوعاً للشباب السعودي — إصدار 2026" },
  heroTag: { en: "Build real skills. Earn your first income. No guesswork — every step is guided.", ar: "اكتسب مهارات حقيقية. احصل على أول دخل لك. لا تخمين — كل خطوة موجّهة." },
  secOverview: { en: "Program Overview", ar: "نظرة عامة على البرنامج" },
  secPhilosophy: { en: "Philosophy", ar: "الفلسفة" },
  secPrinciples: { en: "Core Principles", ar: "المبادئ الأساسية" },
  secStructure: { en: "Program Structure", ar: "هيكل البرنامج" },
  secTime: { en: "Weekly Time Commitment", ar: "الالتزام الزمني الأسبوعي" },
  secCurriculum: { en: "Week-by-Week Curriculum", ar: "المنهج أسبوعاً بأسبوع" },
  secResources: { en: "Resource Directory", ar: "دليل الموارد" },
  secCheckpoints: { en: "Milestones & Checkpoints", ar: "المراحل ونقاط التقييم" },
  secFreelance: { en: "Freelancing Launchpad", ar: "منصة العمل الحر" },
  secFinal: { en: "Final Words", ar: "كلمات أخيرة" },
  milestone: { en: "MILESTONE", ar: "الهدف المرحلي" },
  resource: { en: "Resource", ar: "المورد" },
  link: { en: "Link", ar: "الرابط" },
  targetOutcomes: { en: "Target Outcomes", ar: "النتائج المستهدفة" },
  howVerify: { en: "How to Verify", ar: "كيفية التحقق" },
  tracks: {
    english: { en: "English (Direct)", ar: "الإنجليزية (مباشر)" },
    immersion: { en: "English (Immersion)", ar: "الإنجليزية (انغماس)" },
    digital: { en: "Digital & Tech Literacy", ar: "الثقافة الرقمية والتقنية" },
    finance: { en: "Financial Literacy", ar: "الثقافة المالية" },
    thinking: { en: "Critical Thinking", ar: "التفكير النقدي" },
    freelance: { en: "Freelancing", ar: "العمل الحر" }
  },
  phases: {
    en: ["MONTH 1: FOUNDATIONS", "MONTH 2: BUILDING SKILLS", "MONTH 3: FIRST EARNINGS", "MONTH 4: GROWING CONFIDENCE", "MONTH 5: SPECIALIZATION", "MONTH 6: SUSTAINABLE INCOME"],
    ar: ["الشهر 1: الأساسيات", "الشهر 2: بناء المهارات", "الشهر 3: الأرباح الأولى", "الشهر 4: تنمية الثقة", "الشهر 5: التخصص", "الشهر 6: الدخل المستدام"]
  }
};

const PHILOSOPHY = {
  en: `
    <p>
      Saudi Arabia is building a new economy. Vision 2030 is opening doors for young people who can communicate in English, use digital tools, think critically, and earn independently. You don't need a university degree to walk through those doors — you need skills, discipline, and a guided path. That's what this program provides.
    </p>
    <p>
      This is not a get-rich-quick scheme. This is a 24-week structured learning journey that takes you from wherever you are today to someone with real, marketable skills. Every week, you will follow specific lessons, watch specific videos, complete specific exercises, and build toward specific goals. There is no guesswork. You open the program, follow the steps, and learn.
    </p>
    <p>
      AI tools like ChatGPT and Claude are woven into the program — not as the main event, but as your support system. They help you practice English, understand concepts faster, and work more efficiently. But the real learning comes from you: watching the courses, doing the exercises, building real projects, and eventually serving real clients.
    </p>
    <p>
      By Month 6, realistic and disciplined participants can expect to earn SAR 2,500–5,000 per month from freelancing — a meaningful supplementary income that can grow significantly in Year 2. More importantly, you will have skills that make you employable, entrepreneurial, and confident in Saudi Arabia's growing digital economy.
    </p>
  `,
  ar: `
    <p>
      المملكة العربية السعودية تبني اقتصاداً جديداً. رؤية 2030 تفتح الأبواب للشباب الذين يستطيعون التواصل بالإنجليزية واستخدام الأدوات الرقمية والتفكير النقدي والكسب بشكل مستقل. لا تحتاج لشهادة جامعية لدخول هذه الأبواب — تحتاج مهارات وانضباط ومسار موجّه. هذا ما يقدمه هذا البرنامج.
    </p>
    <p>
      هذا ليس مخطط ثراء سريع. هذه رحلة تعلم منظمة لمدة 24 أسبوعاً تأخذك من أي مكان أنت فيه اليوم إلى شخص يملك مهارات حقيقية قابلة للتسويق. كل أسبوع، ستتبع دروساً محددة وتشاهد فيديوهات محددة وتكمل تمارين محددة وتبني نحو أهداف محددة. لا تخمين. تفتح البرنامج وتتبع الخطوات وتتعلم.
    </p>
    <p>
      أدوات الذكاء الاصطناعي مثل ChatGPT وClaude مدمجة في البرنامج — ليس كنجم العرض، بل كنظام دعم لك. تساعدك على ممارسة الإنجليزية وفهم المفاهيم بشكل أسرع والعمل بكفاءة أكبر. لكن التعلم الحقيقي يأتي منك: مشاهدة الدورات وأداء التمارين وبناء مشاريع حقيقية وخدمة عملاء حقيقيين في النهاية.
    </p>
    <p>
      بحلول الشهر السادس، يمكن للمشاركين الواقعيين والملتزمين توقع كسب 2,500–5,000 ريال سعودي شهرياً من العمل الحر — دخل إضافي ذو معنى يمكن أن ينمو بشكل كبير في السنة الثانية. والأهم أنك ستمتلك مهارات تجعلك قابلاً للتوظيف وريادياً وواثقاً في الاقتصاد الرقمي المتنامي في السعودية.
    </p>
  `
};

const PRINCIPLES = {
  en: [
    {
      title: "Every Step is Guided.",
      description: "No vague instructions. Every week points you to exact courses, specific videos, and precise exercises. You never have to search for what to learn next."
    },
    {
      title: "AI is Your Support Tool.",
      description: "ChatGPT and Claude help you practice, check your work, and move faster. But they don't replace the learning — you build real understanding through structured courses and hands-on practice."
    },
    {
      title: "English Opens Doors.",
      description: "For Saudi youth entering the job market or freelancing, English proficiency unlocks access to international clients, better-paying opportunities, and the world's best free educational content."
    },
    {
      title: "Understand Tech, Don't Just Code.",
      description: "You don't need to become a programmer. You need to understand what variables, functions, and APIs are — the language of technology — so you can work with developers, use no-code tools, and navigate the digital world confidently."
    },
    {
      title: "Earn Realistically.",
      description: "Month 1–2 is pure learning. By Month 3, you start earning your first SAR 500–1,500. By Month 6, disciplined participants reach SAR 2,500–5,000/month. These are honest numbers based on real Saudi market data."
    },
    {
      title: "Built for Saudi Reality.",
      description: "This program uses Saudi platforms (Mustaqil, Khamsat, Haraj, Salla), SAR currency, Islamic finance principles, and aligns with Vision 2030. It's made for you, not translated from somewhere else."
    }
  ],
  ar: [
    {
      title: "كل خطوة موجّهة.",
      description: "لا تعليمات غامضة. كل أسبوع يوجهك إلى دورات محددة وفيديوهات معينة وتمارين دقيقة. لن تحتاج أبداً للبحث عما تتعلمه بعد ذلك."
    },
    {
      title: "الذكاء الاصطناعي أداة دعم.",
      description: "ChatGPT وClaude يساعدانك على الممارسة والتحقق من عملك والتحرك بشكل أسرع. لكنهما لا يحلان محل التعلم — أنت تبني فهماً حقيقياً من خلال دورات منظمة وممارسة عملية."
    },
    {
      title: "الإنجليزية تفتح الأبواب.",
      description: "للشباب السعودي الداخل لسوق العمل أو العمل الحر، إتقان الإنجليزية يفتح الوصول إلى عملاء دوليين وفرص أفضل أجراً وأفضل محتوى تعليمي مجاني في العالم."
    },
    {
      title: "افهم التقنية، لا تبرمج فقط.",
      description: "لا تحتاج لتصبح مبرمجاً. تحتاج أن تفهم ما هي المتغيرات والدوال وواجهات البرمجة — لغة التكنولوجيا — حتى تتمكن من العمل مع المطورين واستخدام أدوات بدون كود والتنقل في العالم الرقمي بثقة."
    },
    {
      title: "اكسب بواقعية.",
      description: "الشهر 1–2 تعلم خالص. بحلول الشهر 3، تبدأ بكسب أول 500–1,500 ريال. بحلول الشهر 6، المشاركون الملتزمون يصلون إلى 2,500–5,000 ريال/شهر. هذه أرقام صادقة مبنية على بيانات السوق السعودي الحقيقية."
    },
    {
      title: "مبني للواقع السعودي.",
      description: "هذا البرنامج يستخدم منصات سعودية (مستقل، خمسات، حراج، سلة)، والريال السعودي، ومبادئ التمويل الإسلامي، ومتوافق مع رؤية 2030. مصنوع لك، ليس مترجماً من مكان آخر."
    }
  ]
};

const PHASE_TABLE = {
  en: [
    {
      phase: "MONTH 1: FOUNDATIONS",
      outcome: "Set up accounts, start courses, establish daily learning habit",
      income: "SAR 0 (learning phase)"
    },
    {
      phase: "MONTH 2: BUILDING SKILLS",
      outcome: "Complete beginner courses, first portfolio items, platform profiles live",
      income: "SAR 0–500 (first micro-gigs)"
    },
    {
      phase: "MONTH 3: FIRST EARNINGS",
      outcome: "First paid projects delivered, 2–3 client reviews earned",
      income: "SAR 500–1,500"
    },
    {
      phase: "MONTH 4: GROWING CONFIDENCE",
      outcome: "Repeat clients emerging, services refined, rates increasing",
      income: "SAR 1,000–2,500"
    },
    {
      phase: "MONTH 5: SPECIALIZATION",
      outcome: "Niche identified, portfolio strong, consistent project flow",
      income: "SAR 1,500–3,500"
    },
    {
      phase: "MONTH 6: SUSTAINABLE INCOME",
      outcome: "Stable client base, multiple services, clear growth path for Year 2",
      income: "SAR 2,500–5,000"
    }
  ],
  ar: [
    {
      phase: "الشهر 1: الأساسيات",
      outcome: "إنشاء الحسابات، بدء الدورات، تأسيس عادة التعلم اليومية",
      income: "0 ريال (مرحلة التعلم)"
    },
    {
      phase: "الشهر 2: بناء المهارات",
      outcome: "إكمال دورات المبتدئين، عناصر المحفظة الأولى، ملفات المنصات مفعّلة",
      income: "0–500 ريال (أول مهام صغيرة)"
    },
    {
      phase: "الشهر 3: الأرباح الأولى",
      outcome: "تسليم أول مشاريع مدفوعة، كسب 2–3 تقييمات عملاء",
      income: "500–1,500 ريال"
    },
    {
      phase: "الشهر 4: تنمية الثقة",
      outcome: "ظهور عملاء متكررين، تحسين الخدمات، زيادة الأسعار",
      income: "1,000–2,500 ريال"
    },
    {
      phase: "الشهر 5: التخصص",
      outcome: "تحديد التخصص، محفظة قوية، تدفق مشاريع مستمر",
      income: "1,500–3,500 ريال"
    },
    {
      phase: "الشهر 6: الدخل المستدام",
      outcome: "قاعدة عملاء مستقرة، خدمات متعددة، مسار نمو واضح للسنة الثانية",
      income: "2,500–5,000 ريال"
    }
  ]
};

const TIME_COMMIT = {
  en: [
    ["English (Direct & Immersion):", "5–7 hrs/week — Structured courses + daily listening practice + AI conversation practice"],
    ["Digital & Tech Literacy:", "3–5 hrs/week — Understanding programming concepts, no-code tools, how software works"],
    ["Financial Literacy:", "2–3 hrs/week — Personal finance courses, budgeting practice, Saudi banking basics"],
    ["Critical Thinking:", "2–3 hrs/week — Online courses, analysis exercises, reflection writing"],
    ["Freelancing:", "3–5 hrs/week — Profile building, proposal writing, client work (increases in later months)"],
    ["Total:", "15–23 hrs/week — About 2–3 hours per day. Consistency beats intensity."]
  ],
  ar: [
    ["الإنجليزية (مباشر وانغماس):", "5–7 ساعات/أسبوع — دورات منظمة + ممارسة استماع يومية + ممارسة محادثة مع AI"],
    ["الثقافة الرقمية والتقنية:", "3–5 ساعات/أسبوع — فهم مفاهيم البرمجة، أدوات بدون كود، كيف يعمل البرنامج"],
    ["الثقافة المالية:", "2–3 ساعات/أسبوع — دورات التمويل الشخصي، ممارسة الميزانية، أساسيات البنوك السعودية"],
    ["التفكير النقدي:", "2–3 ساعات/أسبوع — دورات عبر الإنترنت، تمارين تحليلية، كتابة تأملية"],
    ["العمل الحر:", "3–5 ساعات/أسبوع — بناء الملف، كتابة العروض، عمل العميل (يزداد في الأشهر اللاحقة)"],
    ["المجموع:", "15–23 ساعة/أسبوع — حوالي 2–3 ساعات يومياً. الاستمرارية أفضل من الشدة."]
  ]
};

const OVERVIEW = {
  en: `
    <p>
      The Launchpad is a <strong>24-week guided self-education program</strong> designed for Saudi youth (18–25) who want to build real skills without a university degree. Every week gives you exact lessons to follow, specific videos to watch, and clear exercises to complete.
    </p>
    <ul>
      <li>Learn English through structured courses designed for Arabic speakers</li>
      <li>Understand technology and programming concepts (not coding — tech literacy)</li>
      <li>Build financial literacy with Saudi-specific knowledge (SAR, Islamic finance, STCPay)</li>
      <li>Develop critical thinking through university-level free courses</li>
      <li>Start earning from freelancing by Month 3 (realistic target: SAR 2,500–5,000/month by Month 6)</li>
      <li>Use AI tools as your support system throughout the journey</li>
    </ul>
    <p>
      This program is aligned with Vision 2030 and built specifically for the Saudi market. You don't need any prior experience — just a phone or laptop, internet access, and the commitment to show up every day.
    </p>
  `,
  ar: `
    <p>
      منصة الانطلاق هي <strong>برنامج تعليم ذاتي موجّه لمدة 24 أسبوعاً</strong> مصمم للشباب السعودي (18–25) الذين يريدون بناء مهارات حقيقية بدون شهادة جامعية. كل أسبوع يعطيك دروساً محددة لتتبعها وفيديوهات معينة لتشاهدها وتمارين واضحة لتكملها.
    </p>
    <ul>
      <li>تعلم الإنجليزية من خلال دورات منظمة مصممة للناطقين بالعربية</li>
      <li>افهم التكنولوجيا ومفاهيم البرمجة (ليس البرمجة — الثقافة التقنية)</li>
      <li>ابنِ الثقافة المالية بمعرفة سعودية محددة (ريال، تمويل إسلامي، STCPay)</li>
      <li>طوّر التفكير النقدي من خلال دورات جامعية مجانية</li>
      <li>ابدأ الكسب من العمل الحر بحلول الشهر 3 (هدف واقعي: 2,500–5,000 ريال/شهر بحلول الشهر 6)</li>
      <li>استخدم أدوات الذكاء الاصطناعي كنظام دعم خلال الرحلة</li>
    </ul>
    <p>
      هذا البرنامج متوافق مع رؤية 2030 ومبني خصيصاً للسوق السعودي. لا تحتاج أي خبرة سابقة — فقط هاتف أو حاسوب محمول وإنترنت والتزام بالحضور كل يوم.
    </p>
  `
};

const WEEKS = [
  {
    "week": 1,
    "title": {
      "en": "Getting Started",
      "ar": "البدء"
    },
    "milestone": {
      "en": "Create learning accounts and understand foundational concepts",
      "ar": "إنشاء حسابات التعلم والفهم الأساسي للمفاهيم"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 1 (Lessons 1-5)**\nStart with <a href=\"https://www.youtube.com/@ZAmericanEnglish\" target=\"_blank\">ZAmericanEnglish YouTube channel</a> — Ahmed Abu Zaid's structured beginner course for Arabic speakers. Watch Lessons 1-5 which cover greetings, basic introductions, and pronunciation. This is your backbone for English this week.\n\n**Duolingo Setup**\nDownload Duolingo app. Select \"English for Arabic Speakers\" as your learning path. Complete Unit 1 (takes 15-20 minutes). Set a daily reminder.\n\n**What to focus on:** Pronunciation of vowels, basic greetings (hello, goodbye, thank you), and confidence speaking.",
        "ar": "**كورس ZAmericanEnglish المستوى الأول (الدروس 1-5)**\nابدأ مع <a href=\"https://www.youtube.com/@ZAmericanEnglish\" target=\"_blank\">قناة ZAmericanEnglish على يوتيوب</a> — كورس منظم للمبتدئين من أحمد أبو زيد. شاهد الدروس 1-5 التي تغطي التحيات والتقديم الأساسي والنطق.\n\n**إعداد Duolingo**\nحمّل تطبيق Duolingo. اختر \"English for Arabic Speakers\" كمسارك. أكمل Unit 1 (يستغرق 15-20 دقيقة). اضبط تنبيهًا يوميًا.\n\n**ركّز على:** نطق الحروف الصوتية والتحيات الأساسية والثقة في التحدث.",
        "intensity": "light"
      },
      "immersion": {
        "en": "**BBC 6 Minute English Episodes**\nListen to <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\" target=\"_blank\">BBC 6 Minute English: 'First Impressions'</a> and \"Learning a Language\" episodes. These are short (6 minutes each), perfect for beginners.\n\n**Activity:** Write down 10 new words you hear and their meanings. Don't worry about understanding everything — focus on listening rhythm and new vocabulary.\n\n**Resources:** Access free via BBC Learning English website or Spotify podcast app.",
        "ar": "**حلقات BBC 6 Minute English**\nاستمع إلى <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\" target=\"_blank\">BBC 6 Minute English: 'First Impressions'</a> وحلقة \"Learning a Language\". كل حلقة 6 دقائق فقط، مثالية للمبتدئين.\n\n**النشاط:** دوّن 10 كلمات جديدة تسمعها ومعانيها. لا تقلق من فهم كل شيء — ركّز على إيقاع الاستماع والمفردات الجديدة.\n\n**الموارد:** متاحة مجانًا عبر موقع BBC Learning English أو تطبيق Spotify.",
        "intensity": "light"
      },
      "digital": {
        "en": "**CS50 2024 Lecture 0: Scratch**\nWatch <a href=\"https://www.youtube.com/watch?v=2WtPyqwTLKM\" target=\"_blank\">Harvard CS50 Week 0 on YouTube</a> (full lecture ~2 hours). Focus on the first 45 minutes about computational thinking and algorithms. You will NOT write code — you will learn WHAT code is and how computers think.\n\n**Key Concepts:** What is an algorithm? What is a sequence? What does a computer need to be told?\n\n**Goal:** By the end, you can explain: \"An algorithm is a step-by-step solution to a problem.\"",
        "ar": "**محاضرة Harvard CS50 الأسبوع 0: Scratch**\nشاهد <a href=\"https://www.youtube.com/watch?v=2WtPyqwTLKM\" target=\"_blank\">محاضرة Harvard CS50 على يوتيوب</a> (حوالي ساعتين). ركّز على أول 45 دقيقة عن التفكير الحسابي والخوارزميات. لن تكتب أكوادًا — ستتعلم ما هي البرمجة.\n\n**المفاهيم الرئيسية:** ما هي الخوارزمية؟ ما هو التسلسل؟ ماذا يحتاج الحاسوب أن يُخبر به؟\n\n**الهدف:** أن تستطيع القول: \"الخوارزمية حل خطوة بخطوة لمشكلة ما.\"",
        "intensity": "light"
      },
      "finance": {
        "en": "**Khan Academy Financial Literacy Unit 1**\nEnroll in <a href=\"https://www.khanacademy.org/college-careers-more/financial-literacy\" target=\"_blank\">Khan Academy Financial Literacy</a> (completely free). Watch all videos in Unit 1: \"Welcome to Personal Finance\" (~30 minutes total). Topics: What is personal finance? Why does it matter?\n\n**Key takeaway:** Personal finance is about managing YOUR money — earning, saving, spending, investing.\n\n**Activity:** Write down 3 financial goals you have for the next 12 months.",
        "ar": "**وحدة Khan Academy للثقافة المالية الشخصية 1**\nالتحق بـ <a href=\"https://www.khanacademy.org/college-careers-more/financial-literacy\" target=\"_blank\">Khan Academy Financial Literacy</a> (مجاني تماما). شاهد جميع مقاطع الفيديو في الوحدة 1 (حوالي 30 دقيقة). الموضوعات: ما هي الثقافة المالية؟\n\n**النقطة الرئيسية:** الثقافة المالية تدور حول إدارة أموالك — الكسب والادخار والإنفاق والاستثمار.\n\n**النشاط:** اكتب 3 أهداف مالية لديك للأشهر الـ 12 القادمة.",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Coursera \"Think Again: How to Reason and Argue\" (Duke University)**\nEnroll free (audit option) at <a href=\"https://www.coursera.org/learn/think-again-how-to-reason-and-argue\" target=\"_blank\">Coursera Duke Critical Thinking</a>. Complete Week 1 videos (~2 hours). Topics: What is an argument? How do we reason?\n\n**Goal:** Understand the difference between a strong argument and a weak one.\n\n**Note:** This is foundational for all learning — you need to think critically about what you learn.",
        "ar": "**دورة Coursera \"Think Again: How to Reason and Argue\" (جامعة Duke)**\nالتحق مجانًا (خيار المراقبة) في <a href=\"https://www.coursera.org/learn/think-again-how-to-reason-and-argue\" target=\"_blank\">دورة Coursera Duke</a>. أكمل مقاطع الفيديو بالأسبوع 1 (حوالي ساعتين). الموضوعات: ما هي الحجة؟ كيف نفكر؟\n\n**الهدف:** فهم الفرق بين الحجة القوية والضعيفة.\n\n**ملاحظة:** هذا أساسي لجميع التعلم — تحتاج إلى التفكير النقدي حول ما تتعلمه.",
        "intensity": "light"
      },
      "freelance": {
        "en": "**Create Accounts (No Profile Setup Yet)**\nSign up for:\n1. <a href=\"https://www.fiverr.com/\" target=\"_blank\">Mustaqil</a> (Saudi platform — easier for you)\n2. <a href=\"https://khamsat.com/\" target=\"_blank\">Khamsat</a> (Arabic interface, popular in Saudi Arabia)\n3. <a href=\"https://www.upwork.com/\" target=\"_blank\">Upwork</a> (international, English interface)\n\n**Research Phase:** Browse Khamsat and Mustaqil. Look at gigs under these categories: Design, Writing, Data Entry, Translation. Which services do you see repeated? (These are high-demand.)\n\n**Write down:** 3 services you think you could learn to offer in the next 8 weeks.",
        "ar": "**إنشاء حسابات (بدون إعداد ملف شخصي حتى الآن)**\nاشترك في:\n1. <a href=\"https://www.fiverr.com/\" target=\"_blank\">Mustaqil</a> (منصة سعودية — أسهل لك)\n2. <a href=\"https://khamsat.com/\" target=\"_blank\">Khamsat</a> (واجهة عربية، شهيرة في السعودية)\n3. <a href=\"https://www.upwork.com/\" target=\"_blank\">Upwork</a> (منصة عالمية)\n\n**مرحلة البحث:** تصفح Khamsat و Mustaqil. انظر إلى الخدمات المطلوبة: التصميم والكتابة والبيانات والترجمة. أي الخدمات تراها متكررة؟\n\n**اكتب:** 3 خدمات تعتقد أنك تستطيع تعلم تقديمها.",
        "intensity": "light"
      }
    }
  },
  {
    "week": 2,
    "title": {
      "en": "Building Vocabulary & Understanding",
      "ar": "بناء المفردات والفهم"
    },
    "milestone": {
      "en": "Expand English vocabulary to 200+ words and recognize digital literacy concepts",
      "ar": "توسيع المفردات الإنجليزية وفهم مفاهيم الثقافة الرقمية"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 1 (Lessons 6-12)**\nContinue with <a href=\"https://www.youtube.com/@ZAmericanEnglish\" target=\"_blank\">ZAmericanEnglish</a> Lessons 6-12. Topics: Colors, numbers, family members, simple questions. Watch 1 lesson per day.\n\n**Duolingo Unit 2**\nComplete Duolingo Unit 2 (5-10 minutes daily). You're building muscle memory for speaking.\n\n**ChatGPT Voice Practice <span class=\"ai-badge\">AI</span>**\nUse <a href=\"https://chatgpt.com\" target=\"_blank\">ChatGPT Voice Mode</a> (or phone with ChatGPT app). Ask: \"Can you ask me 5 basic greeting questions and I'll answer?\" This is speaking practice — not the main course, just support.",
        "ar": "**ZAmericanEnglish المستوى الأول (الدروس 6-12)**\nاستمر مع <a href=\"https://www.youtube.com/@ZAmericanEnglish\" target=\"_blank\">ZAmericanEnglish</a> الدروس 6-12. الموضوعات: الألوان والأرقام والعائلة والأسئلة البسيطة. شاهد درسًا واحدًا يوميًا.\n\n**Duolingo Unit 2**\nأكمل وحدة Duolingo 2 (5-10 دقائق يوميًا). أنت تبني ذاكرة عضلية للتحدث.\n\n**ممارسة الصوت مع ChatGPT <span class=\"ai-badge\">AI</span>**\nاستخدم <a href=\"https://chatgpt.com\" target=\"_blank\">ChatGPT Voice Mode</a>. اطلب: \"هل يمكنك أن تسأليني 5 أسئلة تحية أساسية؟\" هذا تدريب على التحدث — دعم فقط.",
        "intensity": "light"
      },
      "immersion": {
        "en": "**BBC 6 Minute English (2 Episodes)**\nListen to <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\" target=\"_blank\">'Technology and You'</a> and \"'Working from Home'\" episodes.\n\n**Transcription Activity:** Pause the video every 30 seconds. Write down 5 complete sentences you hear word-for-word. This trains your ear.\n\n**Vocabulary:** Keep a notebook of new words. Write 1 example sentence for each.",
        "ar": "**BBC 6 Minute English (حلقتان)**\nاستمع إلى حلقات <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\" target=\"_blank\">'Technology and You'</a> و \"'Working from Home'\".\n\n**نشاط النسخ:** توقف عن الفيديو كل 30 ثانية. اكتب 5 جمل كاملة تسمعها حرفيًا. هذا يدرب أذنك.\n\n**المفردات:** احتفظ بدفتر ملاحظات للكلمات الجديدة. اكتب جملة مثال واحدة لكل كلمة.",
        "intensity": "light"
      },
      "digital": {
        "en": "**CS50 Lecture 0 Continued: Scratch & Visual Programming**\nRewatch the second half of <a href=\"https://www.youtube.com/watch?v=2WtPyqwTLKM\" target=\"_blank\">CS50 Week 0</a> (minutes 45-90). Focus on: What is a variable? What is a loop? What is a function?\n\n**Hands-On (No Coding):** Visit <a href=\"https://scratch.mit.edu\" target=\"_blank\">Scratch.mit.edu</a> and explore sample projects. Don't create yet — just play existing projects and understand: \"This project has a character. The character moves in a loop. That's a loop.\" You're learning visually.\n\n**Concept Goal:** By week's end, explain: \"A variable is a container for information.\"",
        "ar": "**محاضرة CS50 الأسبوع 0 الجزء الثاني**\nأعد مشاهدة الجزء الثاني من {{L(\"CS50 Week 0\", \"https://www.youtube.com/watch?v=2WtPyqwTLKM\"}} (من الدقيقة 45-90). ركّز على: ما هو المتغير؟ ما هي الحلقة؟ ما هي الدالة؟\n\n**عملي (بدون كود):** زُر {{L(\"Scratch.mit.edu\", \"https://scratch.mit.edu\")}} واستكشف المشاريع النموذجية. لا تنشئ حتى الآن — فقط العب المشاريع الموجودة وافهم: \"هذا المشروع له شخصية. الشخصية تتحرك في حلقة.\"\n\n**الهدف:** اشرح: \"المتغير حاوية للمعلومات.\"",
        "intensity": "light"
      },
      "finance": {
        "en": "**Khan Academy Financial Literacy Unit 2**\nWatch all videos in Unit 2: \"Earning and Income\" (25-30 minutes). Topics: What is income? Salary vs. wages? Why do people earn differently?\n\n**Reflection:** Write in a notebook: \"What are 3 ways people in Saudi Arabia earn money?\" Think about jobs you know (teachers, drivers, shopkeepers, consultants).\n\n**Connection to your path:** Freelancing is a form of \"earning income.\" You'll be your own employer.",
        "ar": "**Khan Academy الوحدة 2: الكسب والدخل**\nشاهد جميع مقاطع الفيديو في الوحدة 2 (25-30 دقيقة). الموضوعات: ما هو الدخل؟ الراتب مقابل الأجور؟ لماذا يختلف الدخل؟\n\n**التأمل:** اكتب في دفتر ملاحظات: \"ما هي 3 طرق يكسب بها الناس أموالهم في السعودية؟\" فكّر في الوظائف التي تعرفها.\n\n**الاتصال بمسارك:** العمل الحر هو شكل من \"الكسب للدخل\". ستكون صاحب عملك الخاص.",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Coursera Duke \"Think Again\" Week 2**\nComplete Week 2 videos (2 hours): \"Identifying Arguments.\" Topics: What makes an argument? What are premises and conclusions?\n\n**Practice:** Read a simple news headline or social media post. Identify: What is the claim? What evidence supports it? Is it strong?\n\n**Skill:** By the end of this week, you can say: \"This argument has a clear premise and conclusion.\"",
        "ar": "**Coursera Duke الأسبوع 2: تحديد الحجج**\nأكمل مقاطع الفيديو بالأسبوع 2 (ساعتان). الموضوعات: ما الذي يصنع حجة؟ ما هي المقدمات والنتائج؟\n\n**التطبيق:** اقرأ عنوان أخبار بسيط أو منشور وسائط اجتماعية. حدّد: ما الادعاء؟ ما الدليل عليه؟ هل هو قوي؟\n\n**المهارة:** قل: \"هذه الحجة لها مقدمة ونتيجة واضحة.\"",
        "intensity": "light"
      },
      "freelance": {
        "en": "**Browse Gig Market (20 Gigs)**\nSpend 1 hour on Khamsat. Look at gigs in these categories:\n- Graphic Design (logos, social media posts)\n- Writing (articles, social media content)\n- Data Entry (typing, spreadsheets)\n- Translation (English-Arabic)\n\n**Analysis:** Which category has the MOST gigs? Which prices the highest? Which seem easiest for a beginner?\n\n**Write down:** The 3 services that interest you most. For each, write: \"Who buys this?\" \"How long does it take?\" \"What tools do I need?\"\n\n**Example:** \"Arabic Typing: Businesses and content creators buy this. Takes 1-2 hours per gig. I need a computer and Arabic keyboard.\"",
        "ar": "**تصفح سوق الخدمات (20 خدمة)**\nاقضِ ساعة على Khamsat. انظر إلى الخدمات في هذه الفئات:\n- التصميم الجرافيكي (الشعارات)\n- الكتابة (المقالات)\n- إدخال البيانات (الكتابة)\n- الترجمة (إنجليزي-عربي)\n\n**التحليل:** أي فئة تحتوي على أكثر الخدمات؟ أي منها الأسعار الأعلى؟ أي منها يبدو سهلاً للمبتدئ؟\n\n**اكتب:** 3 خدمات تهمك أكثر. لكل واحدة اكتب: \"من يشتريها؟\" \"كم تستغرق من الوقت؟\" \"ما الأدوات التي أحتاجها؟\"",
        "intensity": "light"
      }
    }
  },
  {
    "week": 3,
    "title": {
      "en": "First Practice",
      "ar": "الممارسة الأولى"
    },
    "milestone": {
      "en": "Complete first digital profile and deliver first understanding of online systems",
      "ar": "إكمال الملف الشخصي الأول وفهم أساسي للأنظمة الرقمية"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 1 (Lessons 13-20)**\nWatch Lessons 13-20 on <a href=\"https://www.youtube.com/@ZAmericanEnglish\" target=\"_blank\">ZAmericanEnglish</a> (1 lesson per day). Topics: Time, directions, shopping vocabulary. You're building a 500+ word active vocabulary.\n\n**Duolingo Unit 3**\nComplete Unit 3 (daily, 5-10 minutes).\n\n**Edraak English Course**\nSign up at <a href=\"https://www.edraak.org\" target=\"_blank\">Edraak.org</a> — a free Arabic-first learning platform with English courses designed for Arabic speakers (by British Council). Start the Conversational Skills for Beginners course.\n\n**ChatGPT Conversation Practice <span class=\"ai-badge\">AI</span>**\nAsk ChatGPT: \"Give me 10 common daily phrases in English with Arabic translations. Then ask me questions to see if I can use them.\"",
        "ar": "**ZAmericanEnglish الدروس 13-20**\nشاهد الدروس 13-20 على {{L(\"ZAmericanEnglish\", \"https://www.youtube.com/@ZAmericanEnglish\")}} (درس واحد يوميًا). الموضوعات: الوقت والاتجاهات ومفردات التسوق.\n\n**Duolingo Unit 3**\nأكمل الوحدة 3 (يوميًا).\n\n**ممارسة المحادثة مع ChatGPT <span class=\"ai-badge\">AI</span>**\nاطلب من ChatGPT: \"أعطني 10 عبارات شائعة يومية بالإنجليزية مع الترجمة العربية. ثم اسألني أسئلة لترى إن كنت أستطيع استخدامها.\"",
        "intensity": "light"
      },
      "immersion": {
        "en": "**British Council LearnEnglish A1 Listening**\nAccess <a href=\"https://learnenglish.britishcouncil.org/skills/listening\" target=\"_blank\">British Council LearnEnglish</a> and complete the \"A1 Listening\" section (3 activities, ~30 minutes total). These are designed for complete beginners.\n\n**TED Talk:** Watch <a href=\"https://www.ted.com/talks/matt_cutts_try_something_new_for_30_days\" target=\"_blank\">'Try Something New for 30 Days' by Matt Cutts</a> (3 minutes) with Arabic subtitles. Focus on: Can you catch any repeated words?\n\n**Vocabulary Builder:** Write 5 new words you learned this week.",
        "ar": "**British Council LearnEnglish مستوى A1 الاستماع**\nادخل إلى {{L(\"British Council LearnEnglish\", \"https://learnenglish.britishcouncil.org/skills/listening\")}} وأكمل قسم \"A1 Listening\" (3 أنشطة، حوالي 30 دقيقة). مصممة للمبتدئين تماما.\n\n**حديث TED:** شاهد {{L(\"'Try Something New for 30 Days' by Matt Cutts\", \"https://www.ted.com/talks/matt_cutts_try_something_new_for_30_days\")}} (3 دقائق) مع الترجمات العربية.\n\n**بناء المفردات:** اكتب 5 كلمات جديدة تعلمتها هذا الأسبوع.",
        "intensity": "light"
      },
      "digital": {
        "en": "**Google Digital Garage: Module 1**\nStart <a href=\"https://learndigital.withgoogle.com/digitalgarage\" target=\"_blank\">Google Digital Garage Free Course</a> and complete Module 1: \"The Online Opportunity\" (45 minutes). Topics: What is the internet? What is a website? What is a domain?\n\n**Key Concepts to Understand:**\n- A website is a collection of pages\n- A domain is the website's address (like www.example.com)\n- A server is a computer that holds websites\n\n**No coding — just concepts.** Think of it like: \"What is the post office?\" You're learning the postal system, not delivering mail.",
        "ar": "**Google Digital Garage: الوحدة الأولى**\nابدأ {{L(\"Google Digital Garage Free Course\", \"https://learndigital.withgoogle.com/digitalgarage\")}} وأكمل الوحدة الأولى (45 دقيقة). الموضوعات: ما هو الإنترنت؟ ما هو الموقع الإلكتروني؟ ما هو النطاق؟\n\n**المفاهيم الرئيسية:**\n- الموقع الإلكتروني مجموعة من الصفحات\n- النطاق هو عنوان الموقع (مثل www.example.com)\n- الخادم هو الحاسوب الذي يحتفظ بالمواقع الإلكترونية\n\n**بدون أكواد — فقط مفاهيم.**",
        "intensity": "light"
      },
      "finance": {
        "en": "**Khan Academy Financial Literacy Unit 3**\nWatch all videos in Unit 3: \"Saving and Budgeting\" (30-40 minutes). Topics: What is a budget? How do you save money?\n\n**Create Your First Budget:**\nOpen Google Sheets or a notebook. Write down:\n- Monthly income (estimate): SAR ____\n- Essential expenses (food, rent, transport): SAR ____\n- Savings goal: SAR ____\n\n**Example:** Income 2000 SAR, Expenses 1500 SAR, Savings 500 SAR.\n\n**Reflection:** What will you save for? (Emergency fund? A course? A laptop?)",
        "ar": "**Khan Academy الوحدة 3: الادخار والميزانية**\nشاهد جميع مقاطع الفيديو (30-40 دقيقة). الموضوعات: ما هي الميزانية؟ كيف تدخر المال؟\n\n**أنشئ ميزانيتك الأولى:**\nافتح Google Sheets أو دفتر ملاحظات. اكتب:\n- الدخل الشهري: ريال سعودي ____\n- النفقات الأساسية: ريال سعودي ____\n- هدف الادخار: ريال سعودي ____\n\n**مثال:** الدخل 2000 ريال، النفقات 1500 ريال، الادخار 500 ريال.\n\n**التأمل:** ماذا ستدخر من أجله؟",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Coursera Duke \"Think Again\" Week 3**\nComplete Week 3 videos (2 hours): \"Recognizing Fallacies.\" Topics: What are logical fallacies? Common examples (ad hominem, strawman, etc.).\n\n**Practice Exercise:** Find 3 social media posts or comments. For each, identify: Is this a strong argument or a fallacy? Why?\n\n**Example Fallacy:** \"Everyone at my university thinks this is true, so it must be true.\" (This is appeal to authority/popularity — a fallacy.)",
        "ar": "**Coursera Duke الأسبوع 3: التعرف على المغالطات**\nأكمل مقاطع الفيديو بالأسبوع 3 (ساعتان). الموضوعات: ما المغالطات المنطقية؟ أمثلة شائعة.\n\n**تمرين عملي:** ابحث عن 3 منشورات أو تعليقات وسائط اجتماعية. لكل منها حدّد: هل هذه حجة قوية أم مغالطة؟ لماذا؟\n\n**مثال مغالطة:** \"الجميع في جامعتي يعتقدون هذا، لذا يجب أن يكون صحيحًا.\" (هذه مغالطة استئناف السلطة.)",
        "intensity": "light"
      },
      "freelance": {
        "en": "**Complete Your Khamsat Profile**\n1. Write a bio in Arabic (50-100 words): \"I am [your name], and I offer [your service]. I am learning and passionate about helping customers.\"\n2. Add a professional photo (or avatar if you prefer privacy).\n3. <span class=\"ai-badge\">AI</span> Use ChatGPT to review and improve your bio: \"I wrote this bio for my freelance profile. Can you make it more professional and engaging?\"\n4. List ONE simple service (e.g., \"Arabic Typing,\" \"Data Entry,\" \"Social Media Copy\") at SAR 25 per gig.\n\n**Goal:** Your first profile goes LIVE this week.\n\n**Important:** Start small. SAR 25 is not about money — it's about getting your first review.",
        "ar": "**إكمال ملفك الشخصي على Khamsat**\n1. اكتب سيرة ذاتية بالعربية (50-100 كلمة): \"أنا [اسمك]، وأقدم [خدمتك]. أتعلم وأنا متحمس لمساعدة العملاء.\"\n2. أضف صورة احترافية أو صورة رمزية.\n3. <span class=\"ai-badge\">AI</span> استخدم ChatGPT لمراجعة سيرتك: \"اكتبت هذه السيرة. هل تستطيع جعلها أكثر احترافية؟\"\n4. قائمة خدمة واحدة بسيطة (مثل \"كتابة عربية\" أو \"إدخال بيانات\") بـ 25 ريال سعودي.\n\n**الهدف:** يجب أن يبدأ ملفك الشخصي الأول هذا الأسبوع.\n\n**مهم:** ابدأ صغيرًا. 25 ريال ليس عن المال — إنه عن الحصول على أول مراجعة.",
        "intensity": "light"
      }
    }
  },
  {
    "week": 4,
    "title": {
      "en": "Month 1 Review",
      "ar": "مراجعة الشهر الأول"
    },
    "milestone": {
      "en": "Complete Level 1 English, launch first freelance gig, understand digital systems",
      "ar": "إنهاء المستوى الأول من الإنجليزية وإطلاق أول خدمة عمل حر"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 1 Complete (Lessons 21-30)**\nFinish the final 10 lessons of Level 1 on {{L(\"ZAmericanEnglish\", \"https://www.youtube.com/@ZAmericanEnglish\")}}. You now have a 600+ word vocabulary and can handle basic conversations.\n\n**Duolingo Unit 4**\nComplete Unit 4 (daily, 5-10 minutes). You should be close to 300+ lessons by now.\n\n**Self-Assessment:**\nRecord yourself reading 10 sentences in English (use your phone voice recorder). Listen back. How is your pronunciation? Are you confident?",
        "ar": "**ZAmericanEnglish المستوى الأول مكتمل (الدروس 21-30)**\nأنهِ آخر 10 دروس من المستوى الأول على {{L(\"ZAmericanEnglish\", \"https://www.youtube.com/@ZAmericanEnglish\")}}. لديك الآن مفردات تزيد عن 600 كلمة.\n\n**Duolingo Unit 4**\nأكمل الوحدة 4 (يوميًا).\n\n**التقييم الذاتي:**\nسجّل نفسك تقرأ 10 جمل بالإنجليزية. استمع للتسجيل. كيف هو نطقك؟ هل أنت واثق؟",
        "intensity": "light"
      },
      "immersion": {
        "en": "**BBC 6 Minute English: 3 Episodes of Your Choice**\nListen to any 3 episodes of {{L(\"BBC 6 Minute English\", \"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\")}} that interest you (technology, lifestyle, health, news, etc.).\n\n**Writing Task:** Write a 50-word summary of your favorite episode in English. Use simple sentences. Example: \"This episode talks about how people work from home. It is good because you can save time. It is bad because you might be lonely.\"\n\n**Goal:** You're now understanding longer content and summarizing in English.",
        "ar": "**BBC 6 Minute English: 3 حلقات من اختيارك**\nاستمع إلى أي 3 حلقات من {{L(\"BBC 6 Minute English\", \"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\")}} تهمك.\n\n**مهمة الكتابة:** اكتب ملخص بـ 50 كلمة بالإنجليزية. استخدم جملاً بسيطة.\n\n**الهدف:** أنت الآن تفهم محتوى أطول وتلخص بالإنجليزية.",
        "intensity": "light"
      },
      "digital": {
        "en": "**Google Digital Garage Module 2**\nComplete Module 2: \"Your First Steps in Online Success\" (45-60 minutes). Topics: What is a website? What is SEO (Search Engine Optimization)? How do businesses use the internet?\n\n**Create Google Account (if you don't have one)**\nVisit {{L(\"Google Account Signup\", \"https://accounts.google.com/signup\")}} and create a free account. You'll use this for future digital projects.\n\n**Reflection:** Write down: \"What is SEO and why does it matter?\" (Answer: SEO helps people find your website on Google.)",
        "ar": "**Google Digital Garage الوحدة 2**\nأكمل الوحدة 2: \"خطواتك الأولى في النجاح عبر الإنترنت\" (45-60 دقيقة). الموضوعات: ما هو الموقع الإلكتروني؟ ما هو تحسين محرك البحث (SEO)؟\n\n**إنشاء حساب Google**\nزُر {{L(\"Google Account Signup\", \"https://accounts.google.com/signup\")}} وأنشئ حسابًا مجانيًا.\n\n**التأمل:** اكتب: \"ما هو SEO ولماذا يهم؟\"",
        "intensity": "light"
      },
      "finance": {
        "en": "**Khan Academy Financial Literacy Unit 4**\nWatch all videos in Unit 4: \"Investing and Retirement\" (30-40 minutes). Topics: What is investing? Why should you think about retirement early? (Simple intro — no advanced concepts yet.)\n\n**Open STCPay Account (Saudi)**\nVisit {{L(\"STCPay\", \"https://www.stcpay.com.sa/\")}} and open a digital wallet if you don't have one. This is important for freelance payments in Saudi Arabia.\n\n**Review Month 1:** Look at your budget from Week 3. Did you stick to it? What was easy? What was hard?",
        "ar": "**Khan Academy الوحدة 4: الاستثمار والتقاعد**\nشاهد جميع مقاطع الفيديو (30-40 دقيقة). الموضوعات: ما الاستثمار؟ لماذا يجب أن تفكر في التقاعد مبكرًا؟\n\n**فتح حساب STCPay**\nزُر {{L(\"STCPay\", \"https://www.stcpay.com.sa/\")}} وافتح محفظة رقمية إن لم تكن تملك واحدة.\n\n**مراجعة الشهر الأول:** انظر إلى ميزانيتك من الأسبوع 3. هل التزمت بها؟ ما الذي كان سهلاً؟",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Coursera Duke \"Think Again\" Week 4 COMPLETE**\nFinish Week 4 videos (2 hours): \"Building Arguments.\" You now understand arguments, fallacies, and how to think critically.\n\n**Reflection Essay:** Write 200 words on this prompt: \"Before starting this course, I believed _____ was a good argument. Now I think _____. Here's why: _____.\"\n\nExample: \"Before, I thought 'Everyone does it' was a good reason to do something. Now I know it's a fallacy called appeal to authority.\"\n\n**This is foundational.** Critical thinking helps you learn better in ALL areas.",
        "ar": "**Coursera Duke \"Think Again\" الأسبوع 4 مكتمل**\nأنهِ مقاطع الفيديو بالأسبوع 4 (ساعتان). أنت الآن تفهم الحجج والمغالطات والتفكير النقدي.\n\n**مقالة التأمل:** اكتب 200 كلمة حول: \"قبل بدء هذه الدورة، اعتقدت أن _____ كانت حجة جيدة. الآن أعتقد _____. إليك السبب: _____.\"\n\n**هذا أساسي.** التفكير النقدي يساعدك على التعلم بشكل أفضل.",
        "intensity": "light"
      },
      "freelance": {
        "en": "**Month 1 Freelance Status Check**\n✓ Accounts created (Mustaqil, Khamsat, Upwork)\n✓ Khamsat profile live with 1 service\n? Have you received ANY inquiries yet? Even \"I'm interested but have questions\"?\n\n**This Week's Goals:**\n- Complete your Mustaqil profile (Arabic) with 1-2 services\n- Make sure Khamsat is fully set up (profile photo, bio, service description, pricing)\n- Browse Upwork (don't create profile yet — just explore)\n\n**Expectations:** You may have 0 sales this month. That's NORMAL. You're building your online presence. By month 2, you'll start getting micro-gigs.\n\n**Reflection:** What was the hardest part of setting up? What made you proud?",
        "ar": "**فحص حالة العمل الحر للشهر الأول**\n✓ تم إنشاء الحسابات\n✓ ملف Khamsat نشط مع خدمة واحدة\n? هل تلقيت أي استفسارات؟\n\n**أهداف هذا الأسبوع:**\n- أكمل ملفك الشخصي على Mustaqil بـ 1-2 خدمات\n- تأكد من أن Khamsat مكتمل (صورة الملف الشخصي والسيرة والخدمة والتسعير)\n- تصفح Upwork (لا تنشئ ملفًا شخصيًا حتى الآن)\n\n**التوقعات:** قد لا يكون لديك مبيعات هذا الشهر. هذا طبيعي. أنت تبني وجودك الرقمي.\n\n**التأمل:** ما الجزء الأصعب؟ ما الذي جعلك فخوراً؟",
        "intensity": "light"
      }
    }
  },
  {
    "week": 5,
    "title": {
      "en": "Expanding Horizons",
      "ar": "توسيع الآفاق"
    },
    "milestone": {
      "en": "Move to Level 2 English, understand digital tools, deliver first micro-gig",
      "ar": "الانتقال إلى المستوى الثاني من الإنجليزية وتسليم أول خدمة صغيرة"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 2 (Lessons 1-7)**\nStart {{L(\"ZAmericanEnglish Level 2\", \"https://www.youtube.com/@ZAmericanEnglish\")}} — you've graduated! Topics: Past tense, asking deeper questions, more complex conversations. Watch 1 lesson per day.\n\n**Duolingo Unit 5**\nComplete Unit 5 (daily). You should be at 350+ lessons now.\n\n**Self-Writing Practice <span class=\"ai-badge\">AI</span>:**\nWrite a 100-word paragraph about yourself in English: \"My name is _____. I am from _____. I speak _____. I am learning English because _____. I enjoy _____.\"\n\nThen ask ChatGPT: \"I wrote this paragraph in English. Can you correct any grammar mistakes?\"",
        "ar": "**ZAmericanEnglish المستوى الثاني (الدروس 1-7)**\nابدأ {{L(\"ZAmericanEnglish Level 2\", \"https://www.youtube.com/@ZAmericanEnglish\")}} — لقد تخرجت! الموضوعات: الزمن الماضي والأسئلة الأعمق والمحادثات الأكثر تعقيدًا.\n\n**Duolingo Unit 5**\nأكمل الوحدة 5 (يوميًا).\n\n**ممارسة الكتابة الذاتية <span class=\"ai-badge\">AI</span>:**\nاكتب فقرة بـ 100 كلمة عن نفسك بالإنجليزية. ثم اطلب من ChatGPT: \"صححت أي أخطاء نحوية؟\"",
        "intensity": "light"
      },
      "immersion": {
        "en": "**Subscribe to \"News in Slow English\"**\nFind {{L(\"News in Slow English podcast\", \"https://newsinslowenglish.com/\")}} on Spotify or your podcast app. Listen to 2 episodes (each ~10 minutes). Topics are international news, but spoken SLOWLY and clearly for English learners.\n\n**TED Talk:** Watch {{L(\"'The Power of Believing That You Can Improve' by Carol Dweck\", \"https://www.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve\")}} (10 minutes, subtitles available). Carol teaches about growth mindset — very relevant to your learning journey.\n\n**Connection:** You're expanding beyond textbook English to real-world content.",
        "ar": "**اشترك في \"News in Slow English\"**\nابحث عن {{L(\"News in Slow English podcast\", \"https://newsinslowenglish.com/\")}} على Spotify. استمع إلى حلقتين (كل حلقة حوالي 10 دقائق). الأخبار تُتحدث بببطء ووضوح.\n\n**حديث TED:** شاهد {{L(\"'The Power of Believing That You Can Improve' by Carol Dweck\", \"https://www.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve\")}} (10 دقائق). كارول تتحدث عن عقلية النمو — مهم لرحلتك التعليمية.\n\n**الاتصال:** أنت تتوسع بعيدًا عن الإنجليزية الكتابية إلى محتوى العالم الحقيقي.",
        "intensity": "light"
      },
      "digital": {
        "en": "**Google Digital Garage Module 3**\nComplete Module 3: \"Build Your Web Presence\" (45-60 minutes). Topics: How do you create a website? What is a domain? What is social media?\n\n**Explore Canva (Free)**\nVisit {{L(\"Canva.com\", \"https://www.canva.com\")}} (free version). Sign up with your Google account. Explore templates. Create 1 simple social media post (Instagram or Twitter size). Pick any topic: \"My learning journey,\" \"A favorite quote,\" \"A Saudi landscape.\" This is visual design — no coding, just creativity.\n\n**Goal:** Understand that DESIGN is a skill you can learn. Many freelancers make money on design.",
        "ar": "**Google Digital Garage الوحدة 3**\nأكمل الوحدة 3: \"بناء وجودك الرقمي\" (45-60 دقيقة). الموضوعات: كيف تنشئ موقعًا إلكترونيًا؟ ما هو النطاق؟\n\n**استكشف Canva (مجاني)**\nزُر {{L(\"Canva.com\", \"https://www.canva.com\")}} (النسخة المجانية). اشترك بحسابك على Google. استكشف القوالب. أنشئ منشور وسائط اجتماعية واحد بسيط. اختر أي موضوع. هذا تصميم بصري — لا أكواد.\n\n**الهدف:** افهم أن التصميم مهارة يمكنك تعلمها.",
        "intensity": "light"
      },
      "finance": {
        "en": "**Coursera \"Financial Literacy\" by Alfaisal University (Arabic)**\nEnroll free at {{L(\"Coursera Financial Literacy\", \"https://www.coursera.org/learn/financial-literacy\")}} (or search for \"Alfaisal Financial Literacy\"). This course is in Arabic and covers personal finance in the Saudi context. Complete Week 1 videos (1-1.5 hours).\n\n**Topics:** Money management, budgeting, saving in Islam (important in Saudi culture).\n\n**Connection:** This is DIRECTLY relevant to your freelancing journey. You'll learn Islamic finance principles that apply to your earnings.",
        "ar": "**دورة Coursera \"الثقافة المالية\" من جامعة الفيصل (عربي)**\nالتحق مجانًا في {{L(\"Coursera Financial Literacy\", \"https://www.coursera.org/learn/financial-literacy\")}}. هذه الدورة بالعربية وتغطي الثقافة المالية في السياق السعودي. أكمل مقاطع الفيديو بالأسبوع الأول.\n\n**الموضوعات:** إدارة المال والميزانية والادخار في الإسلام.\n\n**الاتصال:** هذا مباشرة ذو صلة برحلتك في العمل الحر. ستتعلم مبادئ التمويل الإسلامي.",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Start Coursera: \"Introduction to Logic &amp; Critical Thinking\" (Duke University)**\nEnroll free at {{L(\"Coursera Logic &amp; Critical Thinking (Duke)\", \"https://www.coursera.org/specializations/logic-critical-thinking-duke\")}} and complete Week 1 videos (~1.5 hours). Topics: Thinking clearly, avoiding mental traps, everyday reasoning.\n\n**This is the second Duke Coursera course in your thinking track.** You're learning critical thinking from two angles: formal arguments (Think Again) and logical reasoning (this specialization).\n\n**Skill:** By week's end, you can identify when you're making assumptions without evidence.",
        "ar": "**ابدأ Coursera: \"مقدمة في المنطق والتفكير النقدي\" (جامعة Duke)**\nالتحق مجانًا في {{L(\"Coursera Logic &amp; Critical Thinking (Duke)\", \"https://www.coursera.org/specializations/logic-critical-thinking-duke\")}} وأكمل مقاطع الفيديو بالأسبوع الأول (حوالي 1.5 ساعة). الموضوعات: التفكير الواضح وتجنب الفخاخ الذهنية.\n\n**هذا يكمل دورة Duke. أنت تتعلم التفكير النقدي من زاويتين: الحجج الرسمية والتفكير اليومي.\n\n**المهارة:** بنهاية الأسبوع، يمكنك تحديد متى تفترض شيئًا بدون دليل.",
        "intensity": "light"
      },
      "freelance": {
        "en": "**DELIVER YOUR FIRST GIG**\nPick one of your listed services on Khamsat (the SAR 25 one). Check if there are any inquiries. If not, don't panic — here's what to do:\n\n1. Create a \"sample\" of your work (e.g., if you offer typing, type a sample document; if you offer data entry, create a sample spreadsheet).\n2. Post it as an update to your Khamsat profile: \"I'm ready to help! Here's an example of my work.\"\n3. Alternatively, ask a friend or family member if they need your service, and deliver it for SAR 25 as your first gig.\n\n**Goal:** By the end of Week 5, you should have:\n- 1 completed gig\n- 1 client review (even if it's just \"Good work!\")\n- Real experience in what freelancing feels like\n\n**Earnings:** SAR 25 is not real income. This is about building your portfolio and confidence.",
        "ar": "**سلّم أول خدمة لك**\nاختر خدمة واحدة من الخدمات المدرجة على Khamsat. تحقق من الاستفسارات. إن لم يكن هناك استفسارات:\n\n1. أنشئ \"عينة\" من عملك (مثل: نموذج كتابة أو جدول بيانات).\n2. انشره كتحديث في ملفك الشخصي.\n3. بدلاً من ذلك، اطلب من صديق أو أحد أفراد العائلة خدمتك وسلمها بـ 25 ريالاً.\n\n**الهدف:** بنهاية الأسبوع 5:\n- خدمة واحدة مكتملة\n- مراجعة من عميل واحد\n- تجربة حقيقية في العمل الحر\n\n**الأرباح:** 25 ريال ليس دخلاً حقيقيًا. هذا عن بناء محفظتك والثقة.",
        "intensity": "light"
      }
    }
  },
  {
    "week": 6,
    "title": {
      "en": "Content & Communication",
      "ar": "المحتوى والتواصل"
    },
    "milestone": {
      "en": "Develop content creation skills and maintain 2+ active gigs",
      "ar": "تطوير مهارات إنشاء المحتوى والحفاظ على خدمتين نشطتين أو أكثر"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 2 (Lessons 8-14)**\nContinue Level 2 on {{L(\"ZAmericanEnglish\", \"https://www.youtube.com/@ZAmericanEnglish\")}} (1 lesson per day). You're building more complex sentence structures.\n\n**Duolingo Unit 6**\nComplete Unit 6 (daily). Aim for a 7-day streak.\n\n**Daily Diary Writing <span class=\"ai-badge\">AI</span>:**\nWrite a 100-word diary entry in English EVERY DAY for 7 days. Topics: \"What I did today,\" \"What I learned,\" \"How I'm feeling about my progress.\"\n\nExamples:\n- Day 1: \"Today I watched a video about Saudi culture. I learned that...\"\n- Day 2: \"Today I completed 2 gigs on Khamsat. I felt...\"\n\nAt the end of the week, ask ChatGPT: \"I wrote 7 diary entries. Can you read them and tell me what grammar or vocabulary I should improve?\" <span class=\"ai-badge\">AI</span>",
        "ar": "**ZAmericanEnglish المستوى الثاني (الدروس 8-14)**\nاستمر في المستوى الثاني على {{L(\"ZAmericanEnglish\", \"https://www.youtube.com/@ZAmericanEnglish\")}} (درس واحد يوميًا).\n\n**Duolingo Unit 6**\nأكمل الوحدة 6 (يوميًا). استهدف سلسلة 7 أيام.\n\n**كتابة يوميات يومية <span class=\"ai-badge\">AI</span>:**\nاكتب مدخل يوميات بـ 100 كلمة بالإنجليزية كل يوم لـ 7 أيام. الموضوعات: \"ما فعلته اليوم\"، \"ما تعلمته\"، \"شعوري تجاه تقدمي\".\n\nفي نهاية الأسبوع، اطلب من ChatGPT: \"قرأت سبعة مدخلات. ما النحو والمفردات التي يجب أن أحسنها؟\" <span class=\"ai-badge\">AI</span>",
        "intensity": "light"
      },
      "immersion": {
        "en": "**BBC 6 Minute English (3 New Episodes)**\nListen to 3 episodes of your choice from {{L(\"BBC 6 Minute English\", \"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\")}}. Vary topics: business, lifestyle, technology, environment.\n\n**TED Talk:** Watch {{L(\"'The Power of Believing That You Can Improve' by Carol Dweck\", \"https://www.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve\")}} again (if you haven't) or pick a new TED Talk on YouTube. Write a 50-word reflection: \"What was the main idea? How does it apply to my life?\"\n\n**Advanced Listening:** Try to watch a YouTube video in English (any creator you like) WITHOUT subtitles. Just listen. How much do you understand now?",
        "ar": "**BBC 6 Minute English (3 حلقات جديدة)**\nاستمع إلى 3 حلقات من اختيارك من {{L(\"BBC 6 Minute English\", \"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\")}}. نوّع الموضوعات.\n\n**حديث TED:** شاهد {{L(\"'The Power of Believing That You Can Improve' by Carol Dweck\", \"https://www.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve\")}} مرة أخرى أو اختر واحدًا جديدًا. اكتب انعكاسًا بـ 50 كلمة.\n\n**استماع متقدم:** حاول مشاهدة فيديو YouTube بالإنجليزية بدون ترجمات. كم تفهم الآن؟",
        "intensity": "light"
      },
      "digital": {
        "en": "**Google Digital Garage Module 4**\nComplete Module 4: \"Plan Your Online Business Strategy\" (45-60 minutes). Topics: How do successful online businesses work? What is a business plan? How do you attract customers?\n\n**Design Task with Canva:**\nCreate a simple logo for your freelance \"brand.\" This takes 20-30 minutes in Canva. It doesn't need to be perfect — just practice design thinking. Download it as a PNG.\n\n**Where to use it:** Add this logo to your Khamsat profile, or use it on future social media posts. Branding matters!\n\n**Reflection:** \"If I were a business, what would my business plan be? Who would I serve?\"",
        "ar": "**Google Digital Garage الوحدة 4**\nأكمل الوحدة 4: \"خطط لاستراتيجية عملك الرقمية\" (45-60 دقيقة). الموضوعات: كيف تعمل الأعمال الناجحة عبر الإنترنت؟ ما هي خطة العمل؟\n\n**مهمة التصميم مع Canva:**\nأنشئ شعارًا بسيطًا لعلامتك التجارية للعمل الحر. احفظه كـ PNG.\n\n**أين تستخدمه:** أضفه إلى ملف Khamsat أو استخدمه في منشورات وسائط اجتماعية مستقبلية.\n\n**التأمل:** \"إذا كان لديّ عمل تجاري، ما خطتي؟ من سأخدم؟\"",
        "intensity": "light"
      },
      "finance": {
        "en": "**Alfaisal Coursera Week 2 (Arabic)**\nContinue the Financial Literacy course (in Arabic) and complete Week 2 videos. Topics: Savings strategies, managing debt, Islamic finance principles.\n\n**Khan Academy Unit 5:**\nAlso watch Khan Academy Financial Literacy Unit 5: \"Credit and Debt\" (20-30 minutes). Understand what credit is, why interest rates matter, and dangers of bad debt.\n\n**Personal Finance Review:**\nBy now, you might have earned SAR 25 from your first gig. Update your budget:\n- Income so far: SAR 25\n- Savings: SAR 25 (or use it as proof-of-concept that you CAN earn)\n\n**Reflection:** \"How will I manage my freelance earnings? Will I save, spend, or reinvest in learning new skills?\"",
        "ar": "**Alfaisal Coursera الأسبوع الثاني (عربي)**\nاستمر في دورة الثقافة المالية وأكمل مقاطع الفيديو بالأسبوع الثاني. الموضوعات: استراتيجيات الادخار وإدارة الديون والمبادئ الإسلامية.\n\n**Khan Academy الوحدة 5:**\nشاهد أيضًا Khan Academy الوحدة 5: \"الائتمان والدين\" (20-30 دقيقة).\n\n**مراجعة الثقافة المالية:**\nقد تكون قد كسبت 25 ريالاً. حدّث ميزانيتك.\n\n**التأمل:** \"كيف سأدير أرباحي من العمل الحر؟ هل سأدخّر أو أنفق أم أعيد الاستثمار؟\"",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Coursera Logic &amp; Critical Thinking (Duke) Week 2**\nComplete Week 2 videos (1.5 hours): \"Overcoming biases.\" Topics: How do our minds trick us? What are cognitive biases? How do we avoid them?\n\n**Practical Assignment:** Read one news article. Identify:\n1. What is the main claim?\n2. What bias might the writer have?\n3. What information is missing?\n4. What would a different perspective say?\n\n**Example:** An article says \"Freelancing is the future of work!\" But what might a skeptic say? What evidence would convince you it's true?\n\n**Connection:** These skills help you become a better learner and a better decision-maker.",
        "ar": "**Coursera المنطق والتفكير النقدي الأسبوع الثاني: التغلب على الانحيازات**\nأكمل مقاطع الفيديو بالأسبوع الثاني (1.5 ساعة). الموضوعات: كيف تخدعنا عقولنا؟ ما الانحيازات المعرفية؟\n\n**مهمة عملية:** اقرأ مقالة إخبارية واحدة. حدّد:\n1. ما هو الادعاء الرئيسي؟\n2. ما الانحياز الذي قد يكون لدى الكاتب؟\n3. ما المعلومات المفقودة؟\n4. ماذا ستقول وجهة نظر مختلفة؟\n\n**الاتصال:** هذه المهارات تساعدك تصبح متعلمًا أفضل.",
        "intensity": "light"
      },
      "freelance": {
        "en": "**Add Second Service on Khamsat**\nYou've delivered 1 gig (or did a sample). Now add a SECOND service. This could be:\n- If your first is typing: add \"data entry\"\n- If your first is writing: add \"article writing\" or \"social media posts\"\n- If your first is translation: add \"proofreading\"\n\nKeep pricing low (SAR 25-50) — you're building portfolio and experience.\n\n**This Week's Gig Goals:**\n- Complete 2-3 gigs total (from Week 5 + this week)\n- Get at least 1 review on each completed gig\n- Ask every client: \"Can you leave a review? It helps me grow!\"\n\n**Earnings Projection:** SAR 50-75 this week (if you complete 2-3 gigs at SAR 25 each).\n\n**Reality Check:** You're not making real money yet, and that's FINE. You're building:\n- Client communication skills\n- Project delivery experience\n- A portfolio with real reviews\n- Confidence that you CAN do this\n\n**By Month 2 end:** Goal is 3-5 gigs with SAR 100-500 total.",
        "ar": "**أضف خدمة ثانية على Khamsat**\nلقد سلمت خدمة واحدة. الآن أضف خدمة ثانية. يمكن أن تكون:\n- إذا كانت الأولى كتابة: أضف \"إدخال بيانات\"\n- إذا كانت الأولى ترجمة: أضف \"تصحيح\"\n\nاحتفظ بالتسعير منخفضًا (25-50 ريال).\n\n**أهداف الخدمات هذا الأسبوع:**\n- أكمل 2-3 خدمات إجمالاً\n- احصل على مراجعة واحدة على الأقل لكل خدمة مكتملة\n- اطلب من كل عميل: \"هل يمكنك ترك مراجعة؟ يساعدني على النمو!\"\n\n**توقع الأرباح:** 50-75 ريال هذا الأسبوع.\n\n**فحص الواقع:** أنت لا تكسب أموالاً حقيقية حتى الآن، وهذا طبيعي. أنت تبني:\n- مهارات التواصل مع العملاء\n- خبرة في تسليم المشاريع\n- محفظة مع مراجعات حقيقية\n- الثقة أنك تستطيع فعل هذا\n\n**بنهاية الشهر الثاني:** الهدف 3-5 خدمات بإجمالي 100-500 ريال.",
        "intensity": "light"
      }
    }
  },
  {
    "week": 7,
    "title": {
      "en": "Building Confidence",
      "ar": "بناء الثقة"
    },
    "milestone": {
      "en": "Complete Level 2 English, understand search and internet systems, scale to Upwork",
      "ar": "إكمال المستوى الثاني من الإنجليزية والتعامل مع Upwork دوليًا"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 2 (Lessons 15-22)**\nPush toward the end of Level 2 on {{L(\"ZAmericanEnglish\", \"https://www.youtube.com/@ZAmericanEnglish\")}} (1 lesson per day). You're now handling real-world English situations.\n\n**Duolingo Daily Streak Goal: 7 Days**\nAim for a 7-day streak this week. You should be at 400+ lessons total. Duolingo's streak mechanic keeps you motivated!\n\n**ChatGPT Conversation Practice <span class=\"ai-badge\">AI</span>:**\nTry a 3-minute conversation with ChatGPT about your daily routine. Speak (using Voice Mode) or type. Topics:\n- \"What did you do this morning?\"\n- \"What did you eat for breakfast?\"\n- \"What will you do this evening?\"\n\nPractice past tense, present tense, and future plans. Let ChatGPT ask follow-up questions.",
        "ar": "**ZAmericanEnglish المستوى الثاني (الدروس 15-22)**\nادفع نحو نهاية المستوى الثاني على {{L(\"ZAmericanEnglish\", \"https://www.youtube.com/@ZAmericanEnglish\")}} (درس واحد يوميًا).\n\n**هدف Duolingo Daily Streak: 7 أيام**\nاستهدف سلسلة 7 أيام هذا الأسبوع. يجب أن تكون قد أكملت أكثر من 400 درس.\n\n**ممارسة المحادثة مع ChatGPT <span class=\"ai-badge\">AI</span>:**\nجرب محادثة 3 دقائق مع ChatGPT عن روتينك اليومي. تحدث أو اكتب. الموضوعات:\n- \"ماذا فعلت هذا الصباح؟\"\n- \"ماذا أكلت على الإفطار؟\"\n- \"ماذا ستفعل هذا المساء؟\"",
        "intensity": "light"
      },
      "immersion": {
        "en": "**Podcasts in English: 2 Episodes**\nFind and listen to 2 episodes of {{L(\"Podcasts in English (Beginner Level)\", \"https://www.podcastsinenglish.com/\")}} at podcastsinenglish.com. Topics vary (culture, history, interviews, etc.).\n\n**NEW ACTIVITY:** Read the transcript AFTER listening. Compare what you heard vs. what's written. How much did you understand?\n\n**TED Talk:** Pick any TED Talk on YouTube that interests you (business, technology, self-improvement, anything). Watch with subtitles. Goal: understand 80%+.\n\n**Advanced:** Try ONE sentence without subtitles. Rewind and listen multiple times. What key words do you catch?",
        "ar": "**البودكاست بالإنجليزية: حلقتان**\nابحث واستمع إلى حلقتين من {{L(\"Podcasts in English (Beginner Level)\", \"https://www.podcastsinenglish.com/\")}} على المستوى المبتدئ.\n\n**نشاط جديد:** اقرأ النص بعد الاستماع. قارن ما سمعته مع ما هو مكتوب. كم فهمت؟\n\n**حديث TED:** اختر أي حديث TED يهمك على YouTube. شاهده مع الترجمات. الهدف: افهم 80%+ من المحتوى.\n\n**متقدم:** جرب جملة واحدة بدون ترجمات. أعد اللف والاستماع عدة مرات.",
        "intensity": "light"
      },
      "digital": {
        "en": "**Google Digital Garage Module 5**\nComplete Module 5: \"Get Discovered with Search\" (45-60 minutes). Topics: What is a search engine? How does Google work? What is SEO? How do people find you?\n\n**Elements of AI: Chapter 1**\nStart the free <a href=\"https://www.elementsofai.com\" target=\"_blank\">Elements of AI</a> course by University of Helsinki. Complete Chapter 1: \"What is AI?\" (~2 hours). This teaches you what AI actually is and isn't — no coding required, just understanding. Perfect for building your AI literacy.\n\n**Code.org Video: \"How the Internet Works\"**\nWatch {{L(\"Code.org 'How the Internet Works' (10 minutes)\", \"https://www.youtube.com/watch?v=Dxcc6ycm3Oc\")}} on YouTube. This is a beautifully simple explainer about servers, networks, and data transmission.\n\n**Conceptual Review:** Can you now explain (without coding):\n- What is an algorithm?\n- What is a variable?\n- What is AI?\n- What is an API?\n\nThese are the foundations for \"digital literacy\" — the tech backbone track of your learning.",
        "ar": "**Google Digital Garage الوحدة 5**\nأكمل الوحدة 5: \"اجعل نفسك مرئيًا من خلال البحث\" (45-60 دقيقة). الموضوعات: ما محرك البحث؟ كيف يعمل Google؟\n\n**فيديو Code.org: \"كيف يعمل الإنترنت\"**\nشاهد {{L(\"Code.org 'How the Internet Works' (10 minutes)\", \"https://www.youtube.com/watch?v=Dxcc6ycm3Oc\")}} على YouTube. هذا شرح بسيط جميل عن الخوادم والشبكات.\n\n**مراجعة مفاهيمية:** هل يمكنك الآن أن تشرح (بدون كود):\n- ما الخوارزمية؟\n- ما المتغير؟\n- ما الحلقة؟\n- ما API؟",
        "intensity": "light"
      },
      "finance": {
        "en": "**Alfaisal Coursera Week 3 (Arabic)**\nComplete Week 3 of the Financial Literacy course (in Arabic). Topics: Investment basics, understanding stock markets, Islamic investment principles.\n\n**Khan Academy: Personal Finance Unit 5 Review**\nYou've watched this already. Spend 30 minutes reviewing: What is credit? What is a credit card? What is interest?\n\n**Saudi Banking Research:**\nSpend 30 minutes researching {{L(\"Al Rajhi Bank\", \"https://www.alrajhibank.com.sa/\")} (a major Saudi Islamic bank). Check their youth savings account options. What are the benefits? What is the interest rate? This is relevant to YOUR freelance earnings.\n\n**Practical Application:** If you've earned SAR 100+ by now, research: Should you open a savings account to keep your earnings safe and earning interest?",
        "ar": "**Alfaisal Coursera الأسبوع الثالث (عربي)**\nأكمل الأسبوع الثالث من دورة الثقافة المالية. الموضوعات: أساسيات الاستثمار وفهم أسواق الأسهم.\n\n**مراجعة Khan Academy: الوحدة 5**\nقد شاهدتها بالفعل. اقضِ 30 دقيقة في المراجعة: ما الائتمان؟ ما بطاقة الائتمان؟ ما الفائدة؟\n\n**بحث البنوك السعودية:**\nاقضِ 30 دقيقة في البحث عن {{L(\"Al Rajhi Bank\", \"https://www.alrajhibank.com.sa/\")}} (بنك سعودي إسلامي رئيسي). تحقق من خيارات حساب الادخار الموجهة للشباب.\n\n**التطبيق العملي:** إذا كنت قد كسبت 100 ريال أو أكثر الآن، فكّر: هل يجب أن أفتح حساب ادخار؟",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Coursera Logic &amp; Critical Thinking (Duke) Week 3**\nComplete Week 3 videos (1.5 hours): \"Learning to learn better.\" Topics: How do we learn effectively? How do memory and attention work?\n\n**Practical Exercise:** Read ONE news article from a reputable source (BBC, Reuters, Aljazeera, etc.). Then:\n1. State the main claim in one sentence\n2. Identify any assumptions the article makes\n3. Is there missing information?\n4. What's another perspective?\n\nExample article: \"Remote work is more productive than office work.\"\n- Claim: Remote work is more productive\n- Assumption: \"Productivity\" can be measured; the study was rigorous\n- Missing info: How was it measured? What type of workers?\n- Other perspective: Some workers are more productive in offices due to collaboration\n\n**Goal:** You're now thinking like a critical consumer of information.",
        "ar": "**Coursera المنطق والتفكير النقدي الأسبوع الثالث: تعلم التعلم بشكل أفضل**\nأكمل مقاطع الفيديو بالأسبوع الثالث (1.5 ساعة). الموضوعات: كيف نتعلم بفعالية؟ كيف تعمل الذاكرة والانتباه؟\n\n**تمرين عملي:** اقرأ مقالة إخبارية واحدة من مصدر موثوق. ثم:\n1. اذكر الادعاء الرئيسي في جملة واحدة\n2. حدّد أي افتراضات تقدمها المقالة\n3. هل هناك معلومات مفقودة؟\n4. ما المنظور الآخر؟\n\n**الهدف:** أنت الآن تفكر مثل مستهلك معلومات نقدي.",
        "intensity": "light"
      },
      "freelance": {
        "en": "**Create Your Upwork Profile (English)**\nYou're ready for international clients! Create an Upwork profile ({{L(\"Upwork.com\", \"https://www.upwork.com\")}}):\n\n1. **Profile Bio:** Use ChatGPT to write a professional English bio: \"I am a freelancer offering [your services]. I have [X] years of experience (or completed [X] projects). My clients appreciate my [reliability, attention to detail, fast turnaround].\" <span class=\"ai-badge\">AI</span>\n\n2. **Services:** List 2-3 services in English. Examples:\n   - \"English-Arabic Translation\"\n   - \"Data Entry and Excel Spreadsheets\"\n   - \"Content Writing and Proofreading\"\n\n3. **Portfolio:** Add screenshots or documents of work you've done on Khamsat/Mustaqil.\n\n4. **Pricing:** Start at USD 5-15 per hour (Upwork's audience is international, so prices are higher than Saudi platforms).\n\n5. {{L(\"Send first 3 proposals\", \"https://www.upwork.com/nx/find-work/\")}} on Upwork. Look for:\n   - \"Writing,\" \"translation,\" \"data entry,\" or \"virtual assistant\" jobs\n   - Projects under USD 50 (easier to win first gigs)\n   - Messages starting with your name (not just \"Hi there\")\n\n**Earnings:** Upwork takes 20% commission. On a USD 20 job, you keep USD 16 (about SAR 60).\n\n**This is a MAJOR STEP.** You're now competing internationally. The work is the same, but the audience is bigger and pays better.",
        "ar": "**أنشئ ملفك الشخصي على Upwork (إنجليزي)**\nأنت مستعد للعملاء الدوليين! أنشئ ملفًا شخصيًا على {{L(\"Upwork.com\", \"https://www.upwork.com\")}}:\n\n1. **سيرة الملف الشخصي:** استخدم ChatGPT لكتابة سيرة احترافية بالإنجليزية: \"أنا عامل حر أقدم [خدماتك]. لدي [X] سنة من الخبرة أو أكملت [X] مشروع.\" <span class=\"ai-badge\">AI</span>\n\n2. **الخدمات:** قائمة 2-3 خدمات بالإنجليزية.\n\n3. **المحفظة:** أضف لقطات شاشة من العمل الذي أنجزته على Khamsat/Mustaqil.\n\n4. **التسعير:** ابدأ بـ 5-15 دولارًا أمريكيًا في الساعة (جمهور Upwork دولي).\n\n5. **أرسل أول 3 عروض** على Upwork. ابحث عن:\n   - وظائف \"الكتابة\" أو \"الترجمة\" أو \"إدخال البيانات\"\n   - مشاريع أقل من 50 دولارًا\n   - رسائل تبدأ باسمك\n\n**الأرباح:** Upwork تأخذ عمولة 20%. على وظيفة بـ 20 دولار، تحتفظ بـ 16 دولار (حوالي 60 ريال).\n\n**هذه خطوة كبيرة.** أنت الآن تتنافس دوليًا.",
        "intensity": "light"
      }
    }
  },
  {
    "week": 8,
    "title": {
      "en": "Month 2 Milestone",
      "ar": "علامة الشهر الثاني"
    },
    "milestone": {
      "en": "Complete Level 2 English, understand digital systems, reach SAR 100-500 earnings with 2+ reviews",
      "ar": "إكمال المستوى الثاني من الإنجليزية وتحقيق أرباح SAR 100-500 مع مراجعات إيجابية"
    },
    "tracks": {
      "english": {
        "en": "**ZAmericanEnglish Level 2 Complete (Lessons 23-30)**\nFinish the final lessons of Level 2. You have now completed 60 structured English lessons from a professional teacher. Your vocabulary is 800+ words. Your confidence in speaking and listening has grown significantly.\n\n**Duolingo Unit 7**\nComplete Unit 7 (final unit for your track). You should have 450+ lessons completed across 8 weeks.\n\n**Self-Recording: 2-Minute Video**\nRecord yourself on your phone:\n- Introduce yourself in English (name, background, what you're learning)\n- Talk about what you've learned in the past 2 months\n- Mention your goals for the next 2 months\n- Speak for 2 minutes total\n\nWatch the video back. How has your English improved? Can you hear confidence? Clarity? Speed?\n\n**Save this video.** You'll look back in Month 4 and be amazed at your progress.",
        "ar": "**ZAmericanEnglish المستوى الثاني مكتمل (الدروس 23-30)**\nأنهِ الدروس الأخيرة من المستوى الثاني. أكملت الآن 60 درسًا من معلم محترف. مفرداتك تزيد عن 800 كلمة.\n\n**Duolingo Unit 7**\nأكمل الوحدة 7 (الوحدة الأخيرة). يجب أن تكون قد أكملت أكثر من 450 درسًا عبر 8 أسابيع.\n\n**فيديو التسجيل الذاتي: دقيقتان**\nسجّل نفسك على هاتفك:\n- قدّم نفسك بالإنجليزية (الاسم والخلفية وما تتعلمه)\n- تحدث عن ما تعلمته في الشهرين الماضيين\n- اذكر أهدافك للشهرين القادمين\n- تحدث لمدة دقيقتين إجمالاً\n\nشاهد الفيديو. كيف تحسنت لغتك الإنجليزية؟ هل تسمع الثقة؟ الوضوح؟\n\n**احفظ هذا الفيديو.** ستعود إليه في الشهر الرابع وستندهش من تقدمك.",
        "intensity": "light"
      },
      "immersion": {
        "en": "**Month 2 English Immersion Challenge**\nSpend ONE FULL EVENING (3 hours) consuming ONLY English content. No Arabic. No translation. Choices:\n- Binge 3-4 episodes of an English-language YouTube series (vlog, educational, comedy)\n- Watch one feature-length movie (film, documentary) in English with English subtitles\n- Listen to 10+ episodes of a podcast or audio series in English\n- Mix: 1 movie (90 mins) + 2 podcast episodes (60 mins) + social media browsing in English (30 mins)\n\n**Why?** This simulates real immersion. Your brain starts switching to English-mode. You'll understand SO MUCH more than you think.\n\n**Reflection:** After the 3 hours, write 100 words in English: \"What did I watch/listen to? What did I understand? What was confusing? How did I feel?\"\n\n**Goal:** By the end of Week 8, you're no longer a complete beginner. You can understand simple conversations, YouTube videos, and podcasts.",
        "ar": "**تحدي الانغماس في اللغة الإنجليزية للشهر الثاني**\nاقضِ مساءً كاملاً (3 ساعات) تستهلك فيه محتوى إنجليزيًا فقط. لا عربية. لا ترجمة. الخيارات:\n- شاهد 3-4 حلقات من سلسلة يوتيوب بالإنجليزية (مدونة أو تعليمي أو كوميديا)\n- شاهد فيلمًا طويلاً (فيلم أو وثائقي) بالإنجليزية مع ترجمات إنجليزية\n- استمع إلى 10+ حلقات من بودكاست أو سلسلة صوتية بالإنجليزية\n- اخلط: فيلم (90 دقيقة) + 2 حلقة بودكاست (60 دقيقة) + تصفح وسائط اجتماعية بالإنجليزية\n\n**لماذا؟** هذا يحاكي الانغماس الحقيقي. يبدأ دماغك في التبديل إلى وضع اللغة الإنجليزية.\n\n**التأمل:** بعد 3 ساعات، اكتب 100 كلمة بالإنجليزية: \"ماذا شاهدت/استمعت؟ ماذا فهمت؟\"",
        "intensity": "light"
      },
      "digital": {
        "en": "**Google Digital Garage Module 6 Complete**\nFinish Module 6: \"Get Noticed with Social Media\" (45-60 minutes). Topics: Social media marketing basics, building an audience, engaging customers.\n\n**COMPREHENSIVE DIGITAL LITERACY REVIEW:**\nBy now, you've learned the CONCEPTS behind the digital world. Can you explain (without writing code):\n\n1. **What is an algorithm?** (A step-by-step solution to a problem)\n2. **What is a variable?** (A container that holds information)\n3. **What is a loop?** (An instruction that repeats)\n4. **What is an API?** (A way for two software systems to talk to each other)\n5. **What is a server?** (A computer that stores websites and serves them to users)\n6. **What is a domain?** (The address of a website, like www.example.com)\n7. **What is SEO?** (Techniques to help search engines find your website)\n8. **What is social media marketing?** (Using social platforms to reach customers)\n\n**Written Assessment:** Write 300 words explaining: \"I now understand how the digital world works. Here's what I learned: [variables], [loops], [APIs], [servers], [domains]. I can now understand tech conversations without being lost.\"\n\n**Reflection:** You are now DIGITALLY LITERATE. You're not a programmer, but you understand how the internet, websites, and digital tools work. This is powerful.",
        "ar": "**Google Digital Garage الوحدة 6 مكتملة**\nأنهِ الوحدة 6: \"انتبه لك مع وسائل التواصل الاجتماعي\" (45-60 دقيقة). الموضوعات: أساسيات تسويق وسائل التواصل الاجتماعي.\n\n**مراجعة الثقافة الرقمية الشاملة:**\nبحلول الآن، تعلمت المفاهيم وراء العالم الرقمي. هل تستطيع أن تشرح (بدون كود):\n\n1. **ما الخوارزمية؟** (حل خطوة بخطوة لمشكلة)\n2. **ما المتغير؟** (حاوية تحتفظ بالمعلومات)\n3. **ما الحلقة؟** (تعليمات تتكرر)\n4. **ما API؟** (طريقة لنظامي برمجيات للتحدث مع بعضهما البعض)\n5. **ما الخادم؟** (حاسوب يخزن المواقع)\n6. **ما النطاق؟** (عنوان الموقع)\n7. **ما SEO؟** (تقنيات لمساعدة محرك البحث على العثور على موقعك)\n8. **ما تسويق وسائل التواصل الاجتماعي؟** (استخدام المنصات للوصول إلى العملاء)\n\n**التقييم المكتوب:** اكتب 300 كلمة شارحًا: \"أفهم الآن كيف يعمل العالم الرقمي. إليك ما تعلمته: [المتغيرات], [الحلقات], [APIs], [الخوادم], [النطاقات].\"\n\n**التأمل:** أنت الآن ملم بالثقافة الرقمية. ليس لديك مهارات برمجية، لكنك تفهم كيف يعمل الإنترنت والمواقع الإلكترونية.",
        "intensity": "light"
      },
      "finance": {
        "en": "**Alfaisal Coursera Week 4 Complete (Arabic)**\nFinish the Financial Literacy course. Complete Week 4 videos and any final quizzes. Topics: Personal finance planning, budgeting for the future, wealth management basics.\n\n**Create Your 3-Month Savings Plan (Google Sheets)**\nOpen Google Sheets and create a simple spreadsheet:\n- Month 3 projected earnings: SAR ____ (estimate based on Month 2)\n- Month 4 projected earnings: SAR ____ (grow your gigs)\n- Month 5 projected earnings: SAR ____ (scale further)\n\nFor each month, break down:\n- How much will you earn?\n- How much will you save?\n- How much will you reinvest in learning (courses, tools)?\n- How much buffer for emergencies?\n\nExample:\n| Month | Earnings | Save | Reinvest | Buffer |\n|-------|----------|------|----------|--------|\n| 3     | 300      | 150  | 100      | 50     |\n| 4     | 500      | 250  | 150      | 100    |\n| 5     | 800      | 400  | 200      | 200    |\n\n**Discussion:** What is your financial goal for Month 6? (You should be aiming for SAR 1000+ monthly by end of Month 3.)",
        "ar": "**Alfaisal Coursera الأسبوع الرابع مكتمل (عربي)**\nأنهِ دورة الثقافة المالية. أكمل مقاطع الفيديو بالأسبوع الرابع وأي اختبارات نهائية.\n\n**أنشئ خطة ادخارك لمدة 3 أشهر (Google Sheets)**\nافتح Google Sheets وأنشئ جدول بيانات بسيطًا:\n- أرباح الشهر الثالث المتوقعة: ريال سعودي ____\n- أرباح الشهر الرابع المتوقعة: ريال سعودي ____\n- أرباح الشهر الخامس المتوقعة: ريال سعودي ____\n\nلكل شهر، قسّم:\n- كم ستكسب؟\n- كم ستدخّر؟\n- كم ستعيد الاستثمار في التعلم؟\n- كم الاحتياطي للطوارئ؟\n\n**النقاش:** ما هدفك المالي للشهر السادس؟",
        "intensity": "light"
      },
      "thinking": {
        "en": "**Coursera Logic &amp; Critical Thinking (Duke) Week 4 Complete**\nFinish Week 4 and any final assessments. You've now learned foundational critical thinking from two universities (Duke and Queensland).\n\n**Capstone Reflection Essay: 300 Words**\nWrite an essay on this prompt:\n\n\"One thing I believed before this program that I now question:\n\n[Describe a belief you had 8 weeks ago]\n\nWhy I believed it:\n[What evidence or assumptions led you to this belief?]\n\nWhat changed:\n[What did you learn in this program that made you question it?]\n\nWhat I believe now:\n[What's your new understanding?]\n\nHow this affects my freelancing:\n[How does critical thinking help you as a freelancer?]\"\n\nExample: \"I used to think that everyone who earns a lot of money must be smarter than me. But I learned that success comes from effort, learning, and making smart decisions — not just intelligence. As a freelancer, this means I can succeed too if I work hard, learn new skills, and make good choices about which gigs to take.\"\n\n**This is profound.** Critical thinking is a superpower. It makes you a better learner, decision-maker, and person.",
        "ar": "**Coursera المنطق والتفكير النقدي الأسبوع الرابع مكتمل**\nأنهِ الأسبوع الرابع وأي تقييمات نهائية. تعلمت الآن التفكير النقدي الأساسي من جامعتين.\n\n**مقالة التأمل النهائية: 300 كلمة**\nاكتب مقالة حول هذا الموضوع:\n\n\"شيء واحد اعتقدت به قبل هذا البرنامج والآن أشكك فيه:\n\n[صف معتقد كان لديك قبل 8 أسابيع]\n\nلماذا اعتقدت بهذا:\n[ما الدليل أو الافتراضات التي قادتك إلى هذا المعتقد؟]\n\nما الذي تغيّر:\n[ماذا تعلمت في هذا البرنامج جعلك تشكك فيه؟]\n\nما الذي أعتقده الآن:\n[ما فهمك الجديد؟]\n\nكيف يؤثر هذا على عملي الحر:\n[كيف يساعدك التفكير النقدي كعامل حر؟]\"\n\n**هذا عميق.** التفكير النقدي قوة خارقة.",
        "intensity": "light"
      },
      "freelance": {
        "en": "**MONTH 2 FINAL FREELANCE REVIEW**\n\n**Where You Stand:**\nBy the end of Week 8, you should have:\n- ✓ 3-5 gigs completed (across Khamsat/Mustaqil)\n- ✓ 2+ positive client reviews\n- ✓ Upwork profile created and 3+ proposals sent\n- ✓ Total earnings: SAR 100-500 (realistic range)\n\n**Income Breakdown (Example):**\n- Khamsat: 3 gigs × SAR 25 = SAR 75\n- Mustaqil: 2 gigs × SAR 50-75 = SAR 125\n- Upwork: 1-2 gigs starting = SAR 50-100\n- **Total Month 2: SAR 250-400**\n\n**Quality Assessment:**\n- Can you deliver clean, professional work?\n- Do clients respond positively to your communication?\n- Do you deliver on time?\n- Are you getting repeat inquiries or referrals?\n\n**If you earned LESS than expected:**\n- Don't panic. This is normal. Most freelancers take 2-3 months to build momentum.\n- Focus on: Getting more reviews, improving your profiles, applying to more gigs.\n- Quality over quantity: 1 excellent gig beats 5 mediocre ones.\n\n**If you earned MORE than expected:**\n- Congratulations! You're ahead of schedule.\n- Consider: Can you scale? Add more services? Move to Upwork full-time?\n\n**MONTH 3 GOALS (Preview):**\n- Target: SAR 500-1000 monthly earnings\n- Strategy: Add 1-2 new services, focus on Upwork, ask for testimonials\n- Learning: Consider a new skill course (Canva design, copywriting, etc.)\n- Income diversification: Multiple income streams (Khamsat + Mustaqil + Upwork)\n\n**Final Reflection:**\nSit with yourself for 10 minutes. How do you FEEL about your progress? Proud? Nervous? Excited? Write it down. You've accomplished a LOT in 8 weeks: learned English, understood digital systems, started freelancing. That's REAL progress.\n\n**What's next?** Weeks 9-16 will push deeper: advanced skills, higher-paying gigs, financial stability. But you've proven you can do this.\n\n✅ **WEEKS 1-8 COMPLETE. YOU'RE OFFICIALLY A FREELANCER.**",
        "ar": "**المراجعة النهائية للعمل الحر للشهر الثاني**\n\n**وضعك الحالي:**\nبنهاية الأسبوع 8، يجب أن يكون لديك:\n- ✓ 3-5 خدمات مكتملة\n- ✓ مراجعتان إيجابيتان على الأقل\n- ✓ ملف Upwork منشأ و3+ عروض مرسلة\n- ✓ إجمالي الأرباح: 100-500 ريال سعودي\n\n**توزيع الدخل (مثال):**\n- Khamsat: 3 خدمات × 25 ريال = 75 ريال\n- Mustaqil: خدمتان × 50-75 ريال = 125 ريال\n- Upwork: خدمة أو اثنتان = 50-100 ريال\n- **إجمالي الشهر الثاني: 250-400 ريال**\n\n**تقييم الجودة:**\n- هل تستطيع تسليم عمل احترافي نظيف؟\n- هل يرد العملاء إيجابًا على تواصلك؟\n- هل تسلم في الوقت المحدد؟\n- هل تحصل على استفسارات متكررة أو إحالات؟\n\n**إذا كسبت أقل من المتوقع:**\n- لا تقلق. هذا طبيعي. معظم العاملين بالعمل الحر يستغرقون 2-3 أشهر لبناء الزخم.\n- ركّز على: الحصول على مزيد من المراجعات وتحسين ملفاتك.\n\n**إذا كسبت أكثر من المتوقع:**\n- تهانينا! أنت متقدم على الجدول الزمني.\n- فكّر: هل تستطيع التوسع؟ إضافة خدمات جديدة؟\n\n**أهداف الشهر الثالث (معاينة):**\n- الهدف: 500-1000 ريال من الأرباح الشهرية\n- الاستراتيجية: أضف خدمة أو اثنتين جديدتين، ركّز على Upwork\n- التعلم: فكّر في دورة مهارة جديدة\n- تنويع الدخل: تدفقات دخل متعددة\n\n**التأمل النهائي:**\nاجلس مع نفسك لمدة 10 دقائق. كيف تشعر تجاه تقدمك؟ فخور؟ متوتر؟ متحمس؟ اكتبها. لقد حققت الكثير في 8 أسابيع: تعلمت الإنجليزية وفهمت الأنظمة الرقمية وبدأت العمل الحر.\n\n**ما التالي؟** ستدفع الأسابيع 9-16 أعمق: مهارات متقدمة وخدمات برواتب أعلى والاستقرار المالي. لكنك أثبت أنك تستطيع فعل ذلك.\n\n✅ **الأسابيع 1-8 مكتملة. أنت الآن عامل حر رسمي.**",
        "intensity": "light"
      }
    }
  },
  {
    "week": 9,
    "title": {
      "en": "Intermediate English & Service Refinement",
      "ar": "الإنجليزية المتقدمة وتحسين الخدمات"
    },
    "milestone": {
      "en": "Complete ZAmericanEnglish Level 3 basics. Improve Khamsat service descriptions.",
      "ar": "إكمال أساسيات المستوى الثالث من ZAmericanEnglish وتحسين وصف خدماتك على خمسات"
    },
    "tracks": {
      "english": {
        "en": "Study <a href=\"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\" target=\"_blank\">ZAmericanEnglish Level 3</a> Lessons 1-7. Complete <a href=\"https://www.duolingo.com/\" target=\"_blank\">Duolingo Unit 8</a>. Write a formal email in English requesting information about a freelance opportunity, then use <span class=\"ai-badge\">AI</span> ChatGPT to review grammar and tone.",
        "ar": "ادرس <a href=\"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\" target=\"_blank\">المستوى الثالث من ZAmericanEnglish</a> الدروس 1-7. أكمل <a href=\"https://www.duolingo.com/\" target=\"_blank\">وحدة Duolingo 8</a>. اكتب رسالة بريد إلكتروني رسمية بالإنجليزية تطلب المعلومات عن فرصة عمل حر، ثم استخدم <span class=\"ai-badge\">AI</span> ChatGPT للتحقق من النحو والأسلوب.",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Watch <a href=\"https://www.ted.com/talks/amy_cuddy_your_body_language_may_shape_who_you_are\" target=\"_blank\">TED Talk: 'Your Body Language May Shape Who You Are' by Amy Cuddy</a> without subtitles first, then with English subtitles. Identify and write down 15 new vocabulary words from the talk.",
        "ar": "شاهد <a href=\"https://www.ted.com/talks/amy_cuddy_your_body_language_may_shape_who_you_are\" target=\"_blank\">محاضرة TED: تأثير لغة جسدك على شخصيتك للمتحدثة إيمي كودي</a> بدون ترجمات أولاً، ثم بترجمات إنجليزية. حدد واكتب 15 كلمة جديدة من المحاضرة.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Complete <a href=\"https://learndigital.withgoogle.com/digitalgarage/course/search-engine-marketing\" target=\"_blank\">Google Digital Garage Module 7: 'Make Search Work for You'</a> and <a href=\"https://learndigital.withgoogle.com/digitalgarage/course/search-engine-marketing\" target=\"_blank\">Module 8: 'Be Noticed with Search Ads'</a>. Understand what paid search advertising is and how it works conceptually (don't set up ads yourself).",
        "ar": "أكمل <a href=\"https://learndigital.withgoogle.com/digitalgarage/course/search-engine-marketing\" target=\"_blank\">وحدة Google Digital Garage 7: 'اجعل البحث يعمل لصالحك'</a> و<a href=\"https://learndigital.withgoogle.com/digitalgarage/course/search-engine-marketing\" target=\"_blank\">الوحدة 8: 'لفت الانتباه بإعلانات البحث'</a>. افهم كيف تعمل إعلانات البحث المدفوعة بشكل مفاهيمي.",
        "intensity": "standard"
      },
      "finance": {
        "en": "Study <a href=\"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-intro-finance/fi-goals/v/financial-goals-and-planning\" target=\"_blank\">Khan Academy Financial Literacy Unit 6: 'Financial Goals and Planning'</a>. Create a written 6-month financial goal document: income target, expense categories, and savings goal in SAR.",
        "ar": "ادرس <a href=\"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-intro-finance/fi-goals/v/financial-goals-and-planning\" target=\"_blank\">Khan Academy وحدة التمويل الشخصي 6: 'الأهداف المالية والتخطيط'</a>. أنشئ وثيقة أهداف مالية لمدة 6 أشهر: هدف الدخل وفئات النفقات والهدف الادخاري بالريال السعودي.",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Complete <a href=\"https://www.coursera.org/specializations/logic-critical-thinking-duke\" target=\"_blank\">Coursera 'Introduction to Logic &amp; Critical Thinking' (Duke) Week 5</a>. Analyze a Saudi advertisement (TV, social media, or print). Identify persuasion techniques used: emotional appeals, social proof, authority, urgency. Write 250 words.",
        "ar": "أكمل <a href=\"https://www.coursera.org/specializations/logic-critical-thinking-duke\" target=\"_blank\">Coursera 'مقدمة في المنطق والتفكير النقدي' (Duke) الأسبوع 5</a>. حلل إعلاناً سعودياً (تلفزيون أو وسائط اجتماعية). حدد تقنيات الإقناع المستخدمة: التأثيرات العاطفية والإثبات الاجتماعي والسلطة والاستعجالية. اكتب 250 كلمة.",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Review your Khamsat service listings. Improve descriptions to highlight benefits, not just features. Add 1 new service based on your skills. Goal: earn SAR 200-500 by end of week. Post 5 new proposals.",
        "ar": "استعرض قوائم خدماتك على خمسات. حسّن الأوصاف لتركيز على الفوائد وليس فقط المميزات. أضف خدمة جديدة واحدة بناءً على مهاراتك. الهدف: كسب 200-500 ريال سعودي بنهاية الأسبوع.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 10,
    "title": {
      "en": "Professional Communication & Targeting",
      "ar": "التواصل الاحترافي والاستهداف"
    },
    "milestone": {
      "en": "Write English client proposals. Understand digital marketing targeting.",
      "ar": "كتابة عروض عملاء بالإنجليزية وفهم استهداف التسويق الرقمي"
    },
    "tracks": {
      "english": {
        "en": "Study <a href=\"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\" target=\"_blank\">ZAmericanEnglish Level 3</a> Lessons 8-15. Write a client proposal in English using <a href=\"https://www.upwork.com/resources\" target=\"_blank\">Upwork's proposal template guide</a>. Include: introduction, services, timeline, and rate. Polish with <span class=\"ai-badge\">AI</span> ChatGPT.",
        "ar": "ادرس <a href=\"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\" target=\"_blank\">المستوى الثالث من ZAmericanEnglish</a> الدروس 8-15. اكتب عرض عميل بالإنجليزية باستخدام <a href=\"https://www.upwork.com/resources\" target=\"_blank\">دليل قالب العروض من Upwork</a>. تضمين: المقدمة والخدمات والجدول الزمني والسعر.",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Listen to 3 episodes of <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\" target=\"_blank\">BBC 6 Minute English on business topics</a>. Find episodes: \"Leadership,\" \"Remote Work,\" or \"Starting a Business.\" Watch 1 <a href=\"https://www.youtube.com/watch?v=WwHeSa0xv4E\" target=\"_blank\">English YouTube video on freelancing tips</a> (choose 10-15 min video).",
        "ar": "استمع إلى 3 حلقات من {{L(\"BBC 6 Minute English عن مواضيع الأعمال\", \"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english\")}}. شاهد {{L(\"فيديو يوتيوب بالإنجليزية عن نصائح العمل الحر\", \"https://www.youtube.com/watch?v=WwHeSa0xv4E\")}}.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Complete <a href=\"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\" target=\"_blank\">Google Digital Garage Module 9: 'Reach More People Locally, on Social Media, and on Mobile'</a>. Learn what \"targeting\" means: showing your content to the right audience. Create a professional social media template in <a href=\"https://www.canva.com/\" target=\"_blank\">Canva</a> for your services (Instagram post or Facebook banner size).",
        "ar": "أكمل {{L(\"Google Digital Garage الوحدة 9: الوصول إلى المزيد من الأشخاص محلياً وعلى وسائل التواصل\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. افهم معنى \"الاستهداف\": إظهار محتواك للجمهور الصحيح. أنشئ قالب وسائط اجتماعية احترافي في {{L(\"Canva\", \"https://www.canva.com/\")}} لخدماتك.",
        "intensity": "standard"
      },
      "finance": {
        "en": "Study <a href=\"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-insurance\" target=\"_blank\">Khan Academy Financial Literacy Unit 7: 'Insurance'</a>. Understand basic insurance concepts. Research <a href=\"https://www.gosi.gov.sa/\" target=\"_blank\">GOSI (Saudi Social Insurance) for freelancers</a> — what does it cover?",
        "ar": "ادرس {{L(\"Khan Academy وحدة التمويل الشخصي 7: 'التأمين'\", \"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-insurance\")}}. ابحث عن {{L(\"GOSI (التأمينات الاجتماعية السعودية) للعاملين بالعمل الحر\", \"https://www.gosi.gov.sa/\")}} — ماذا يغطي؟",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Complete <a href=\"https://www.coursera.org/specializations/logic-critical-thinking-duke\" target=\"_blank\">Coursera 'Introduction to Logic &amp; Critical Thinking' (Duke) Week 6</a>. Evaluate 2 product reviews online (Jarir, Amazon, or Noon). Ask: Which reviews seem trustworthy? Why? What biases might affect the reviewer? Write 200 words.",
        "ar": "أكمل {{L(\"Coursera 'مقدمة في المنطق والتفكير النقدي' (Duke) الأسبوع 6\", \"https://www.coursera.org/specializations/logic-critical-thinking-duke\")}}. قيّم تقييمين لمنتجات على الإنترنت. حدد: أي التقييمات تبدو موثوقة؟ لماذا؟ ما التحيزات المحتملة؟ اكتب 200 كلمة.",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Send 10 proposals on Mustaqil this week. Track: which proposals get responses? What's your response rate? Refine your approach based on what works. Goal: land 2-3 projects. Minimum earn: SAR 300.",
        "ar": "أرسل 10 عروض على مستقل هذا الأسبوع. تتبع: أي العروض تحصل على ردود؟ ما معدل الاستجابة؟ حسّن نهجك بناءً على ما ينجح. الهدف: الحصول على 2-3 مشاريع.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 11,
    "title": {
      "en": "Specialization Discovery",
      "ar": "اكتشاف التخصص"
    },
    "milestone": {
      "en": "Choose your freelance specialization. Understand APIs and automation basics.",
      "ar": "اختر تخصصك في العمل الحر وافهم أساسيات الـ API والأتمتة"
    },
    "tracks": {
      "english": {
        "en": "Study <a href=\"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\" target=\"_blank\">ZAmericanEnglish Level 3</a> Lessons 16-22. Start reading articles daily on <a href=\"https://www.newsinlevels.com/\" target=\"_blank\">News in Levels</a> (choose Level 1 or 2). Read 1 article every day this week.",
        "ar": "ادرس {{L(\"المستوى الثالث من ZAmericanEnglish\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\")} الدروس 16-22. ابدأ بقراءة المقالات يومياً على {{L(\"News in Levels\", \"https://www.newsinlevels.com/\")}} (اختر المستوى 1 أو 2).",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Watch 1 full English YouTube tutorial (20-30 minutes) on a topic interesting to you: productivity, freelancing, design, or technology. Take notes in English: title, 10 key points, and 5 new vocabulary words.",
        "ar": "شاهد درساً واحداً كاملاً على يوتيوب بالإنجليزية (20-30 دقيقة) عن موضوع يهمك. اكتب ملاحظات بالإنجليزية: العنوان و10 نقاط رئيسية و5 كلمات جديدة.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Complete <a href=\"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\" target=\"_blank\">Google Digital Garage Module 10: 'Get Noticed with Social Media'</a> and {{L(\"Module 11: 'Deep Dive into Social Media'\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. Explore {{L(\"Zapier\", \"https://zapier.com/\")}} — create a free account. Watch their {{L(\"Getting Started video\", \"https://zapier.com/how-it-works\")}}. Understand what automation means in business.",
        "ar": "أكمل {{L(\"Google Digital Garage الوحدة 10 و11 عن وسائل التواصل الاجتماعي\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. استكشف {{L(\"Zapier\", \"https://zapier.com/\")}}. افهم معنى الأتمتة في العمل.",
        "intensity": "standard"
      },
      "finance": {
        "en": "Study <a href=\"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-taxes\" target=\"_blank\">Khan Academy Financial Literacy Unit 8: 'Taxes'</a>. Learn: what is VAT (5% in Saudi Arabia)? Why does Saudi Arabia have no personal income tax? How does this affect freelancers?",
        "ar": "ادرس {{L(\"Khan Academy وحدة التمويل الشخصي 8: 'الضرائب'\", \"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-taxes\")}}. تعلم: ما هي ضريبة القيمة المضافة (5% في السعودية)؟ لماذا لا توجد ضريبة دخل شخصية في السعودية؟",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Analyze a Saudi startup success story: <a href=\"https://jahez.net/\" target=\"_blank\">Jahez</a>, {{L(\"Foodics\", \"https://www.foodics.com/\")}}, or {{L(\"Tamara\", \"https://www.tamara.co/\")}}. Research online. Write 200-250 words: What made them successful? What problems did they solve? What can you learn from their journey?",
        "ar": "حلل قصة نجاح سعودية: {{L(\"جاهز\", \"https://jahez.net/\")}}, {{L(\"فوديكس\", \"https://www.foodics.com/\")}}, أو {{L(\"تمارة\", \"https://www.tamara.co/\")}}. اكتب 200-250 كلمة عن أسباب نجاحهم.",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Choose your specialization: content writing, social media management, data entry, translation, or graphic design. Audit your Khamsat/Mustaqil profiles — focus on ONE specialization only. Raise rates by 20%.\n\n**Expand to Jobbers:** Create a profile on <a href=\"https://www.jobbers.io\" target=\"_blank\">Jobbers.io</a> — a zero-commission Arabic freelancing platform (unlike Khamsat/Mostaql which take 10-20%). This means more of your earnings stay with you. List the same services.\n\nGoal: SAR 400-600 this week across all platforms.",
        "ar": "اختر تخصصك: كتابة المحتوى أو إدارة وسائل التواصل أو إدخال البيانات أو الترجمة أو التصميم الجرافيكي. ركز على تخصص واحد فقط. رفع الأسعار بنسبة 20٪.\n\n**توسع إلى Jobbers:** أنشئ ملفًا شخصيًا على <a href=\"https://www.jobbers.io\" target=\"_blank\">Jobbers.io</a> — منصة عمل حر عربية بدون عمولات (على عكس خمسات ومستقل التي تأخذ 10-20%). هذا يعني أن المزيد من أرباحك تبقى معك.\n\nالهدف: 400-600 ريال سعودي هذا الأسبوع عبر جميع المنصات.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 12,
    "title": {
      "en": "Month 3 Revenue Goal Achievement",
      "ar": "تحقيق هدف الإيرادات في الشهر الثالث"
    },
    "milestone": {
      "en": "Earn SAR 500-1,500. Complete ZAmericanEnglish Level 3. Post on LinkedIn.",
      "ar": "كسب 500-1500 ريال سعودي وإكمال المستوى الثالث ونشر على LinkedIn"
    },
    "tracks": {
      "english": {
        "en": "Complete <a href=\"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\" target=\"_blank\">ZAmericanEnglish Level 3</a>. Finish {{L(\"Duolingo Unit 9\", \"https://www.duolingo.com/\")}}. Write a 150-word LinkedIn post in English about your learning journey: What have you learned in 3 months? What surprised you? Use <span class=\"ai-badge\">AI</span> ChatGPT to refine it. Post it.",
        "ar": "أكمل {{L(\"ZAmericanEnglish المستوى الثالث\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf\")}}. اكتب منشور LinkedIn بـ 150 كلمة عن رحلة تعلمك. استخدم {{AI}} ChatGPT لتحسينه ثم انشره.",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Study an intermediate grammar lesson from {{L(\"BBC Learning English\", \"https://www.bbc.co.uk/learningenglish/english/\")}} (search \"intermediate grammar\"). Watch 2 TED Talks on topics relevant to your specialization: if social media manager, find talks on communication; if content writer, find talks on storytelling, etc.",
        "ar": "ادرس درس نحو متقدم من {{L(\"BBC Learning English\", \"https://www.bbc.co.uk/learningenglish/english/\")}}. شاهد 2 محاضرة TED متعلقة بتخصصك.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Complete {{L(\"Google Digital Garage Module 12: 'Content Marketing'\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. Understand: what is content marketing and how do freelancers use it? Create 2 social media posts promoting your services using {{L(\"Canva\", \"https://www.canva.com/\")}} (Instagram carousel, or Twitter thread design).",
        "ar": "أكمل {{L(\"Google Digital Garage الوحدة 12: 'تسويق المحتوى'\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. ابتكر 2 منشور وسائط اجتماعية لخدماتك في {{L(\"Canva\", \"https://www.canva.com/\")}}",
        "intensity": "standard"
      },
      "finance": {
        "en": "Track all income and expenses for Month 3 in a {{L(\"Google Sheet\", \"https://sheets.google.com/\")}}. Categories: gigs completed, amount earned per gig, business expenses, personal expenses. Calculate: total income, total expenses, profit. Compare to Month 1 and Month 2.",
        "ar": "تتبع جميع الدخل والنفقات للشهر الثالث في {{L(\"جوجل شيت\", \"https://sheets.google.com/\")}}. احسب: إجمالي الدخل والنفقات والأرباح.",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Write 300 words: \"What I Would Do Differently if I Restarted Month 1.\" Reflect on: What mistakes did you make? What worked well? How did your thinking change? What were your biases? Be honest and specific.",
        "ar": "اكتب 300 كلمة بعنوان: \"ما الذي كان سأفعله بشكل مختلف لو أعدت بدء الشهر الأول\". فكر بصراحة وتفاصيل.",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Month 3 Goal: Earn SAR 500-1,500 total. Status: Must have 5+ completed gigs with positive reviews. Ask 2 satisfied clients for referrals or testimonials. Increase activity on Khamsat/Mustaqil: send 8-10 proposals.",
        "ar": "هدف الشهر الثالث: كسب 500-1500 ريال سعودي. يجب أن تكون لديك 5 مشاريع مكتملة بتقييمات إيجابية. اطلب من عميلين راضيين إحالات أو شهادات.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 13,
    "title": {
      "en": "Building Your Brand Online",
      "ar": "بناء علامتك التجارية على الإنترنت"
    },
    "milestone": {
      "en": "Create online portfolio. Learn about APIs. Start Saudi stock market basics.",
      "ar": "إنشاء محفظة عمل إلكترونية وفهم الـ API وأساسيات سوق الأسهم السعودي"
    },
    "tracks": {
      "english": {
        "en": "Start {{L(\"ZAmericanEnglish Level 4\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}} Lessons 1-7. Complete {{L(\"Duolingo Unit 10\", \"https://www.duolingo.com/\")}}. Record a 3-minute video explaining your freelance service in English: what you do, who you help, why you're good at it. Use phone camera or {{L(\"OBS (free recording software)\", \"https://obsproject.com/\")}}.",
        "ar": "ابدأ {{L(\"ZAmericanEnglish المستوى الرابع\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}} الدروس 1-7. سجل فيديو 3 دقائق بالإنجليزية تشرح خدمتك: ما تفعله ومن تساعد ولماذا أنت جيد في ذلك.",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Listen to 1 full podcast episode (30-45 minutes) in English. Recommended: {{L(\"'How I Built This' by NPR\", \"https://www.npr.org/podcasts/510313/how-i-built-this\")}} — choose an episode about a company you know. Write: episode title, main guest, company founded, and 5 key lessons learned.",
        "ar": "استمع إلى حلقة بودكاست واحدة كاملة بالإنجليزية (30-45 دقيقة). اختر حلقة من {{L(\"How I Built This من NPR\", \"https://www.npr.org/podcasts/510313/how-i-built-this\")}}. اكتب: اسم الحلقة والضيف الرئيسي والشركة و5 دروس رئيسية.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Complete {{L(\"Google Digital Garage Module 13: 'Advertise on Other Websites'\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}} and {{L(\"Module 14: 'Going Global'\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. Understand how businesses reach international audiences. Learn what an API is by watching {{L(\"'What is an API?' by MuleSoft (5 min video)\", \"https://www.youtube.com/watch?v=s7wmiS2mSXY\")}}.",
        "ar": "أكمل {{L(\"Google Digital Garage الوحدات 13-14\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. تعلم ما هو الـ API بمشاهدة {{L(\"فيديو MuleSoft\", \"https://www.youtube.com/watch?v=s7wmiS2mSXY\")}}.",
        "intensity": "standard"
      },
      "finance": {
        "en": "Start learning Saudi stock market basics. Watch {{L(\"Arabic YouTube: 'ما هو سوق الأسهم' (What is Stock Market)\", \"https://web.derayah.com/en/the-beginners-guide-to-investing-in-the-saudi-stock-market/\")}} (search for simplified explanation). Research {{L(\"Tadawul official website\", \"https://www.tadawul.com.sa/\")}} — what companies can you invest in? Don't invest yet. Just understand.",
        "ar": "ابدأ تعلم أساسيات سوق الأسهم السعودي. شاهد {{L(\"فيديو يوتيوب: 'ما هو سوق الأسهم'\", \"https://web.derayah.com/en/the-beginners-guide-to-investing-in-the-saudi-stock-market/\")}}. ابحث عن {{L(\"موقع تداول الرسمي\", \"https://www.tadawul.com.sa/\")}} - لا تستثمر الآن، فقط افهم.",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Complete {{L(\"Coursera 'Introduction to Logic &amp; Critical Thinking' (Duke) Week 7\", \"https://www.coursera.org/specializations/logic-critical-thinking-duke\")}}. Practice critical evaluation: read 3 articles about the same topic (e.g., artificial intelligence, freelancing, or social media). Compare: how do they present information differently? Which is most trustworthy? Write 300 words.",
        "ar": "أكمل {{L(\"Coursera المنطق والتفكير النقدي الأسبوع 7\", \"https://www.coursera.org/specializations/logic-critical-thinking-duke\")}}. اقرأ 3 مقالات عن نفس الموضوع. قارن: كيف تقدم كل منها المعلومات بشكل مختلف؟ أيهما أكثر موثوقية؟ اكتب 300 كلمة.",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Build your online portfolio. Use {{L(\"Carrd.co (free)\", \"https://carrd.co/\")}} to create a one-page portfolio site. Include: your name, your specialization, 3 best completed projects (with images/links), testimonial from a client, and contact info. Share your portfolio link on LinkedIn and WhatsApp.",
        "ar": "بناء محفظة عملك عبر الإنترنت. استخدم {{L(\"Carrd.co (مجاني)\", \"https://carrd.co/\")}} لإنشاء موقع بصفحة واحدة. ضمّن: اسمك وتخصصك و3 أفضل مشاريع و شهادة عميل ومعلومات الاتصال. شارك الرابط على LinkedIn.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 14,
    "title": {
      "en": "Client Relationships & Automation",
      "ar": "علاقات العملاء والأتمتة"
    },
    "milestone": {
      "en": "Master client communication. Complete Google Digital Garage. Learn Make.com.",
      "ar": "إتقان التواصل مع العملاء وإكمال Google Digital Garage وتعلم Make.com"
    },
    "tracks": {
      "english": {
        "en": "Study {{L(\"ZAmericanEnglish Level 4\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}} Lessons 8-15. Write 3 different client emails: (1) Introduction to a new client, (2) Follow-up on a proposal, (3) Thank-you after project completion. Use <span class=\"ai-badge\">AI</span> ChatGPT to check grammar and professionalism on all 3.",
        "ar": "ادرس {{L(\"ZAmericanEnglish المستوى الرابع\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}} الدروس 8-15. اكتب 3 رسائل بريد إلكتروني مختلفة للعملاء. استخدم {{AI}} ChatGPT للتحقق من النحو واحترافية جميع الرسائل الثلاث.",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Watch 1 English movie or series (with English subtitles). Choose something with clear dialogue: a documentary, TED-Ed video, or drama series (episode). Take notes: title, 20 new expressions or vocabulary words with context.",
        "ar": "شاهد فيلماً أو مسلسلاً بالإنجليزية (مع ترجمات إنجليزية). اختر شيئاً بحوار واضح. اكتب ملاحظات: العنوان و20 تعبير أو كلمة جديدة مع السياق.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Complete all {{L(\"Google Digital Garage modules (through Module 14)\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. Review: can you explain these concepts? Website, SEO, SEM, social media marketing, content marketing, mobile optimization, email marketing, analytics. Create a summary document with 1-2 sentence explanations of each concept. Explore {{L(\"Make.com (formerly Integromat)\", \"https://make.com/\")}} — create a free account and watch their {{L(\"Getting Started tutorial\", \"https://www.make.com/en/help/tutorials\")}}.",
        "ar": "أكمل {{L(\"جميع وحدات Google Digital Garage\", \"https://learndigital.withgoogle.com/digitalgarage/course/digital-marketing\")}}. استكشف {{L(\"Make.com\", \"https://make.com/\")}} وشاهد درسهم {{L(\"Getting Started\", \"https://www.make.com/en/help/tutorials\")}}",
        "intensity": "standard"
      },
      "finance": {
        "en": "Revisit {{L(\"Coursera Alfaisal 'Financial Literacy'\", \"https://www.coursera.org/learn/alfaisal-financial-literacy\")}} modules if needed. Start thinking about opening a savings account with {{L(\"Al Rajhi Bank\", \"https://www.alrajhibank.com.sa/\")}} or another Saudi bank. Compare: which bank offers best savings rate for freelancers?",
        "ar": "استعد لفتح حساب ادخار مع {{L(\"بنك الراجحي\", \"https://www.alrajhibank.com.sa/\")}} أو بنك سعودي آخر. قارن: أي بنك يقدم أفضل معدل ادخار للعاملين بالعمل الحر؟",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Complete {{L(\"Coursera 'Introduction to Logic &amp; Critical Thinking' (Duke) Week 8 (final week)\", \"https://www.coursera.org/specializations/logic-critical-thinking-duke\")}}. Write a 400-word final reflection: How has your thinking changed over 8 weeks? What biases have you noticed in yourself? How do you evaluate information differently now?",
        "ar": "أكمل {{L(\"Coursera المنطق والتفكير النقدي الأسبوع 8 (الأسبوع الأخير)\", \"https://www.coursera.org/specializations/logic-critical-thinking-duke\")}}. اكتب 400 كلمة: كيف تغير تفكيرك؟ ما التحيزات التي لاحظتها في نفسك؟",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Focus on repeat clients and relationship building. Contact all previous clients and offer a 10-15% discount on their next project. Goal: land 1-2 repeat clients this week. Start testing services on {{L(\"Haraj\", \"https://www.haraj.com.sa/\")}} (local Saudi classifieds) for services that work locally (translation, content, design).",
        "ar": "ركز على العملاء المتكررين وبناء العلاقات. اتصل بجميع العملاء السابقين وقدم خصماً. الهدف: الحصول على 1-2 عملاء متكررين. ابدأ بعرض خدماتك على {{L(\"موقع حراج\", \"https://www.haraj.com.sa/\")}} للعملاء المحليين السعوديين.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 15,
    "title": {
      "en": "Scaling Up & Professional Growth",
      "ar": "التوسع والنمو المهني"
    },
    "milestone": {
      "en": "Increase rates by 25%. Earn SAR 400-700. Build Canva portfolio.",
      "ar": "زيادة الأسعار بنسبة 25٪ وكسب 400-700 ريال سعودي وبناء محفظة Canva"
    },
    "tracks": {
      "english": {
        "en": "Study {{L(\"ZAmericanEnglish Level 4\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}} Lessons 16-22. Start reading longer articles on {{L(\"Medium\", \"https://medium.com/\")}}: search \"freelancing tips\" or topics in your niche (e.g., \"content marketing,\" \"graphic design trends\"). Read 3-4 articles this week.",
        "ar": "ادرس {{L(\"ZAmericanEnglish المستوى الرابع\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}} الدروس 16-22. ابدأ بقراءة مقالات أطول على {{L(\"Medium\", \"https://medium.com/\")}}: ابحث عن نصائح العمل الحر أو مواضيع في مجالك.",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Join an English-speaking Discord server or WhatsApp group related to your field (freelancing, design, writing, etc.). Participate in at least 3 conversations in English this week. Introduce yourself, ask questions, share experiences.",
        "ar": "انضم إلى خادم Discord أو مجموعة WhatsApp باللغة الإنجليزية متعلقة بمجال عملك. شارك في 3 محادثات على الأقل بالإنجليزية هذا الأسبوع.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Deep dive into {{L(\"Canva Pro features\", \"https://www.canva.com/pro/\")}} (free 30-day trial). Create professional deliverables: 5-10 social media templates (Instagram posts, Stories, Reels), 3 simple presentations, 2 infographics on your niche topics. These become part of your portfolio AND your service offerings (you can sell templates).",
        "ar": "استكشف {{L(\"Canva Pro\", \"https://www.canva.com/pro/\")}} (تجربة 30 يوم مجانية). أنشئ: 5-10 قوالب وسائط اجتماعية و3 عروض تقديمية و2 رسوميات معلومات. هذه تصبح جزءاً من محفظتك وعروضك.",
        "intensity": "standard"
      },
      "finance": {
        "en": "Study {{L(\"Khan Academy Financial Literacy Unit 10: 'Financial Decisions'\", \"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-financial-decisions\")}. Create a decision framework: when to invest time in learning vs. when to focus on earning? Calculate your hourly rate in SAR based on Month 3 income.",
        "ar": "ادرس {{L(\"Khan Academy وحدة التمويل الشخصي 10: 'القرارات المالية'\", \"https://www.khanacademy.org/college-careers-more/financial-literacy/fi-financial-decisions\")}}. احسب معدل أجرتك بالساعة بالريال السعودي.",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Case study research: Pick a global company (Netflix, Uber, or Careem) that faced a major business problem. Research how they solved it. Write 300 words: What was the problem? What data did they use? What decision did they make? Why did it work? What would you have done?",
        "ar": "اختر شركة عالمية (Netflix أو Uber أو Careem) واجهت مشكلة عمل كبيرة. ابحث عن حلهم. اكتب 300 كلمة عن المشكلة والحل والقرار والبيانات المستخدمة.",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Raise your rates by another 25% across all services. You now have reviews, a portfolio, and a track record. Justify the increase in your service descriptions. Goal: earn SAR 400-700 this week. Apply to 5 projects on Mustaqil that match your specialization and new rate.",
        "ar": "رفع الأسعار بنسبة 25٪ أخرى. لديك الآن تقييمات ومحفظة وسجل حافل. الهدف: كسب 400-700 ريال سعودي هذا الأسبوع. تقدم لـ 5 مشاريع على مستقل تطابق تخصصك.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 16,
    "title": {
      "en": "Month 4 Milestone & Reflection",
      "ar": "علامة الفارقة للشهر الرابع والتأمل"
    },
    "milestone": {
      "en": "Earn SAR 1,000-2,500. Complete Level 4. Comprehensive 4-month reflection.",
      "ar": "كسب 1000-2500 ريال سعودي وإكمال المستوى الرابع وكتابة ملخص شامل للأربعة أشهر"
    },
    "tracks": {
      "english": {
        "en": "Complete {{L(\"ZAmericanEnglish Level 4\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}}. Finish {{L(\"Duolingo Unit 11\", \"https://www.duolingo.com/\")}}. Record a 5-minute presentation in English titled \"What I Learned in 4 Months.\" Cover: your English improvement, your specialization, freelance income, and plans for Month 5-6. Use {{AI}} ChatGPT to create an outline first.",
        "ar": "أكمل {{L(\"ZAmericanEnglish المستوى الرابع\", \"https://www.youtube.com/playlist?list=PLrAXtmErZgOcW-x0sUqrj7rWJNL8hcJfA\")}}. سجل عرض تقديمي 5 دقائق بالإنجليزية بعنوان \"ما تعلمته في 4 أشهر\". استخدم {{AI}} ChatGPT لإنشاء مخطط أولي.",
        "intensity": "standard"
      },
      "immersion": {
        "en": "Listen to 2 full podcast episodes (total 60-90 min) in English. Watch 1 TED Talk without any subtitles (challenge yourself!). Write a 100-word summary of the TED Talk in English: speaker name, topic, 3 main ideas.",
        "ar": "استمع إلى حلقتي بودكاست كاملتين (60-90 دقيقة إجمالي). شاهد محاضرة TED واحدة بدون ترجمات. اكتب ملخص 100 كلمة: اسم المتحدث والموضوع و3 أفكار رئيسية.",
        "intensity": "standard"
      },
      "digital": {
        "en": "Review all digital literacy learned: Can you explain: website structure, SEO, SEM, social media marketing, content marketing, analytics, APIs, automation, no-code tools (Canva, Zapier, Make.com)? Create a mind map of your tech knowledge using {{L(\"Canva\", \"https://www.canva.com/\")}} or on paper. This is your proof of progress.",
        "ar": "استعرض جميع محو الأمية الرقمية: هل يمكنك شرح مواقع الويب والـ SEO والـ SEM والتسويق الاجتماعي والمحتوى والتحليلات والـ APIs والأتمتة والأدوات بدون رموز؟ أنشئ خريطة ذهنية في {{L(\"Canva\", \"https://www.canva.com/\")}}.",
        "intensity": "standard"
      },
      "finance": {
        "en": "Complete Month 4 financial review: Total earnings in Month 4 (goal: SAR 1,000-2,500), total expenses, savings. Compare all 4 months: are you on track? Create a spreadsheet showing income growth Month 1 → Month 4. Adjust your budget and income targets for Month 5-6.",
        "ar": "استعرض المالية للشهر الرابع: إجمالي الأرباح والنفقات والادخار. قارن بين جميع 4 أشهر: هل أنت على المسار الصحيح؟ أنشئ جدول يوضح نمو الدخل. عدّل ميزانيتك للأشهر 5-6.",
        "intensity": "standard"
      },
      "thinking": {
        "en": "Write a comprehensive 500-word reflection: \"My Growth in 4 Months.\" Cover all 5 areas: (1) English improvement — from beginner to intermediate. (2) Tech understanding — what you learned about digital, APIs, no-code. (3) Financial awareness — budget, saving, earning. (4) Thinking skills — how you evaluate info now. (5) Freelancing progress — from zero to sustainable income. Be specific. Use examples.",
        "ar": "اكتب تأمل شامل 500 كلمة: \"نموي في 4 أشهر\". غطّي 5 مجالات: (1) تحسن الإنجليزية (2) فهم التكنولوجيا (3) الوعي المالي (4) مهارات التفكير (5) تقدم العمل الحر. كن محدداً واستخدم أمثلة.",
        "intensity": "standard"
      },
      "freelance": {
        "en": "Month 4 goal: Earn SAR 1,000-2,500 total for the month. Status: Must have 10+ completed gigs with 5+ positive reviews. At least 1 repeat client (preferably 2-3). Update LinkedIn profile: add your portfolio link, your specialization, and your video introduction. Add 5 testimonial quotes from satisfied clients. You are now a professional freelancer.",
        "ar": "هدف الشهر الرابع: كسب 1000-2500 ريال سعودي. يجب: 10 مشاريع مكتملة مع 5 تقييمات إيجابية. عميل واحد على الأقل متكرر. حدّث ملف LinkedIn: أضف رابط محفظتك وتخصصك وشهادات العملاء. أنت الآن عامل حر احترافي.",
        "intensity": "standard"
      }
    }
  },
  {
    "week": 17,
    "title": {
      "en": "Advanced English & Niche Expertise",
      "ar": "الإنجليزية المتقدمة والخبرة المتخصصة"
    },
    "milestone": {
      "en": "Master advanced English, conceptual digital knowledge, Islamic finance basics",
      "ar": "إتقان الإنجليزية المتقدمة والمعرفة الرقمية الأساسية وأسس التمويل الإسلامي"
    },
    "tracks": {
      "english": {
        "en": "Complete ZAmericanEnglish Level 5 (Lessons 1-7). <a href=\"https://www.youtube.com/@ZAmericanEnglish/courses\" target=\"_blank\">Continue Advanced Courses on YouTube</a> Focus on natural speech patterns and expressions. Listen to 3 episodes of <a href=\"https://www.allearsenglish.com/episodes\" target=\"_blank\">All Ears English Podcast</a> on conversational skills or business English. Read 1 English article daily in your niche, using <a href=\"https://chatgpt.com\" target=\"_blank\">ChatGPT</a> to explain unfamiliar vocabulary. Self-Assessment: Can you follow a 10-minute English podcast without subtitles?",
        "ar": "أكمل مستوى ZAmericanEnglish الخامس (الدروس 1-7). <a href=\"https://www.youtube.com/@ZAmericanEnglish/courses\" target=\"_blank\">ابدأ المستوى 5 على يوتيوب</a> ركز على أنماط الكلام الطبيعية والتعبيرات اليومية. استمع إلى 3 حلقات من <a href=\"https://www.allearsenglish.com/episodes\" target=\"_blank\">بودكاست All Ears English</a> عن مهارات المحادثة أو الإنجليزية التجارية. اقرأ مقالة إنجليزية واحدة يومياً في مجال تخصصك، واستخدم <a href=\"https://chatgpt.com\" target=\"_blank\">ChatGPT</a> لشرح المفردات الجديدة. التقييم الذاتي: هل يمكنك متابعة بودكاست إنجليزي مدته 10 دقائق بدون ترجمة؟",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Daily immersion through authentic content. Watch native English speakers discussing your industry. Take notes on new phrases and expressions. Record yourself speaking and compare your pronunciation to native speakers. Join online communities where English learners and professionals interact. Practice writing comments and responses. By week's end, you should feel more confident understanding natural, rapid English speech.",
        "ar": "الغمر اليومي في محتوى حقيقي. شاهد متحدثين إنجليز أصليين يناقشون مجال تخصصك. سجل الملاحظات عن العبارات والتعبيرات الجديدة. سجل نفسك وهو تتحدث وقارن نطقك بنطق الأصليين. انضم إلى مجتمعات على الإنترنت حيث يتفاعل متعلمو الإنجليزية والمحترفون. مارس كتابة التعليقات والردود. بنهاية الأسبوع، يجب أن تشعر بثقة أكبر في فهم الإنجليزية الطبيعية والسريعة.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Understand Databases Conceptually. <a href=\"https://www.youtube.com/watch?v=W2Z7fbCLSTw\" target=\"_blank\">Watch: 'What is a Database?'</a> Databases store organized information; businesses use them to manage customers, products, and sales. <a href=\"https://airtable.com\" target=\"_blank\">Create a free Airtable account</a> and build a simple client tracking database with columns for name, project type, budget (SAR), contact date, and status. Practice filtering and sorting. This teaches database logic without coding.",
        "ar": "فهم قواعد البيانات من الناحية النظرية. <a href=\"https://www.youtube.com/watch?v=W2Z7fbCLSTw\" target=\"_blank\">شاهد: 'ما هي قاعدة البيانات؟'</a> قواعد البيانات تخزن معلومات منظمة؛ الشركات تستخدمها لإدارة العملاء والمنتجات والمبيعات. <a href=\"https://airtable.com\" target=\"_blank\">أنشئ حساب Airtable مجاني</a> وبناء قاعدة بيانات بسيطة لتتبع العملاء بأعمدة للاسم ونوع المشروع والميزانية والتاريخ والحالة. مارس التصفية والترتيب. هذا يعلمك منطق قواعد البيانات بدون كود.",
        "intensity": "intensive"
      },
      "finance": {
        "en": "Islamic Finance Foundations. <a href=\"https://alison.com/course/global-islamic-finance-and-banking\" target=\"_blank\">Watch in Arabic: 'التمويل الإسلامي للمبتدئين'</a> Key concept: Halal (permissible) vs Haram (forbidden) in investing. Islamic finance avoids riba (interest), gharar (uncertainty), and haram sectors. Profit/loss sharing model replaces fixed interest. This aligns with Saudi values and Shariah law. Research: Why do many Saudi investors prefer Islamic finance products?",
        "ar": "أسس التمويل الإسلامي. <a href=\"https://alison.com/course/global-islamic-finance-and-banking\" target=\"_blank\">شاهد بالعربية: 'التمويل الإسلامي للمبتدئين'</a> المفهوم الأساسي: الحلال مقابل الحرام في الاستثمار. التمويل الإسلامي يتجنب الربا والغرر والقطاعات الحرام. نموذج المشاركة في الربح والخسارة يحل محل الفائدة الثابتة. هذا يتوافق مع القيم السعودية والشريعة الإسلامية. ابحث: لماذا يفضل العديد من المستثمرين السعوديين منتجات التمويل الإسلامي؟",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "Coursera: Learning How to Learn by Barbara Oakley. <a href=\"https://www.coursera.org/learn/learning-how-to-learn\" target=\"_blank\">Start free audit</a> Week 1 covers two modes of learning (focused vs diffuse thinking), chunking as a strategy, and illusions of competence—why re-reading isn't enough. Identify one area where you've used ineffective study methods and plan a better approach for Week 18. This foundational course teaches you how to learn faster and retain more information.",
        "ar": "دورة Coursera: \"تعلم كيفية التعلم\" لبربارا أوكلي. <a href=\"https://www.coursera.org/learn/learning-how-to-learn\" target=\"_blank\">ابدأ النسخة المجانية</a> تغطي الأسبوع الأول نمطي التعلم (التفكير المركز مقابل المنتشر)، والتجزئة كاستراتيجية، والأوهام المتعلقة بالكفاءة. حدد مجالاً واحداً استخدمت فيه طرق دراسة غير فعالة وخطط لنهج أفضل للأسبوع القادم. هذه الدورة الأساسية تعلمك كيفية التعلم بسرعة أكبر والاحتفاظ بمزيد من المعلومات.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Package Your Services into Tiers. Create 3 service tiers on <a href=\"https://khamsat.com\" target=\"_blank\">Khamsat</a>: Basic (SAR 50, 500-word article with 1 revision), Standard (SAR 150, 1,500-word article with 2 revisions and SEO), and Premium (SAR 300, 2,500-word in-depth article with 3 revisions, fact-checking, and original research). <a href=\"https://mostaql.com\" target=\"_blank\">Add same tiers to Mustaqil</a> with clear descriptions. This works because clients choose based on budget and you upsell naturally. Status check: Do you have 5+ positive reviews and a professional photo?",
        "ar": "حزم خدماتك في مستويات. أنشئ 3 مستويات على <a href=\"https://khamsat.com\" target=\"_blank\">خمسات</a>: أساسي (50 ريال، مقالة 500 كلمة مع تعديل واحد)، قياسي (150 ريال، مقالة 1500 كلمة مع تعديلين وتحسين SEO)، وممتاز (300 ريال، مقالة متعمقة 2500 كلمة مع 3 تعديلات والتحقق والبحث الأصلي). {{L(\"أضف نفس المستويات إلى موستقل\",\"https://mostaql.com\")}} مع أوصاف واضحة. هذا يعمل لأن العملاء يختارون بناءً على الميزانية وأنت تبيع بشكل طبيعي. فحص الحالة: هل لديك 5+ تقييمات إيجابية وصورة احترافية؟",
        "intensity": "intensive"
      }
    }
  },
  {
    "week": 18,
    "title": {
      "en": "Productizing Your Skills",
      "ar": "تسويق مهاراتك كمنتج"
    },
    "milestone": {
      "en": "Package expertise into products, explore Saudi e-commerce, understand Shariah investing",
      "ar": "تحويل الخبرة إلى منتجات، استكشاف التجارة الإلكترونية السعودية، فهم الاستثمار الشرعي"
    },
    "tracks": {
      "english": {
        "en": "Complete ZAmericanEnglish Level 5 (Lessons 8-15). {{L(\"Continue Level 5\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} Write a Professional Bio (150 words): who you are, what you do, who you help, why you're different, and call to action. Example: \"I'm Ahmed, a freelance content writer specializing in tech articles for Arab audiences. I've written for 20+ clients in 6 months. I make complex topics understandable.\" Get feedback from {{L(\"ChatGPT\",\"https://chatgpt.com\")}} asking: Is this professional? Does it sound natural?",
        "ar": "أكمل المستوى 5 (الدروس 8-15). {{L(\"واصل المستوى 5\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} اكتب سيرة احترافية (150 كلمة): من أنت، ماذا تفعل، من تساعد، ما يميزك، والدعوة للعمل. مثال: \"أنا أحمد، كاتب محتوى مستقل متخصص في المقالات التقنية للجماهير العربية. كتبت لأكثر من 20 عميل في 6 أشهر. أجعل المواضيع المعقدة مفهومة.\" احصل على ملاحظات من {{L(\"ChatGPT\",\"https://chatgpt.com\")}} واسأل: هل هي احترافية؟ هل تبدو طبيعية؟",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Immerse yourself in English content about entrepreneurship and freelancing. Watch TED talks on building businesses and solving problems. Read articles on Medium about freelancer journeys. Listen to business podcasts in English. The goal is not just language learning but cultural immersion—understanding how successful people talk, write, and think about their work.",
        "ar": "اغمر نفسك في محتوى إنجليزي عن ريادة الأعمال والعمل الحر. شاهد محاضرات TED حول بناء الأعمال وحل المشاكل. اقرأ مقالات على Medium عن رحلات المستقلين. استمع إلى بودكاسات الأعمال باللغة الإنجليزية. الهدف ليس فقط تعلم اللغة بل الغمر الثقافي—فهم كيف يتحدث الأشخاص الناجحون ويكتبون ويفكرون في عملهم.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Explore Salla.com (Saudi E-Commerce Platform). {{L(\"Create free account\",\"https://salla.com\")}} and watch {{L(\"Salla YouTube tutorials\",\"https://www.youtube.com/@SallaSA\")}} on product setup and digital goods. Understand: how to list digital products (templates, guides, ebooks), pricing strategy for Saudi market, payment collection, and customer communication. Browse 5 existing Salla stores and note what sells well, how it's priced, and your reaction. This gives you insights into e-commerce opportunities.",
        "ar": "استكشف منصة Salla.com السعودية للتجارة الإلكترونية. {{L(\"أنشئ حساباً مجانياً\",\"https://salla.com\")}} وشاهد {{L(\"دروس Salla على يوتيوب\",\"https://www.youtube.com/@SallaSA\")}} حول إعداد المنتجات والمنتجات الرقمية. افهم: كيفية إدراج المنتجات الرقمية، استراتيجية التسعير للسوق السعودي، جمع المدفوعات، والتواصل مع العملاء. تصفح 5 متاجر Salla موجودة وسجل ما يبيع جيداً وكيف يتم تسعيره ورد فعلك. هذا يعطيك رؤى حول فرص التجارة الإلكترونية.",
        "intensity": "intensive"
      },
      "finance": {
        "en": "Shariah-Compliant Investing. {{L(\"Research Wahed Invest\",\"https://www.wahedinvest.com\")}}: what makes an investment Shariah-compliant, how profit-sharing works vs interest, what sectors are excluded. Compare with {{L(\"Tadawul ETFs\",\"https://www.tadawul.com.sa\")}} and {{L(\"Al Rajhi Bank products\",\"https://www.alrajhibank.com.sa\")}}. Do NOT invest yet. Write 200 words: \"Why would a young Saudi prefer Islamic investing?\" This research builds your financial literacy without putting money at risk.",
        "ar": "الاستثمار المتوافق مع الشريعة. {{L(\"ابحث عن Wahed Invest\",\"https://www.wahedinvest.com\")}}: ما الذي يجعل الاستثمار موافقاً للشريعة، كيف تعمل المشاركة في الأرباح مقابل الفائدة، ما القطاعات المستثناة. قارن مع {{L(\"صناديق Tadawul\",\"https://www.tadawul.com.sa\")}} و{{L(\"منتجات البنك الأهلي\",\"https://www.alrajhibank.com.sa\")}}. لا تستثمر الآن. اكتب 200 كلمة: \"لماذا قد يفضل الشاب السعودي الاستثمار الإسلامي؟\" يبني هذا البحث معرفتك المالية بدون المخاطرة بالمال.",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "Coursera: Learning How to Learn, Week 2. {{L(\"Complete videos\",\"https://www.coursera.org/learn/learning-how-to-learn\")}} Topics: chunking (breaking complex ideas into pieces), value of practice and repetition, memory techniques (spaced repetition, interleaving). Apply to freelancing: instead of learning \"digital marketing\" (too broad), chunk it into email marketing → social media → SEO. This technique helps you master skills faster.",
        "ar": "Coursera: Learning How to Learn، الأسبوع 2. {{L(\"أكمل الفيديوهات\",\"https://www.coursera.org/learn/learning-how-to-learn\")}} المواضيع: التجزئة (تقسيم الأفكار المعقدة إلى أجزاء)، قيمة الممارسة والتكرار، تقنيات الذاكرة (التكرار المتباعد، التشابك). طبق على عملك الحر: بدلاً من تعلم \"التسويق الرقمي\" (واسع جداً)، جزئ الموضوع إلى تسويق البريد الإلكتروني، والوسائط الاجتماعية، و SEO. هذه التقنية تساعدك على إتقان المهارات بسرعة أكبر.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Create a Digital Product. Choose: template, guide, checklist, or toolkit related to your niche. Examples: content writer → content calendar template; social media manager → Instagram caption templates; translator → glossary template; designer → brand guidelines checklist. {{L(\"Upload to Khamsat Digital Goods\",\"https://khamsat.com\")}} priced SAR 25-50 with clear description and preview image. Passive income: someone buys it while you sleep. Goal: get 1 sale this week. If not, refine it in Week 19.",
        "ar": "أنشئ منتج رقمي. اختر: قالب، دليل، قائمة تحقق، أو مجموعة أدوات متعلقة بمجال تخصصك. أمثلة: كاتب محتوى → قالب تقويم محتوى، مدير وسائط اجتماعية → قوالب تعليقات Instagram، مترجم → قالب معجم، مصمم → قائمة فحص إرشادات العلامة التجارية. {{L(\"حمّل إلى Khamsat منتجات رقمية\",\"https://khamsat.com\")}} بسعر 25-50 ريال مع وصف واضح وصورة معاينة. دخل سلبي: شخص ما يشتريها وأنت نائم. الهدف: احصل على بيع واحد هذا الأسبوع. إن لم تحصل عليه، عدّل المنتج في الأسبوع التالي.",
        "intensity": "intensive"
      }
    }
  },
  {
    "week": 19,
    "title": {
      "en": "Professional Presence",
      "ar": "الحضور الاحترافي"
    },
    "milestone": {
      "en": "Build online authority, calculate earning efficiency, land multiple new projects",
      "ar": "بناء السلطة الإنجليزية على الإنترنت، حساب كفاءة الدخل، الحصول على عدة مشاريع جديدة"
    },
    "tracks": {
      "english": {
        "en": "Complete ZAmericanEnglish Level 5 (Lessons 16-22). {{L(\"Complete on YouTube\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} These lessons focus on professional English and networking. Write 2 LinkedIn posts in English: first about a lesson from a recent project, second about a milestone (5 reviews, new service, etc.). Keep to 2-3 short paragraphs. Ask ChatGPT: Is the tone professional but friendly? Is grammar correct? Will this resonate with freelancers?",
        "ar": "أكمل المستوى 5 (الدروس 16-22). {{L(\"أكملها على يوتيوب\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} هذه الدروس تركز على الإنجليزية الاحترافية والتواصل. اكتب 2 منشور LinkedIn باللغة الإنجليزية: الأول عن درس من مشروع حديث، والثاني عن إنجاز (5 تقييمات، خدمة جديدة، إلخ). اجعله 2-3 فقرات قصيرة. اسأل ChatGPT: هل النبرة احترافية لكن ودية؟ هل النحو صحيح؟ هل سيجد صدى لدى المستقلين؟",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Build your professional voice in English. Study how successful freelancers communicate online—their LinkedIn posts, email outreach, client proposals. Notice the patterns: they're clear, confident, specific, and value-focused. Record yourself pitching your services in English without notes. Practice until you sound natural, not scripted. This confidence in English becomes a competitive advantage.",
        "ar": "بناء صوتك الاحترافي باللغة الإنجليزية. ادرس كيف يتواصل المستقلون الناجحون على الإنترنت—منشورات LinkedIn، البريد الإلكتروني الاستباقي، عروض العملاء. لاحظ الأنماط: واضحة، واثقة، محددة، وموجهة نحو القيمة. سجل نفسك وأنت تعرض خدماتك باللغة الإنجليزية بدون ملاحظات. مارس حتى تبدو طبيعياً، وليس مكتوباً. هذه الثقة باللغة الإنجليزية تصبح ميزة تنافسية.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Create Complete Canva Brand Kit. {{L(\"Open Canva Pro\",\"https://www.canva.com\")}} and build: 1) Logo or wordmark, 2) Brand colors (primary, secondary, accent), 3) Social templates (Instagram post, Twitter header, LinkedIn banner), 4) Invoice template, 5) Email signature. Consistency builds professionalism. When you send an invoice with your colors and logo, clients remember you as a real business. {{L(\"Follow Canva tutorial\",\"https://www.canva.com/learn/brand-kit/\")}}",
        "ar": "أنشئ مجموعة Canva الكاملة. {{L(\"افتح Canva Pro\",\"https://www.canva.com\")}} وبناء: 1) الشعار أو الكلمة المصنوعة، 2) ألوان العلامة التجارية (الأساسي، الثانوي، اللكنة)، 3) قوالب الوسائط الاجتماعية (منشور Instagram، رأس Twitter، لافتة LinkedIn)، 4) قالب الفاتورة، 5) توقيع البريد الإلكتروني. الاتساق يبني الاحترافية. عندما ترسل فاتورة بألوانك وشعارك، يتذكرك العملاء كعمل حقيقي. {{L(\"اتبع درس Canva\",\"https://www.canva.com/learn/brand-kit/\")}}",
        "intensity": "intensive"
      },
      "finance": {
        "en": "Calculate Your Hourly Rate. Track this week: time on each project and payment received. Example: Project A (5 hours → SAR 200 = SAR 40/hour, too low), Project B (3 hours → SAR 300 = SAR 100/hour, good), Project C (2 hours → SAR 150 = SAR 75/hour, okay). Which services are most profitable? Focus on those. Raise prices for low-rate projects or drop them. Aim for SAR 75-100/hour by Month 5. If below that, either raise prices or improve efficiency.",
        "ar": "احسب معدل الساعة. تتبع هذا الأسبوع: الوقت على كل مشروع والمدفوعات. مثال: المشروع أ (5 ساعات → 200 ريال = 40 ريال/ساعة، منخفض جداً)، المشروع ب (3 ساعات → 300 ريال = 100 ريال/ساعة، جيد)، المشروع ج (ساعتان → 150 ريال = 75 ريال/ساعة، حسن). أي الخدمات هي الأكثر ربحية؟ ركز على تلك. ارفع الأسعار للمشاريع منخفضة الأجر أو اسقطها. استهدف 75-100 ريال/ساعة بحلول الشهر 5. إذا كان أقل من ذلك، إما ارفع الأسعار أو حسّن الكفاءة.",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "Coursera: Learning How to Learn, Week 3. {{L(\"Complete videos\",\"https://www.coursera.org/learn/learning-how-to-learn\")}} Topics: procrastination (why it happens and how to beat it), Pomodoro Technique for focused work, building habits that stick. Reflection: What's ONE procrastination trigger in your freelancing? Example: waiting until last minute to send invoices. Write how you'll fix it using techniques from this week.",
        "ar": "Coursera: Learning How to Learn، الأسبوع 3. {{L(\"أكمل الفيديوهات\",\"https://www.coursera.org/learn/learning-how-to-learn\")}} المواضيع: التسويف (لماذا يحدث وكيف تغلبه)، تقنية Pomodoro للعمل المركز، بناء العادات الدائمة. تأمل: ما هو المحفز الواحد للتسويف في عملك الحر؟ مثال: انتظار اللحظة الأخيرة لإرسال الفواتير. اكتب كيف ستصلحه باستخدام تقنيات هذا الأسبوع.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Send 15 Quality Proposals. Target: Mustaqil (8), Upwork (5), Khamsat (2). Personalize each: \"Hi [Name], I noticed your project: [specific detail]. I specialize in [service] and completed [X projects/Y reviews] here. Brief example of relevant work. Happy to help at [clear pricing] with [specific timeline]. [Portfolio link]. Let's discuss. Best, [Name].\" Quality over quantity: personalized proposals get 3x more responses. Goal: land 3+ new projects.",
        "ar": "أرسل 15 عرض الجودة. الهدف: موستقل (8)، Upwork (5)، خمسات (2). خصص كل واحد: \"مرحباً [الاسم]، لاحظت مشروعك: [تفصيل محدد]. أتخصص في [الخدمة] وأكملت [X مشاريع/Y تقييم] هنا. مثال موجز عن العمل الصلة. سعيد بالمساعدة في [سعر واضح] مع [جدول زمني محدد]. [رابط المحفظة]. دعنا نناقش. الأفضل، [الاسم].\" الجودة على الكمية: العروض المخصصة تحصل على 3 أضعاف الاستجابة. الهدف: احصل على 3+ مشاريع جديدة.",
        "intensity": "intensive"
      }
    }
  },
  {
    "week": 20,
    "title": {
      "en": "Month 5 Growth & Financial Planning",
      "ar": "نمو الشهر 5 والتخطيط المالي"
    },
    "milestone": {
      "en": "Complete advanced English, demonstrate fluency, automate workflows, serious financial planning",
      "ar": "إكمال الإنجليزية المتقدمة، إظهار الطلاقة، أتمتة سير العمل، التخطيط المالي الجاد"
    },
    "tracks": {
      "english": {
        "en": "You've finished ZAmericanEnglish Level 5. Test your conversational fluency. {{L(\"Use ChatGPT voice mode\",\"https://openai.com/chatgpt\")}} to have a live conversation about your freelancing journey. Record it. Listen back and ask: Did you understand without reading? Could you respond without long pauses? Did grammar sound natural? If yes to all three, you've reached intermediate-fluent English. Celebrate! Start {{L(\"Duolingo Unit 12\",\"https://www.duolingo.com\")}} to continue leveling up.",
        "ar": "أنهيت المستوى 5 من ZAmericanEnglish. اختبر طلاقتك في المحادثة. {{L(\"استخدم وضع صوت ChatGPT\",\"https://openai.com/chatgpt\")}} لإجراء محادثة حية حول رحلة عملك الحر. سجلها. استمع إليها واسأل: هل فهمت بدون قراءة؟ هل تمكنت من الرد بدون توقفات طويلة؟ هل بدا النحو طبيعياً؟ إذا كانت الإجابة نعم على الثلاثة، فقد وصلت إلى الإنجليزية متوسطة الطلاقة. احتفل! ابدأ {{L(\"وحدة Duolingo 12\",\"https://www.duolingo.com\")}} لمتابعة التقدم.",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Immerse yourself in English content from your industry leaders. Read articles from thought leaders in your niche. Watch their presentations and interviews. Follow them on LinkedIn or Twitter. Notice how they frame problems and solutions, how they write, what they care about. This cultural and language immersion is how native speakers become naturally fluent—not through grammar exercises, but through meaningful engagement with content.",
        "ar": "اغمر نفسك في محتوى إنجليزي من قادة الصناعة. اقرأ مقالات من أصحاب الفكر في مجال تخصصك. شاهد عروضهم والمقابلات. اتبعهم على LinkedIn أو Twitter. لاحظ كيف يطرحون المشاكل والحلول، كيف يكتبون، ما الذي يهمهم. هذا الغمر الثقافي واللغوي هو كيف يصبح الناطقون الأصليون بطلاقة طبيعية—ليس من خلال تمارين النحو، بل من خلال الانخراط الهادف في المحتوى.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Learn Automation: Make.com. {{L(\"Watch beginner tutorials (first 3 videos)\",\"https://www.youtube.com/@Make_Community\")}} Automation means using software to handle repetitive tasks automatically. Example: when a client books via form → automatically send invoice + welcome email. {{L(\"Create free Make account\",\"https://www.make.com\")}} and connect 2 simple apps: Google Sheets + Email notification, or Khamsat + Telegram. Example: \"Every new gig on Khamsat gets a Telegram alert instantly.\" As you scale to 10+ projects, automation saves 5+ hours/week.",
        "ar": "تعلم الأتمتة: Make.com. {{L(\"شاهد دروس المبتدئين (أول 3 فيديوهات)\",\"https://www.youtube.com/@Make_Community\")}} الأتمتة تعني استخدام البرنامج للتعامل مع المهام المتكررة تلقائياً. مثال: عندما يحجز العميل عبر النموذج → إرسال الفاتورة + بريد ترحيب تلقائياً. {{L(\"أنشئ حساب Make مجاني\",\"https://www.make.com\")}} واربط تطبيقين بسيطين: Google Sheets + إخطار البريد الإلكتروني، أو خمسات + Telegram. مثال: \"كل وظيفة جديدة على خمسات تحصل على تنبيه Telegram فوراً.\" عندما تصل إلى 10+ مشاريع، الأتمتة توفر 5+ ساعات/أسبوع.",
        "intensity": "intensive"
      },
      "finance": {
        "en": "Month 5 Financial Review. By now you should have earned: Month 1 (SAR 0), Month 2 (SAR 0-500), Month 3 (SAR 500-1,500), Month 4 (SAR 1,000-2,500), Month 5 (SAR 1,500-3,500). Total by Month 5: SAR 3,000-7,000. Save 20% of freelance income in a dedicated {{L(\"Al Rajhi Bank account\",\"https://www.alrajhibank.com.sa\")}} or {{L(\"STCPay savings\",\"https://www.stcpay.com.sa\")}}. Research {{L(\"Qiwa Platform\",\"https://hr.qiwa.sa\")}} for freelance license registration: requirements, costs, benefits (legal recognition, government contracts, social insurance). Decision: Will you register in Month 6?",
        "ar": "مراجعة مالية للشهر 5. بحلول الآن يجب أن تكون قد أكملت: الشهر 1 (0 ريال)، الشهر 2 (0-500 ريال)، الشهر 3 (500-1500 ريال)، الشهر 4 (1000-2500 ريال)، الشهر 5 (1500-3500 ريال). الإجمالي بحلول الشهر 5: 3000-7000 ريال. احفظ 20% من دخل العمل الحر في {{L(\"حساب الراجحي\",\"https://www.alrajhibank.com.sa\")}} أو {{L(\"مدخرات STCPay\",\"https://www.stcpay.com.sa\")}}. ابحث عن {{L(\"منصة Qiwa\",\"https://hr.qiwa.sa\")}} لتسجيل رخصة العمل الحر: المتطلبات، التكاليف، الفوائد (الاعتراف القانوني، العقود الحكومية، التأمين الاجتماعي). القرار: هل ستسجل في الشهر 6؟",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "Coursera: Learning How to Learn, Week 4 (Completion). {{L(\"Complete final module\",\"https://www.coursera.org/learn/learning-how-to-learn\")}} Write a 300-word reflective essay: \"How I'll Use Learning Science to Master Freelancing in Year 2.\" Include: 1 technique from the course you found most useful (chunking? Pomodoro? Spaced repetition?), how you'll apply it to learning a new skill, specific example of how this changes your approach. Save this as your personal playbook.",
        "ar": "Coursera: Learning How to Learn، الأسبوع 4 (الإكمال). {{L(\"أكمل الوحدة النهائية\",\"https://www.coursera.org/learn/learning-how-to-learn\")}} اكتب مقالة تأملية بـ 300 كلمة: \"كيف سأستخدم علم التعلم لإتقان العمل الحر في السنة 2.\" تضمن: تقنية واحدة من الدورة وجدتها مفيدة جداً (التجزئة؟ Pomodoro؟ التكرار المتباعد؟)، كيف ستطبقها على تعلم مهارة جديدة، مثال محدد لكيفية تغيير هذا لنهجك. احفظ هذا كدليلك الشخصي.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Month 5 Target: SAR 1,500-3,500. Status check: Do you have 15+ completed gigs? 10+ positive reviews? Repeat clients reaching out? Strategy: Contact your top 5 past clients. \"Hi [Name], thanks for working with me on [project]. I've completed [X more projects] and refined my service. If you have new work, I'd love to help at a competitive rate: [higher price]. Let me know!\" Repeat clients cost 90% less to acquire and pay 15% more. Goal by Month 5 end: Earned SAR 1,500-3,500, 15+ reviews, 3+ repeat clients, SAR 75/hour minimum.",
        "ar": "هدف الشهر 5: 1500-3500 ريال. فحص الحالة: هل لديك 15+ مشاريع منتهية؟ 10+ تقييمات إيجابية؟ عملاء متكررون يتواصلون؟ الاستراتيجية: اتصل بأفضل 5 عملاء سابقين. \"مرحباً [الاسم]، شكراً على العمل معي في [المشروع]. أكملت [X مشاريع] وحسنت خدمتي. إذا كان لديك عمل جديد، أود أن أساعد بسعر تنافسي: [سعر أعلى]. أخبرني!\" العملاء المتكررون يكلفون 90% أقل للاستحواذ عليهم ويدفعون 15% أكثر. الهدف بنهاية الشهر 5: كسب 1500-3500 ريال، 15+ تقييم، 3+ عملاء متكررين، 75 ريال/ساعة كحد أدنى.",
        "intensity": "intensive"
      }
    }
  },
  {
    "week": 21,
    "title": {
      "en": "Building Authority",
      "ar": "بناء السلطة"
    },
    "milestone": {
      "en": "Advanced English mastery, thought leadership, business systems thinking, Saudi digital growth",
      "ar": "إتقان الإنجليزية المتقدمة، القيادة الفكرية، التفكير في الأنظمة التجارية، نمو رقمي سعودي"
    },
    "tracks": {
      "english": {
        "en": "Start ZAmericanEnglish Level 6 (Advanced). {{L(\"Begin Level 6 lessons (1-7)\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} Level 6 covers advanced topics: complex negotiations, formal presentations, nuanced discussion. Read 2 English articles about your field: TechCrunch or Wired (tech), Harvard Business Review (business), Medium (various), Dribbble or Design Observer (design). {{L(\"News in Slow English\",\"https://newsinslowenglish.com\")}} makes reading easier. Write a 150-200 word summary of each article and upload to {{L(\"Medium\",\"https://medium.com\")}} or your blog. This becomes your portfolio.",
        "ar": "ابدأ المستوى 6 (متقدم) من ZAmericanEnglish. {{L(\"ابدأ دروس المستوى 6 (1-7)\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} يغطي المستوى 6 مواضيع متقدمة: مفاوضات معقدة، عروض رسمية، نقاش دقيق. اقرأ مقالتين إنجليزيتين حول مجال تخصصك: TechCrunch أو Wired (تقنية)، Harvard Business Review (أعمال)، Medium (متنوع)، Dribbble أو Design Observer (تصميم). {{L(\"News in Slow English\",\"https://newsinslowenglish.com\")}} يسهل القراءة. اكتب ملخص بـ 150-200 كلمة لكل مقالة وحملها إلى {{L(\"Medium\",\"https://medium.com\")}} أو مدونتك. هذا يصبح محفظتك.",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Deep dive into expert-level English. Watch industry conferences and presentations. Read academic papers related to your field. Engage with thought leaders on LinkedIn. The goal is not perfection but mastery—understanding nuance, recognizing quality, thinking like a professional in your field. This is the immersion level where English becomes your native working language.",
        "ar": "غوص عميق في اللغة الإنجليزية على مستوى الخبير. شاهد المؤتمرات الصناعية والعروض. اقرأ الأوراق الأكاديمية المتعلقة بمجال تخصصك. تفاعل مع قادة الفكر على LinkedIn. الهدف ليس الكمال بل الإتقان—فهم الدقائق، التعرف على الجودة، التفكير مثل محترف في مجالك. هذا هو مستوى الغمر حيث تصبح الإنجليزية لغتك العملية الأصلية.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Explore Zapier (Free Tier). {{L(\"Create free Zapier account\",\"https://zapier.com\")}} Integration means connecting 2 apps so they share data without manual copying. {{L(\"Follow beginner tutorial\",\"https://zapier.com/tutorial\")}} Set up 1 simple Zap: Google Sheets + Email (when you add a row, send reminder), Khamsat + Telegram (project notification), or Google Forms + Spreadsheet (auto-collect responses). Why? Professional freelancers use integrations. It's a key Year 2 skill.",
        "ar": "استكشف Zapier (النسخة المجانية). {{L(\"أنشئ حساب Zapier مجاني\",\"https://zapier.com\")}} التكامل يعني ربط تطبيقين حتى يشاركا البيانات بدون نسخ يدوي. {{L(\"اتبع درس المبتدئين\",\"https://zapier.com/tutorial\")}} أعد Zap بسيط واحد: Google Sheets + البريد الإلكتروني (عند إضافة صف، أرسل تذكيراً)، خمسات + Telegram (تنبيه المشروع)، أو Google Forms + جدول (جمع الردود تلقائياً). لماذا؟ المستقلون المحترفون يستخدمون التكاملات. إنها مهارة أساسية في السنة 2.",
        "intensity": "intensive"
      },
      "finance": {
        "en": "Research Saudi Freelance License (Qiwa). {{L(\"Visit Qiwa\",\"https://hr.qiwa.sa\")}} Answer: What are the exact requirements? What's the registration cost? How long does approval take? What benefits does it provide? (Insurance? Government contracts? Tax deductions?) Make a decision: Will you register in Month 6? Pros and cons list. Begin Year 2 income projection: If Month 5 = SAR 2,500 with 20% monthly growth, Month 6 = SAR 3,000, Month 7 = SAR 3,600, Month 12 = SAR 6,000-7,000. Is this realistic? What would you need to change?",
        "ar": "ابحث عن رخصة العمل الحر السعودية (Qiwa). {{L(\"زر Qiwa\",\"https://hr.qiwa.sa\")}} أجب: ما المتطلبات الدقيقة؟ ما تكلفة التسجيل؟ كم يستغرق الموافقة؟ ما الفوائد؟ (تأمين؟ عقود حكومية؟ خصومات ضريبية؟) اتخذ قراراً: هل ستسجل في الشهر 6؟ قائمة الإيجابيات والسلبيات. ابدأ بإسقاط دخل السنة 2: إذا كان الشهر 5 = 2500 ريال مع نمو شهري بـ 20%، الشهر 6 = 3000 ريال، الشهر 7 = 3600 ريال، الشهر 12 = 6000-7000 ريال. هل هذا واقعي؟ ما الذي ستحتاج إلى تغييره؟",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "Saudi Development & Innovation Analysis. Research ONE mega-project: {{L(\"NEOM\",\"https://www.neom.com\")}}, {{L(\"The Line\",\"https://www.theline.sa\")}}, {{L(\"Diriyah Gate\",\"https://diriyahgate.com\")}}, or {{L(\"Red Sea Project\",\"https://www.redseaglobal.com\")}} Write 400 words: 1) What is the goal? 2) What challenges? 3) What opportunities (jobs, startups)? 4) How does it affect freelancers and digital workers? Understanding Saudi's digital economy helps you position as a local expert who understands the market.",
        "ar": "تحليل التطور السعودي والابتكار. ابحث عن مشروع ضخم واحد: {{L(\"نيوم\",\"https://www.neom.com\")}}, {{L(\"ذا لاين\",\"https://www.theline.sa\")}}, {{L(\"درعية جيت\",\"https://diriyahgate.com\")}}، أو {{L(\"مشروع البحر الأحمر\",\"https://www.redseaglobal.com\")}} اكتب 400 كلمة: 1) ما الهدف؟ 2) ما التحديات؟ 3) ما الفرص (وظائف، شركات ناشئة)؟ 4) كيف يؤثر على المستقلين والعاملين الرقميين؟ فهم الاقتصاد الرقمي السعودي يساعدك على التموضع كخبير محلي يفهم السوق.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Build Thought Leadership on LinkedIn. Publish 2 posts this week: Post 1 (Before/After): \"Client came with [problem]. Here's how I solved it [result]. Key lesson: [insight]. If you face this, let's talk.\" Post 2 (Testimonial + Learning): \"Just finished a project with [ClientName]. They said: '[positive quote].' This reminded me why I love this work. Now hiring for [service].\" Grow network to 50+ in your industry: other freelancers, potential clients, thought leaders, past clients. LinkedIn is long-game. People hire people they follow.",
        "ar": "بناء القيادة الفكرية على LinkedIn. انشر منشورين هذا الأسبوع: المنشور 1 (قبل/بعد): \"العميل جاء بـ [المشكلة]. إليك كيف حللتها [النتيجة]. الدرس الرئيسي: [الرؤية]. إذا واجهت هذا، دعنا نتحدث.\" المنشور 2 (شهادة + التعلم): \"انتهيت للتو من مشروع مع [اسم العميل]. قالوا: '[اقتباس إيجابي].' هذا ذكرني لماذا أحب هذا العمل. الآن أوظف لـ [الخدمة].\" اسحب الشبكة إلى 50+ في صناعتك: مستقلون آخرون، عملاء محتملون، قادة فكريون، عملاء سابقون. LinkedIn هي لعبة طويلة الأمد. الناس يوظفون الناس الذين يتابعونهم.",
        "intensity": "intensive"
      }
    }
  },
  {
    "week": 22,
    "title": {
      "en": "Content & Thought Leadership",
      "ar": "المحتوى والقيادة الفكرية"
    },
    "milestone": {
      "en": "Publish original content, build author platform, set ambitious Year 2 goals, deepen AI literacy",
      "ar": "نشر محتوى أصلي، بناء منصة المؤلف، تحديد أهداف طموحة للسنة 2، فهم أعمق للذكاء الاصطناعي"
    },
    "tracks": {
      "english": {
        "en": "ZAmericanEnglish Level 6 (Lessons 8-15). {{L(\"Continue Level 6\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} Write & Publish 300-word Blog Post. Topic: Something you've learned. Examples: \"5 Mistakes I Made in Month 1,\" \"Why Islamic Finance Matters to Saudi Freelancers,\" \"How to Price Services Without Undercutting.\" {{L(\"Publish on Medium\",\"https://medium.com\")}} or {{L(\"LinkedIn Article\",\"https://www.linkedin.com/pulse\")}} Share link in relevant communities. Refine based on feedback. Published content builds authority. Clients Google you and find your thinking.",
        "ar": "ZAmericanEnglish المستوى 6 (الدروس 8-15). {{L(\"واصل المستوى 6\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} اكتب وانشر مقالة مدونة بـ 300 كلمة. الموضوع: شيء تعلمته. أمثلة: \"5 أخطاء ارتكبتها في الشهر الأول\"، \"لماذا يهم التمويل الإسلامي للمستقلين السعوديين\"، \"كيف تسعر الخدمات بدون خفض الأسعار.\" {{L(\"انشر على Medium\",\"https://medium.com\")}} أو {{L(\"مقالة LinkedIn\",\"https://www.linkedin.com/pulse\")}} شارك الرابط في المجتمعات ذات الصلة. عدّل بناءً على الملاحظات. المحتوى المنشور يبني السلطة. العملاء يبحثون عنك ويجدون أفكارك.",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Immerse yourself in thought leadership communities. Follow industry leaders and engage with their content. Comment thoughtfully on LinkedIn posts, Medium articles, or industry forums. Share your perspective. Participate in discussions. The goal is to become visible and known for your thinking. This is how you build authority—not by shouting, but by showing up consistently and adding value to conversations.",
        "ar": "اغمر نفسك في مجتمعات القيادة الفكرية. اتبع قادة الصناعة وتفاعل مع محتواهم. علّق بتأمل على منشورات LinkedIn أو مقالات Medium أو منتديات الصناعة. شارك منظورك. شارك في النقاشات. الهدف هو أن تصبح مرئياً ومعروفاً برأيك. هذا هو كيف تبني السلطة—ليس بالصراخ، بل بالظهور بشكل متسق وإضافة قيمة للمحادثات.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Create Complete Professional Portfolio (Carrd.co Update). {{L(\"Update your Carrd site\",\"https://carrd.co\")}} or rebuild with sections: 1) Hero (headline, 1-sentence description, CTA), 2) About (bio, photo, values), 3) Services (3 tiers with prices), 4) Portfolio (3-5 best projects with results), 5) Testimonials (client review screenshots), 6) Contact (email, form). Use your Canva brand colors. Keep it clean and fast. Share everywhere: LinkedIn bio, email signature, Khamsat/Mustaqil profile, Twitter/X bio, email outreach.",
        "ar": "أنشئ محفظة احترافية كاملة (تحديث Carrd.co). {{L(\"حدّث موقعك على Carrd\",\"https://carrd.co\")}} أو أعد بناءه بأقسام: 1) البطل (الدعوة الرئيسية، وصف بجملة واحدة، الدعوة للعمل)، 2) حول (السيرة الذاتية، الصورة، القيم)، 3) الخدمات (3 مستويات بالأسعار)، 4) المحفظة (3-5 أفضل مشاريع بالنتائج)، 5) الشهادات (لقطات التقييمات)، 6) الاتصال (البريد الإلكتروني، النموذج). استخدم ألوان Canva الخاصة بك. ابقيها نظيفة وسريعة. شارك في كل مكان: سيرة LinkedIn، توقيع البريد، ملف خمسات/موستقل، سيرة Twitter، رسائل البريد الإلكتروني.",
        "intensity": "intensive"
      },
      "finance": {
        "en": "Set Year 2 Income Goal. If Month 5 = SAR 2,500, can you reach SAR 5,000-7,500/month by Month 12? Write specific goal: \"By Month 12 (Month 18 overall), I will earn SAR [X]/month consistently.\" Backwards planning: What would have to change? Higher rates? New service? More clients? Passive income? Income Projection Example: Month 5 (SAR 2,500) → Month 6 (SAR 3,000, 20% growth) → Months 7-9 (SAR 3,500-4,000, stable) → Months 10-12 (SAR 5,000+, new service/passive income). Year 2 target: SAR 5,000-7,000/month. Set it now.",
        "ar": "حدد هدف الدخل للسنة 2. إذا كان الشهر 5 = 2500 ريال، هل يمكنك الوصول إلى 5000-7500 ريال/شهر بحلول الشهر 12؟ اكتب الهدف المحدد: \"بحلول الشهر 12 (الشهر 18 عموماً)، سأكسب [X] ريال/شهر بشكل متسق.\" التخطيط العكسي: ماذا يجب أن يتغير؟ أسعار أعلى؟ خدمة جديدة؟ عملاء أكثر؟ دخل سلبي؟ مثال الإسقاط: الشهر 5 (2500 ريال) → الشهر 6 (3000 ريال، نمو 20%) → الأشهر 7-9 (3500-4000 ريال، مستقر) → الأشهر 10-12 (5000+ ريال، خدمة/دخل سلبي). هدف السنة 2: 5000-7000 ريال/شهر. حدده الآن.",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "AI in the Saudi Economy. Read/watch 2 opinion pieces on AI adoption in Saudi Arabia: {{L(\"Saudi Arabia AI Strategy\",\"https://www.saudi-ai.org.sa\")}} or {{L(\"TED talks on AI in Arab regions\",\"https://www.ted.com\")}} Explore: Main arguments FOR AI adoption? Main concerns AGAINST? How will AI change freelance work? What skills will be MORE valuable because of AI (human creativity, strategy, emotional intelligence)? Write 200 words: \"AI in Saudi Arabia: Opportunity or Threat for Freelancers?\" Show clients you think critically about your market.",
        "ar": "الذكاء الاصطناعي في الاقتصاد السعودي. اقرأ/شاهد رأيين حول تبني الذكاء الاصطناعي في السعودية: {{L(\"استراتيجية الذكاء الاصطناعي السعودية\",\"https://www.saudi-ai.org.sa\")}} أو {{L(\"محاضرات TED حول الذكاء الاصطناعي في المناطق العربية\",\"https://www.ted.com\")}} استكشف: الحجج الرئيسية لصالح الذكاء الاصطناعي؟ المخاوف الرئيسية ضده؟ كيف سيغير الذكاء الاصطناعي العمل الحر؟ ما المهارات التي ستكون أكثر قيمة بسبب الذكاء الاصطناعي (الإبداع البشري، الاستراتيجية، الذكاء العاطفي)؟ اكتب 200 كلمة: \"الذكاء الاصطناعي في السعودية: فرصة أم تهديد للمستقلين؟\" بيّن للعملاء أنك تفكر بنقد في سوقك.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Offer Referral Incentive Program. Contact all past clients (15+): \"Hi [Name], I hope the [project] is going well! I've launched a referral program. If you know someone who needs [service], send them my way. I'll give them 10-15% off their first project, and you'll get credit for the referral. [Portfolio link]. Would love to work together again!\" Goal: 2 new clients by Month 6. Referral clients are pre-vetted and high quality. Repeat Client Rate: 30%+ of work should be repeat clients. If not, focus hard on this. It's more profitable than chasing strangers.",
        "ar": "عرض برنامج الإحالات. اتصل بجميع العملاء السابقين (15+): \"مرحباً [الاسم]، أتمنى أن يسير [المشروع] بشكل جيد! لقد أطلقت برنامج إحالة. إذا عرفت شخصاً يحتاج [الخدمة]، أرسله لي. سأعطيه خصم 10-15% على مشروعه الأول، وستحصل أنت على رصيد للإحالة. [رابط المحفظة]. أود أن أعمل معك مجدداً!\" الهدف: عميلان جديدان بحلول الشهر 6. عملاء الإحالة تم التحقق منهم مسبقاً وعالي الجودة. معدل العملاء المتكررين: 30%+ من العمل يجب أن يكون من عملاء متكررين. إذا لم يكن كذلك، ركز بجد على هذا. إنه أكثر ربحية من مطاردة الغرباء.",
        "intensity": "intensive"
      }
    }
  },
  {
    "week": 23,
    "title": {
      "en": "Systems & Processes",
      "ar": "الأنظمة والعمليات"
    },
    "milestone": {
      "en": "Operationalize your business, attend live learning, plan next 6 months, optimize earnings",
      "ar": "تشغيل عملك بشكل فعال، حضور التعلم المباشر، التخطيط للستة أشهر القادمة، تحسين الدخل"
    },
    "tracks": {
      "english": {
        "en": "Complete ZAmericanEnglish Level 6 (Lessons 16-22). {{L(\"Complete lessons\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} Fluency Challenge: Record a 3-minute pitch with no notes or pauses. Outline: Who I am → What I do (2-3 core services) → Who I help → Results I deliver → How to reach me. Listen back: Do you sound confident? Natural? Does it explain your value? Post on LinkedIn as video. Authentic, in-person content gets high engagement.",
        "ar": "أكمل المستوى 6 (الدروس 16-22). {{L(\"أكمل الدروس\",\"https://www.youtube.com/@ZAmericanEnglish/courses\")}} تحدي الطلاقة: سجل عرضاً مدته 3 دقائق بدون ملاحظات أو توقفات. الخطوط العريضة: من أنا → ماذا أفعل (2-3 خدمات أساسية) → من أساعد → النتائج التي أحققها → كيف تتواصل معي. استمع للعودة: هل تبدو واثقاً؟ طبيعياً؟ هل يشرح قيمتك؟ انشر على LinkedIn كفيديو. المحتوى الحقيقي والشخصي يحصل على مشاركة عالية.",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Immerse yourself in professional environments. Join webinars and conferences in English (even if paid). Network with other English-speaking professionals online. Participate in Slack communities or Discord servers for your industry. The goal is to place yourself in environments where English is the working language. Over time, it becomes natural.",
        "ar": "اغمر نفسك في بيئات مهنية. انضم إلى الندوات والمؤتمرات باللغة الإنجليزية (حتى لو كانت مدفوعة). تواصل مع محترفين ناطقين بالإنجليزية آخرين عبر الإنترنت. شارك في مجتمعات Slack أو خوادم Discord لصناعتك. الهدف هو وضع نفسك في بيئات تكون اللغة الإنجليزية لغة العمل فيها. بمرور الوقت، تصبح طبيعية.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Document Your Freelance Workflow. Create a process doc in {{L(\"Google Docs\",\"https://docs.google.com\")}} or {{L(\"Notion\",\"https://notion.so\")}} Step 1: How You Receive Projects (platforms, how you vet clients, accept/decline criteria). Step 2: Communication & Onboarding (first message template, questions you always ask, scope confirmation). Step 3: Delivery & Quality Control (your process, quality checks, revision handling). Step 4: Payment & Follow-up (invoicing, timeline, ask for review, offer upsell). Why? Systems scale. Once documented, you can train a VA, refine what works, hand off parts. This is YOUR Standard Operating Procedure (SOP).",
        "ar": "وثق سير عملك الحر. أنشئ وثيقة عملية في {{L(\"Google Docs\",\"https://docs.google.com\")}} أو {{L(\"Notion\",\"https://notion.so\")}} الخطوة 1: كيفية استقبال المشاريع (المنصات، كيفية فحص العملاء، معايير القبول/الرفض). الخطوة 2: التواصل والتوظيف (قالب الرسالة الأولى، الأسئلة التي تطرحها دائماً، تأكيد النطاق). الخطوة 3: التسليم وضمان الجودة (عمليتك، فحوصات الجودة، معالجة المراجعات). الخطوة 4: الدفع والمتابعة (الفواتير، الجدول الزمني، اطلب التقييم، عرض بيع إضافي). لماذا؟ الأنظمة تتسع. بمجرد توثيقها، يمكنك تدريب مساعد افتراضي، تحسين ما ينجح، تفويض الأجزاء. هذا هو إجراءك التشغيلي القياسي.",
        "intensity": "intensive"
      },
      "finance": {
        "en": "6-Month Financial Plan. Expected Income: Month 6 (SAR 2,500-5,000), Months 7-9 (SAR 3,500-5,500), Months 10-12 (SAR 5,000+). Expense Planning: List all monthly costs (internet, tools, professional development). Total monthly expenses = SAR [X]. Savings Goal: 20% of gross income → dedicated account. Month 6: auto-transfer. First Investment Goal: Even SAR 200/month into {{L(\"Wahed Invest\",\"https://www.wahedinvest.com\")}} builds long-term wealth. Or save to SAR 1,000+ to start. Tax Awareness: Do Saudi freelancers owe tax? (Yes, if registered. Check Zakat + income tax requirements.)",
        "ar": "خطة مالية لـ 6 أشهر. الدخل المتوقع: الشهر 6 (2500-5000 ريال)، الأشهر 7-9 (3500-5500 ريال)، الأشهر 10-12 (5000+ ريال). تخطيط النفقات: اقائمة جميع التكاليف الشهرية (الإنترنت، الأدوات، التطوير المهني). إجمالي المصروفات الشهرية = [X] ريال. هدف الادخار: 20% من الدخل الإجمالي → حساب مخصص. الشهر 6: تحويل تلقائي. هدف الاستثمار الأول: حتى 200 ريال/شهر في {{L(\"Wahed Invest\",\"https://www.wahedinvest.com\")}} يبني الثروة على المدى الطويل. أو احفظ حتى 1000+ ريال للبدء. الوعي الضريبي: هل يدين المستقلون السعوديون بالضريبة؟ (نعم، إذا كانوا مسجلين. تحقق من متطلبات الزكاة والضريبة.)",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "\"Lessons Learned\" Document. Write covering: What Worked (best service tiers, platforms, marketing, client types), What Didn't (pricing mistakes, time-wasting platforms, unautomated tasks, problem clients), What Surprised Me (unexpected income sources, harder/easier aspects, skills that mattered, underestimations). Going Forward: Top 3 changes for Year 2, services to add/drop/raise prices, systems to build. This becomes your Year 2 playbook. Refer to it constantly.",
        "ar": "وثيقة \"الدروس المستفادة\". اكتب تغطي: ما نجح (أفضل مستويات الخدمة، المنصات، التسويق، أنواع العملاء)، ما لم ينجح (أخطاء التسعير، منصات تضيع الوقت، المهام غير المؤتمتة، العملاء الإشكاليين)، ما فاجأني (مصادر دخل غير متوقعة، جوانب أصعب/أسهل، المهارات التي أهمت، الاستقلالات). للمضي قدماً: أفضل 3 تغييرات للسنة 2، الخدمات المراد إضافتها/حذفها/رفع الأسعار، الأنظمة المراد بناؤها. هذا يصبح دليلك للسنة 2. ارجع إليه باستمرار.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Focus on Higher-Value Projects. Instead of many small gigs (5 × SAR 100), target fewer large ones (2-3 × SAR 500+). Why? SAR 500 for 5 hours = SAR 100/hour, or 2.5 hours at SAR 200/hour. Same income, 50% less time. Plus: complex projects → better portfolio → higher rates possible. Strategy: Raise minimum project from SAR 100 to SAR 250. Turn down clients below that. Spend time on high-paying proposals. Accept fewer but better gigs. Month 6 Reality Check: Income (SAR 2,500-5,000/month), Reviews (20+), Repeat clients (5+), Average project value (SAR 300+), Hourly rate (SAR 100+/hour). Do you hit these? If not, what's the gap?",
        "ar": "ركز على مشاريع عالية القيمة. بدلاً من الكثير من الوظائف الصغيرة (5 × 100 ريال)، استهدف عدداً أقل من الوظائف الكبيرة (2-3 × 500+ ريال). لماذا؟ 500 ريال لـ 5 ساعات = 100 ريال/ساعة، أو ساعتين ونصف في 200 ريال/ساعة. نفس الدخل، 50% أقل وقتاً. بالإضافة: مشاريع معقدة → محفظة أفضل → معدلات أعلى ممكنة. الاستراتيجية: ارفع الحد الأدنى من 100 إلى 250 ريال. رفض العملاء تحت ذلك. اقضِ وقتاً على عروض عالية الدفع. قبل وظائف أقل لكنها أفضل. فحص واقع الشهر 6: الدخل (2500-5000 ريال/شهر)، التقييمات (20+)، العملاء المتكررون (5+)، متوسط قيمة المشروع (300+ ريال)، معدل الساعة (100+ ريال/ساعة). هل تحقق هذه؟ إذا لم تحقق، ما الفجوة؟",
        "intensity": "intensive"
      }
    }
  },
  {
    "week": 24,
    "title": {
      "en": "Graduation & Year 2 Plan",
      "ar": "التخرج والخطة السنة 2"
    },
    "milestone": {
      "en": "Celebrate 6-month achievement, plan Year 2 strategy, complete thought leadership portfolio",
      "ar": "الاحتفاء بإنجاز 6 أشهر، تخطيط استراتيجية السنة 2، إكمال محفظة القيادة الفكرية"
    },
    "tracks": {
      "english": {
        "en": "Complete ZAmericanEnglish Level 6. Congratulations! Graduation Project: Record a 5-minute video in English about your 6-month journey. Structure: Week 1 (starting point, goals, first steps) → Months 2-3 (early wins, first income, challenges) → Months 4-5 (growth, services refined, authority) → Month 6 (reflection, skills gained, next steps). Tone: authentic, reflective, hopeful. This is YOUR story. Publish on LinkedIn with caption: \"Reflecting on 6 months of growth. Here's my journey. What will Year 2 bring?\" Clients and network see your evolution. People invest in people who grow.",
        "ar": "أكمل المستوى 6. تهانينا! مشروع التخرج: سجل فيديو مدته 5 دقائق باللغة الإنجليزية عن رحلتك لمدة 6 أشهر. الهيكل: الأسبوع 1 (نقطة البداية، الأهداف، الخطوات الأولى) → الأشهر 2-3 (الانتصارات المبكرة، الدخل الأول، التحديات) → الأشهر 4-5 (النمو، الخدمات المكررة، السلطة) → الشهر 6 (التأمل، المهارات المكتسبة، الخطوات التالية). النبرة: حقيقية، تأملية، متفائلة. هذه هي قصتك. انشر على LinkedIn مع التعليق: \"التأمل في 6 أشهر من النمو. إليك رحلتي. ماذا ستحمل السنة 2؟\" يرى العملاء والشبكة تطورك. الناس يستثمرون في الناس الذين ينموّون.",
        "intensity": "intensive"
      },
      "immersion": {
        "en": "Celebrate English mastery. You've progressed from learning to fluent communication. Review all 6 levels you've completed. Notice how your confidence has grown. Watch old recordings from Week 1 and compare to now. The difference is profound. You're now equipped to work with international clients, negotiate complex deals, and participate in global professional conversations. English is no longer a barrier—it's your asset.",
        "ar": "احتفل بإتقان اللغة الإنجليزية. تقدمت من التعلم إلى التواصل البليغ. اراجع جميع المستويات الـ 6 التي أكملتها. لاحظ كيف نمت ثقتك. شاهد التسجيلات القديمة من الأسبوع 1 وقارنها بالآن. الفرق عميق. أنت الآن مجهز للعمل مع عملاء دوليين، والتفاوض بشأن الصفقات المعقدة، والمشاركة في المحادثات المهنية العالمية. الإنجليزية لم تعد حاجزاً—إنها أصلك.",
        "intensity": "intensive"
      },
      "digital": {
        "en": "Tech Literacy Assessment. Create a mind map (Canva or paper) of everything learned: 1) Algorithm (step-by-step computer process), 2) Variable (information container), 3) Loop (repeating action), 4) API (apps talking), 5) Database (organized data), 6) SEO (search engines), 7) Automation (computers doing tasks), 8) No-code (building without coding), 9) Cloud (internet storage). Self-Assessment: Can you explain all 9 to a friend? If yes, you have strong tech literacy. If not, pick 3 for Year 2 focus. Tech literacy is essential in 2025+.",
        "ar": "تقييم الثقافة التقنية. أنشئ خريطة ذهنية (Canva أو ورقة) لكل شيء تعلمته: 1) الخوارزمية (عملية حاسوب خطوة بخطوة)، 2) المتغير (حاوية المعلومات)، 3) الحلقة (تكرار الإجراء)، 4) API (تطبيقات تتحدث)، 5) قاعدة البيانات (بيانات منظمة)، 6) SEO (محركات البحث)، 7) الأتمتة (أجهزة الكمبيوتر تفعل المهام)، 8) بدون كود (البناء بدون كود)، 9) السحابة (التخزين على الإنترنت). التقييم الذاتي: هل يمكنك شرح جميع التسعة لصديق؟ إذا كانت الإجابة نعم، لديك ثقافة تقنية قوية. إذا لم تكن كذلك، اختر 3 للتركيز عليها في السنة 2. الثقافة التقنية ضرورية في 2025+.",
        "intensity": "intensive"
      },
      "finance": {
        "en": "Complete 6-Month Financial Report. Total Earnings (Months 1-6) = SAR [total]. Total Savings (20% of earnings) = SAR [amount]. Total Spent (tools, courses, development) = SAR [amount]. Financial Literacy Progress: Month 1 (personal finance, Islamic finance basics, freelance pricing, simple investing) vs Month 6 (track hourly earnings, financial plan, investment strategy, tax obligations, financial communication). Year 2 Goals: Monthly income target, monthly savings rate (25%), first investment amount, Qiwa registration decision. Celebrate: You went from SAR 0 to SAR [earned]. That's real money. Be proud.",
        "ar": "إكمال تقرير مالي لـ 6 أشهر. إجمالي الأرباح (الأشهر 1-6) = [الإجمالي] ريال. إجمالي المدخرات (20% من الأرباح) = [المبلغ] ريال. المبلغ الإجمالي المنفق (الأدوات، الدورات، التطوير) = [المبلغ] ريال. تقدم الثقافة المالية: الشهر 1 (المالية الشخصية، أسس التمويل الإسلامي، تسعير العمل الحر، الاستثمار البسيط) مقابل الشهر 6 (تتبع الأرباح بالساعة، خطة مالية، استراتيجية الاستثمار، التزامات ضريبية، التواصل المالي). أهداف السنة 2: هدف الدخل الشهري، معدل الادخار الشهري (25%)، مبلغ الاستثمار الأول، قرار تسجيل Qiwa. احتفل: ذهبت من 0 إلى [المكسب] ريال. هذا مال حقيقي. كن فخوراً.",
        "intensity": "intensive"
      },
      "thinking": {
        "en": "Personal Manifesto (500 words). Write your Year 2 north star. Who I Am: values, strengths, story. What I've Accomplished: income, reviews, clients, services, skills (English, digital literacy, financial thinking, business systems), mindset shifts (confidence, resilience, vision). Where I'm Headed: Year 2 vision (SAR 5,000-10,000/month? Launch product? Build team?), new skills to master, impact/problems you'll solve. How I'll Get There: 3 strategic priorities, habits to keep/build, success measures. Sample Opening: \"Six months ago, I had zero income and endless doubt. Today, I'm a legitimate freelancer earning real money, serving Arab clients, with clear skills and a five-figure income goal. I'm building success systematically...\" This is your north star.",
        "ar": "بيان شخصي (500 كلمة). اكتب نجمك الشمالي للسنة 2. من أنا: القيم، نقاط القوة، القصة. ما أنجزته: الدخل، التقييمات، العملاء، الخدمات، المهارات (الإنجليزية، الثقافة التقنية، التفكير المالي، أنظمة الأعمال)، تحولات العقلية (الثقة، المرونة، الرؤية). أين أتجه: رؤية السنة 2 (5000-10000 ريال/شهر؟ إطلاق منتج؟ بناء فريق؟)، مهارات جديدة لإتقانها، التأثير/المشاكل التي ستحلها. كيف سأصل هناك: 3 أولويات استراتيجية، عادات يجب الاحتفاظ بها/بناؤها، مقاييس النجاح. فتتحة العينة: \"قبل ستة أشهر، لم يكن لدي دخل والشك لا نهائي. اليوم، أنا عامل حر شرعي أكسب مال حقيقي، أخدم عملاء عرباً، مع مهارات واضحة وهدف دخل بخمسة أرقام. أنا أبني النجاح بشكل منهجي...\" هذا هو نجمك الشمالي.",
        "intensity": "intensive"
      },
      "freelance": {
        "en": "Year 2 Strategic Plan. Income Goals: Months 7-9 (SAR 4,000/month consistency), Months 10-12 (SAR 5,000-10,000/month with scale or new service). Service Strategy: What 2 NEW services will you offer? Example: If content writing, add email marketing campaigns + LinkedIn consulting. Diversify income, serve better, reduce vulnerability. Client Strategy: 50%+ income from repeat clients, raise prices 20-30% for new clients, aim for 3-5 retainer clients (monthly payment). Professional Growth: Register Qiwa, build passive income (digital products/templates/courses), hire VA by Month 9. Personal Growth: Choose 1 new skill (sales? marketing? leadership?), read 12 business books, attend 1 conference. Success Metrics by Month 12: Monthly income (SAR 5,000-10,000), possibly 1 VA, 5+ service tiers, 50+ reviews, recognized expert in niche. You've earned real money. You've built systems. You've learned fast. Year 2 is scaling what works.",
        "ar": "خطة استراتيجية للسنة 2. أهداف الدخل: الأشهر 7-9 (4000 ريال/شهر متسقة)، الأشهر 10-12 (5000-10000 ريال/شهر مع التوسع أو خدمة جديدة). استراتيجية الخدمة: ما الخدمتان الجديدتان اللتان ستقدمهما؟ مثال: إذا كتابة محتوى، أضف حملات البريد الإلكتروني + استشارات LinkedIn. التنويع في الدخل، الخدمة بشكل أفضل، تقليل الضعف. استراتيجية العملاء: 50%+ الدخل من العملاء المتكررين، ارفع الأسعار 20-30% للعملاء الجدد، استهدف 3-5 عملاء بعقد شهري. النمو المهني: تسجيل Qiwa، بناء دخل سلبي (منتجات رقمية/قوالب/دورات)، توظيف مساعد افتراضي بحلول الشهر 9. النمو الشخصي: اختر مهارة واحدة جديدة (مبيعات؟ تسويق؟ قيادة؟)، اقرأ 12 كتاب أعمال، احضر مؤتمر واحد. مقاييس النجاح بحلول الشهر 12: الدخل الشهري (5000-10000 ريال)، ربما مساعد افتراضي واحد، 5+ مستويات خدمة، 50+ تقييم، خبير معترف به في تخصصك. أنت كسبت مال حقيقي. بنيت أنظمة. تعلمت بسرعة. السنة 2 هي توسيع ما ينجح.",
        "intensity": "intensive"
      }
    }
  }
];

const RES = [
  {
    track: { en: "English Language & Fluency", ar: "الإنجليزية والطلاقة" },
    items: [
      ["ZAmericanEnglish (YouTube Levels 1-6)", "https://www.youtube.com/@ZAmericanEnglish"],
      ["Duolingo: Learn English Free", "https://www.duolingo.com"],
      ["BBC 6 Minute English (Podcast & Video)", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english"],
      ["All Ears English Podcast", "https://www.allearsenglish.com"],
      ["News in Slow English", "https://newsinslowenglish.com"],
      ["British Council LearnEnglish", "https://learnenglish.britishcouncil.org"],
      ["ChatGPT (Conversation Practice)", "https://chatgpt.com"],
      ["Grammarly (Writing Assistant)", "https://www.grammarly.com"],
      ["Edraak (Arabic-First English Courses)", "https://www.edraak.org"]
    ]
  },
  {
    track: { en: "Digital Literacy & Tech Concepts", ar: "الثقافة الرقمية والمفاهيم التقنية" },
    items: [
      ["CS50 (Harvard Computer Science)", "https://cs50.harvard.edu"],
      ["Google Digital Garage", "https://learndigital.withgoogle.com"],
      ["Canva (Design & Branding)", "https://www.canva.com"],
      ["Scratch (MIT - Visual Programming)", "https://scratch.mit.edu"],
      ["Make.com (Automation Platform)", "https://www.make.com"],
      ["Zapier (App Integration)", "https://zapier.com"],
      ["Airtable (No-Code Database)", "https://airtable.com"],
      ["Carrd (Simple Website Builder)", "https://carrd.co"],
      ["Notion (Workspace & Database)", "https://notion.so"],
      ["Elements of AI (Free AI Literacy)", "https://www.elementsofai.com"],
      ["Google AI Skills (Generative AI)", "https://grow.google/ai/"],
      ["OpenAI Academy (AI Learning)", "https://academy.openai.com"]
    ]
  },
  {
    track: { en: "Financial Literacy & Islamic Finance", ar: "الثقافة المالية والتمويل الإسلامي" },
    items: [
      ["Khan Academy Financial Literacy", "https://www.khanacademy.org/college-careers-more/financial-literacy"],
      ["Alfaisal University Coursera (Arabic)", "https://www.coursera.org/search?query=alfaisal"],
      ["STCPay (Saudi Fintech)", "https://www.stcpay.com.sa"],
      ["Al Rajhi Bank", "https://www.alrajhibank.com.sa"],
      ["Tadawul (Saudi Stock Exchange)", "https://www.tadawul.com.sa"],
      ["Wahed Invest (Islamic Investing)", "https://www.wahedinvest.com"],
      ["Monsha'at (Saudi SME Support)", "https://www.monshaat.gov.sa"],
      ["Qiwa Platform (Freelance License)", "https://hr.qiwa.sa"]
    ]
  },
  {
    track: { en: "Critical Thinking & Learning Science", ar: "التفكير النقدي وعلم التعلم" },
    items: [
      ["Coursera: Think Again (Duke University)", "https://www.coursera.org/learn/thinking-critically"],
      ["Coursera: Introduction to Logic & Critical Thinking (Duke)", "https://www.coursera.org/specializations/logic-critical-thinking-duke"],
      ["Coursera: Learning How to Learn (Barbara Oakley)", "https://www.coursera.org/learn/learning-how-to-learn"],
      ["TED Talks (Ideas Worth Spreading)", "https://www.ted.com"],
      ["Medium (Thought Leadership Platform)", "https://medium.com"],
      ["LinkedIn Articles", "https://www.linkedin.com/pulse"]
    ]
  },
  {
    track: { en: "Freelancing Platforms & Networking", ar: "منصات العمل الحر والشبكات" },
    items: [
      ["Mustaqil (Saudi Freelance Platform)", "https://mostaql.com"],
      ["Khamsat (Saudi Gig Platform)", "https://khamsat.com"],
      ["Jobbers (Zero-Commission Arabic Freelancing)", "https://www.jobbers.io"],
      ["Upwork (Global Freelance)", "https://www.upwork.com"],
      ["Fiverr (Gig Services)", "https://www.fiverr.com"],
      ["Haraj (Saudi Classifieds)", "https://haraj.com.sa"],
      ["Salla.com (E-Commerce Platform)", "https://salla.com"],
      ["Carrd (Portfolio Builder)", "https://carrd.co"],
      ["LinkedIn (Professional Network)", "https://www.linkedin.com"],
      ["NEOM Careers", "https://www.neom.com/careers"],
      ["The Line Project", "https://www.theline.sa"],
      ["Diriyah Gate Development", "https://diriyahgate.com"]
    ]
  },
  {
    track: { en: "AI & Productivity Tools", ar: "الذكاء الاصطناعي وأدوات الإنتاجية" },
    items: [
      ["ChatGPT (OpenAI)", "https://chatgpt.com"],
      ["Claude (Anthropic)", "https://claude.ai"],
      ["Google Gemini (formerly Bard)", "https://gemini.google.com"],
      ["Canva AI (Design Assistant)", "https://www.canva.com"],
      ["Grammarly AI (Writing)", "https://www.grammarly.com"],
      ["YouTube (Learning & How-To)", "https://www.youtube.com"],
      ["Reddit (Communities & Q&A)", "https://www.reddit.com"],
      ["Eventbrite (Virtual Events & Webinars)", "https://www.eventbrite.com"]
    ]
  }
];

const CK = [
  {
    m: { en: "Month 1", ar: "الشهر 1" },
    target: { en: "Setup & Foundation: Complete all profiles, start courses, understand your market", ar: "الإعداد والأساس: أكمل جميع الملفات الشخصية، ابدأ الدورات، افهم سوقك" },
    verify: { en: "Onboarding complete. 0 reviews but profiles active and learning started", ar: "الإعداد كامل. 0 تقييم لكن الملفات الشخصية نشطة والتعلم قد بدأ" }
  },
  {
    m: { en: "Month 2", ar: "الشهر 2" },
    target: { en: "First Steps & Micro-Work: Profiles active, first 1-2 projects, begin building reviews", ar: "الخطوات الأولى والعمل الصغير: ملفات نشطة، 1-2 مشروع أول، بدء بناء التقييمات" },
    verify: { en: "Early traction. 1-3 reviews, first SAR 0-500 earned", ar: "جذب مبكر. 1-3 تقييمات، أول 0-500 ريال مكسب" }
  },
  {
    m: { en: "Month 3", ar: "الشهر 3" },
    target: { en: "Real Earnings Begin: 5+ completed projects, 5+ positive reviews, identify best service", ar: "بدء الأرباح الحقيقية: 5+ مشاريع منتهية، 5+ تقييمات إيجابية، تحديد أفضل خدمة" },
    verify: { en: "Growing confidence. 5+ reviews, SAR 500-1,500 earned, service clarity", ar: "ثقة متزايدة. 5+ تقييمات، 500-1500 ريال مكسب، وضوح الخدمة" }
  },
  {
    m: { en: "Month 4", ar: "الشهر 4" },
    target: { en: "Service Specialization: Focus on 1-2 top services, 10+ projects, understand ideal client", ar: "تخصص الخدمة: التركيز على 1-2 خدمة أفضل، 10+ مشاريع، افهم العميل المثالي" },
    verify: { en: "Finding niche. 10+ reviews, SAR 1,000-2,500 earned, client patterns clear", ar: "البحث عن تخصص. 10+ تقييمات، 1000-2500 ريال مكسب، أنماط العملاء واضحة" }
  },
  {
    m: { en: "Month 5", ar: "الشهر 5" },
    target: { en: "Consistent Workflow: 15+ projects, 10+ reviews, repeat clients emerging, service tiers established", ar: "سير عمل متسق: 15+ مشاريع، 10+ تقييمات، عملاء متكررون يظهرون، مستويات الخدمة محددة" },
    verify: { en: "Building momentum. 10+ reviews, SAR 1,500-3,500 earned, repeat clients present", ar: "بناء الزخم. 10+ تقييمات، 1500-3500 ريال مكسب، عملاء متكررون موجودون" }
  },
  {
    m: { en: "Month 6", ar: "الشهر 6" },
    target: { en: "Sustainable Income: 20+ projects, 50+ total reviews, Year 2 plan written, passive income started", ar: "دخل مستدام: 20+ مشاريع، 50+ تقييم إجمالي، خطة السنة 2 مكتوبة، دخل سلبي بدأ" },
    verify: { en: "Ready for scale. 20+ reviews, SAR 2,500-5,000/month earned, systems documented", ar: "جاهز للتوسع. 20+ تقييم، 2500-5000 ريال/شهر مكسب، أنظمة موثقة" }
  }
];

const incomeData = [
  { m: { en: "Month 1", ar: "الشهر 1" }, amt: "SAR 0", pct: 2 },
  { m: { en: "Month 2", ar: "الشهر 2" }, amt: "SAR 0–500", pct: 10 },
  { m: { en: "Month 3", ar: "الشهر 3" }, amt: "SAR 500–1,500", pct: 25 },
  { m: { en: "Month 4", ar: "الشهر 4" }, amt: "SAR 1,000–2,500", pct: 45 },
  { m: { en: "Month 5", ar: "الشهر 5" }, amt: "SAR 1,500–3,500", pct: 70 },
  { m: { en: "Month 6", ar: "الشهر 6" }, amt: "SAR 2,500–5,000", pct: 100 }
];


module.exports = { L, AI, T, PHILOSOPHY, PRINCIPLES, PHASE_TABLE, TIME_COMMIT, OVERVIEW, WEEKS, RES, CK, incomeData };
