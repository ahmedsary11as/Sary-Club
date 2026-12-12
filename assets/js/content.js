/* ================================================================
   SARY'S CLUB — content.js
   كل حاجة على الموقع بتتقرأ من الملف ده: النصوص (عربي/إنجليزي)،
   الباقات والأسعار، المحاور والمعايير، النماذج، الفيديوهات، بيانات اللاعب.
   عدّل من الاستوديو (studio.html) أو من هنا — ومفيش داعي تلمس أي حاجة تانية.
   ================================================================ */
window.SC = {

  meta: { version: "3.0.0", updated: "2026-12-12" },

  /* ---------------- الهوية ---------------- */
  brand: {
    name: "SARY",
    club: { ar: "ساريز كلوب", en: "SARY'S CLUB" },
    monogram: "AS",
    descriptor: "FOOTBALL COACH",
    motto: "COACH • DEVELOP • INSPIRE",
    signoff: "WORK. TRAIN. IMPROVE. REPEAT.",
    claim: { ar: "لاعب واحد. خطة واحدة.", en: "One player. One plan." },
    logo: "assets/logo-mark.svg",
    logoMark: "assets/logo-mark.svg",
    city: { ar: "الإسكندرية، مصر", en: "Alexandria, Egypt" },
    footerNote: {
      ar: "تدريب فردي مخصص لكرة القدم. كل لاعب لوحده، بخطة مكتوبة وأرقام بتتحرك كل شهر.",
      en: "Private one-on-one football training. One player at a time, with a written plan and numbers that move every month."
    }
  },

  /* ---------------- التواصل ---------------- */
  contact: {
    whatsapp: "201095090272",
    phoneTel: "+201095090272",
    phoneShow: "0109 509 0272",
    email: "",
    hours: { ar: "السبت – الخميس، من 4:00 م إلى 8:00 م", en: "Sat – Thu, 4:00 – 8:00 PM" },
    venue: { ar: "الإسكندرية", en: "Alexandria" },
    venueDetail: { ar: "", en: "" },
    instagram: "",
    tiktok: ""
  },

  /* ---------------- القائمة ---------------- */
  nav: [
    { id: "home",       href: "index.html",      label: { ar: "الرئيسية", en: "Home" } },
    { id: "programs",   href: "programs.html",   label: { ar: "البرنامج", en: "Program" } },
    { id: "packages",   href: "packages.html",   label: { ar: "الباقات", en: "Packages" } },
    { id: "evaluation", href: "evaluation.html", label: { ar: "التقييم", en: "Evaluation" } },
    { id: "templates",  href: "templates.html",  label: { ar: "النماذج", en: "Templates" } },
    { id: "portal",     href: "login.html",      label: { ar: "دخول اللاعب", en: "Player login" } },
    { id: "contact",    href: "contact.html",    label: { ar: "تواصل", en: "Contact" } }
  ],

  /* ---------------- نصوص الواجهة ---------------- */
  ui: {
    book: { ar: "احجز تقييم البداية", en: "Book the first assessment" },
    whatsapp: { ar: "واتساب", en: "WhatsApp" },
    call: { ar: "اتصل", en: "Call" },
    seePackages: { ar: "شوف الباقات", en: "See packages" },
    seeEvaluation: { ar: "إزاي بنقيّم", en: "How we evaluate" },
    print: { ar: "اطبع", en: "Print" },
    openPortal: { ar: "افتح بوابة اللاعب", en: "Open the player portal" },
    langOther: { ar: "EN", en: "ع" },
    menu: { ar: "القائمة", en: "Menu" },
    home: { ar: "الرئيسية", en: "Home" },
    studio: { ar: "الاستوديو", en: "Studio" },
    quickLinks: { ar: "الصفحات", en: "Pages" },
    contactTitle: { ar: "التواصل", en: "Contact" },
    rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
    updated: { ar: "آخر تحديث", en: "Updated" },
    perMonth: { ar: "شهريًا", en: "per month" },
    currency: { ar: "ج.م", en: "EGP" },
    sessions: { ar: "جلسة", en: "sessions" },
    included: { ar: "الباقة بتشمل", en: "What is included" },
    allPackages: { ar: "كل الباقات بتشمل", en: "Every package includes" },
    popular: { ar: "الأكثر طلبًا", en: "Most chosen" },
    choosePackage: { ar: "اطلب الباقة", en: "Request this package" },
    axis: { ar: "المحور", en: "Axis" },
    axes: { ar: "المحاور", en: "Axes" },
    criteria: { ar: "المعايير", en: "Criteria" },
    criterion: { ar: "المعيار", en: "Criterion" },
    howMeasured: { ar: "إزاي بنقيسه", en: "How it is measured" },
    score: { ar: "الدرجة", en: "Score" },
    previous: { ar: "الشهر اللي فات", en: "Last month" },
    delta: { ar: "الفرق", en: "Change" },
    coachNote: { ar: "ملاحظة المدرب", en: "Coach note" },
    nextEval: { ar: "التقييم الجاي", en: "Next evaluation" },
    level: { ar: "المستوى", en: "Level" },
    mode: { ar: "نوع التدريب", en: "Training mode" },
    duration: { ar: "المدة", en: "Duration" },
    focus: { ar: "التركيز", en: "Focus" },
    day: { ar: "اليوم", en: "Day" },
    block: { ar: "البلوك", en: "Block" },
    watch: { ar: "شوف الفيديو", en: "Watch" },
    videoSoon: { ar: "الفيديو هيتحط هنا", en: "Video goes here" },
    playerCode: { ar: "كود اللاعب", en: "Player code" },
    position: { ar: "المركز", en: "Position" },
    since: { ar: "معانا من", en: "With us since" },
    overall: { ar: "التقييم العام", en: "Overall" },
    demoNote: {
      ar: "دي نسخة تجريبية من بوابة اللاعب ببيانات نموذجية. البيانات الحقيقية بتيجي من ملف اللاعب.",
      en: "This is a demo of the player portal with sample data. Real data comes from the player's file."
    },
    formName: { ar: "اسم اللاعب", en: "Player name" },
    formAge: { ar: "السن", en: "Age" },
    formPhone: { ar: "رقم ولي الأمر", en: "Parent phone" },
    formMode: { ar: "عايز تبدأ بإيه", en: "Where do you want to start" },
    formNotes: { ar: "أي حاجة تحب تقولها", en: "Anything you want to add" },
    formSubmit: { ar: "ابعت على واتساب", en: "Send on WhatsApp" },
    formNote: {
      ar: "الطلب بيتبعتلك على واتساب جاهز — مش بنسجّل بيانات على أي سيرفر.",
      en: "The request opens in WhatsApp ready to send. Nothing is stored on a server."
    },
    selectPlaceholder: { ar: "اختر", en: "Select" }
  },

  /* ---------------- الصفحة الرئيسية ---------------- */
  home: {
    kicker: { ar: "الإسكندرية · تدريب فردي ١:١", en: "Alexandria · Private 1-on-1" },
    title1: { ar: "تدريب فردي", en: "PRIVATE" },
    title2: { ar: "لكرة القدم", en: "FOOTBALL" },
    tagline: { ar: "لاعب واحد. خطة واحدة.", en: "One player. One plan." },
    lead: {
      ar: "مش أكاديمية ومش مجموعات. كل لاعب بياخد برنامجه لوحده، مكتوب بالتفصيل على اللي ناقصه: على الملعب، في الجيم، أونلاين، أو متابعة من أي مكان — والتقييم بيوري كل معيار لوحده، مش أربع أرقام آخر الشهر.",
      en: "Not an academy, not a group session. Each player gets his own written programme, built around what he actually needs: on the pitch, in the gym, online, or remote follow-up from anywhere. The evaluation shows every single criterion, not four headline numbers at the end of the month."
    },
    chips: [
      { ar: "لاعب واحد مع المدرب", en: "One player per coach" },
      { ar: "٤ محاور · ٢٠ معيار", en: "4 axes · 20 criteria" },
      { ar: "تقرير مكتوب كل ٤ أسابيع", en: "Written report every 4 weeks" }
    ],
    stats: [
      { value: "1:1", name: { ar: "لكل لاعب", en: "per player" }, sub: { ar: "مفيش مشاركة في الجلسة", en: "no shared session time" } },
      { value: "4", name: { ar: "أوضاع تدريب", en: "training modes" }, sub: { ar: "ملعب · جيم · أونلاين · متابعة", en: "pitch · gym · online · remote" } },
      { value: "20", name: { ar: "معيار تقييم", en: "evaluation criteria" }, sub: { ar: "درجة وملاحظة لكل واحد", en: "a score and a note on each" } },
      { value: "4", name: { ar: "أسابيع", en: "weeks" }, sub: { ar: "بلوك تدريبي وتقرير بعده", en: "per block, then a report" } }
    ],
    compareTitle: { ar: "الفرق بين الأكاديمية والتدريب الفردي", en: "Academy vs private training" },
    compareLead: {
      ar: "ده اللي بيميّز الشغل هنا، وليه كل لاعب بيمشي بسرعة مختلفة.",
      en: "This is what changes here, and why every player moves at a different speed."
    },
    compare: {
      academy: {
        label: { ar: "الأكاديمية", en: "Academy" },
        items: [
          { ar: "مجموعة كبيرة، نفس التمرين للكل", en: "Large group, the same drill for everyone" },
          { ar: "التقييم ٤ أرقام في آخر الشهر", en: "Four numbers at the end of the month" },
          { ar: "مواعيد ثابتة، مفيش مرونة", en: "Fixed times, no flexibility" },
          { ar: "تقدمك مربوط بجدول المجموعة", en: "Your progress follows the group's schedule" },
          { ar: "المدرب مقسّم بين ٢٠ لاعب", en: "The coach is split across 20 players" }
        ]
      },
      private: {
        label: { ar: "SARY'S CLUB", en: "SARY'S CLUB" },
        items: [
          { ar: "لاعب واحد مع المدرب، خطة مكتوبة له", en: "One player with the coach, on a written plan" },
          { ar: "تقييم مفصّل: ٤ محاور و٢٠ معيار", en: "Detailed evaluation: 4 axes, 20 criteria" },
          { ar: "ملعب أو جيم أو أونلاين أو متابعة", en: "Pitch, gym, online or remote follow-up" },
          { ar: "الخطة بتتعدّل كل ٤ أسابيع على أرقامك", en: "The plan is rebuilt every 4 weeks on your numbers" },
          { ar: "قرار التدريب بيتاخد في الجلسة نفسها", en: "Coaching decisions happen inside the session" }
        ]
      }
    },
    modesTitle: { ar: "٤ طرق للتدريب — تختار اللي يناسبك", en: "Four ways to train — pick what fits" },
    modesLead: {
      ar: "نفس المنهج، لكن التنفيذ بيتغيّر حسب مكانك ووقتك. وتقدر تخلط بينهم في نفس الباقة.",
      en: "Same method, different delivery. You can mix modes inside the same package."
    },
    howTitle: { ar: "إزاي بتشتغل من أول يوم", en: "How it works from day one" },
    howLead: {
      ar: "خمس خطوات واضحة، وكل خطوة ليها مخرَج مكتوب تشوفه.",
      en: "Five clear steps, and each one leaves you something written."
    },
    evalTitle: { ar: "التقييم مش ٤ أرقام", en: "The evaluation is not four numbers" },
    evalLead: {
      ar: "كل محور متقسّم لمعايير، وكل معيار ليه درجة من ١ لـ٥ وملاحظة مكتوبة وإزاي اتقاس. اللاعب يشوف كل حاجة، ويعرف بالظبط هو ناقص في إيه.",
      en: "Every axis is broken into criteria. Each criterion gets a 1–5 score, a written note and how it was measured. The player sees all of it and knows exactly what is missing."
    },
    portalTitle: { ar: "بوابة اللاعب", en: "The player portal" },
    portalLead: {
      ar: "اللاعب بيدخل بكوده ويشوف تقييمه الشهري، الفرق عن الشهر اللي فات، خطته، ومواعيده — نفس البيانات اللي في التقرير الورقي، بس على الموبايل.",
      en: "The player signs in with his code and sees his monthly evaluation, the change since last month, his plan and his session times — the same data as the printed report, on his phone."
    },
    ctaTitle: { ar: "ابدأ بتقييم البداية", en: "Start with the first assessment" },
    ctaLead: {
      ar: "٩٠ دقيقة: اختبارات، فيديو، وقراءة للمركز. تخرج منها بخطة مكتوبة لأول ٤ أسابيع وبتقرير تقييم كامل.",
      en: "90 minutes: tests, video and a positional read. You leave with a written plan for the first 4 weeks and a full evaluation report."
    }
  },

  /* ---------------- البرنامج ---------------- */
  programs: {
    kicker: { ar: "البرنامج", en: "The programme" },
    title: { ar: "برنامج واحد، بيتكتب ليك", en: "One programme, written for you" },
    lead: {
      ar: "مفيش تمرين جاهز بيتكرر. المدرب بيبني البلوك التدريبي من نتيجة التقييم: الأولوية للمعيار الأضعف، وبعدها اللي بعده. والنتيجة بتتراجع كل ٤ أسابيع.",
      en: "No template gets repeated. The coach builds each block from the evaluation: the weakest criterion comes first, then the next one. The result is reviewed every 4 weeks."
    },
    modes: [
      {
        id: "pitch",
        name: { ar: "على الملعب", en: "On the pitch" },
        tag: { ar: "PITCH", en: "PITCH" },
        desc: {
          ar: "جلسة فردية على الملعب: تحكم، تمرير، تسديد، وتمركز — كل تمرين متقاس ومتسجّل.",
          en: "A one-on-one pitch session: control, passing, finishing and positioning — every drill measured and logged."
        },
        length: { ar: "٦٠–٧٥ دقيقة", en: "60–75 min" },
        best: { ar: "للمعايير الفنية والتكتيكية", en: "For technical and tactical criteria" },
        includes: [
          { ar: "إحماء متحرك ١٠ دقايق", en: "10-minute movement warm-up" },
          { ar: "بلوك فني على المعيار الأضعف", en: "Technical block on the weakest criterion" },
          { ar: "لعب موجّه بقرارات محددة", en: "Guided play with specific decisions" },
          { ar: "تصوير المقاطع المهمة للمراجعة", en: "Video of the key moments for review" }
        ]
      },
      {
        id: "gym",
        name: { ar: "في الجيم", en: "In the gym" },
        tag: { ar: "GYM", en: "GYM" },
        desc: {
          ar: "قوة وسرعة ومرونة ووقاية من الإصابة، ببرنامج أوزان بيتغيّر كل بلوك حسب أرقام الاختبارات.",
          en: "Strength, speed, mobility and injury prevention, with a lifting plan that changes each block based on test numbers."
        },
        length: { ar: "٤٥–٦٠ دقيقة", en: "45–60 min" },
        best: { ar: "للمعايير البدنية", en: "For physical criteria" },
        includes: [
          { ar: "تسخين وحركة مفصلية", en: "Warm-up and joint mobility" },
          { ar: "قوة أساسية (قرفصاء، دفع، سحب)", en: "Base strength (squat, push, pull)" },
          { ar: "قفزات وسرعة قصيرة", en: "Jumps and short accelerations" },
          { ar: "تمارين وقاية للكاحل والركبة", en: "Ankle and knee prevention work" }
        ]
      },
      {
        id: "online",
        name: { ar: "أونلاين", en: "Online" },
        tag: { ar: "ONLINE", en: "ONLINE" },
        desc: {
          ar: "جلسة لايف بالكاميرا، المدرب بيصحّح الحركة لحظة بلحظة. محتاج مساحة ٥×٥ متر وكورة.",
          en: "A live camera session with the coach correcting movement in real time. Needs a 5×5 m space and a ball."
        },
        length: { ar: "٤٥ دقيقة", en: "45 min" },
        best: { ar: "لما الملعب بعيد أو الوقت ضيق", en: "When the pitch is far or time is tight" },
        includes: [
          { ar: "تمرين فني بمساحة صغيرة", en: "Technical work in a small space" },
          { ar: "تصحيح فوري بالكاميرا", en: "Live correction over camera" },
          { ar: "واجب أسبوعي مكتوب", en: "A written weekly task" },
          { ar: "مراجعة فيديو للاعب", en: "Review of the player's own video" }
        ]
      },
      {
        id: "remote",
        name: { ar: "متابعة من أي مكان", en: "Remote follow-up" },
        tag: { ar: "REMOTE", en: "REMOTE" },
        desc: {
          ar: "من غير موعد ثابت: برنامج مكتوب على التليفون، اللاعب بينفّذ ويبعت فيديو، والمدرب بيرد بملاحظات وبيعدّل.",
          en: "No fixed appointment: a written programme on the phone, the player films and sends, the coach replies with notes and adjusts."
        },
        length: { ar: "متابعة أسبوعية", en: "Weekly check-in" },
        best: { ar: "للمحترفين والمسافرين", en: "For players travelling or already in a club" },
        includes: [
          { ar: "برنامج أسبوعي مكتوب", en: "A written weekly programme" },
          { ar: "مراجعة فيديو بالتعليق", en: "Video review with comments" },
          { ar: "مكالمة ٢٠ دقيقة كل أسبوع", en: "A 20-minute call each week" },
          { ar: "تقرير شهري كامل", en: "The full monthly report" }
        ]
      }
    ],
    steps: [
      {
        n: "01",
        title: { ar: "تقييم البداية", en: "First assessment" },
        body: {
          ar: "٩٠ دقيقة: اختبارات فنية وبدنية، فيديو، وقراءة للمركز. النتيجة تقرير كامل ب٢٠ معيار.",
          en: "90 minutes: technical and physical tests, video, and a positional read. The result is a full 20-criterion report."
        },
        out: { ar: "تقرير تقييم البداية", en: "Baseline report" }
      },
      {
        n: "02",
        title: { ar: "خطة مكتوبة", en: "A written plan" },
        body: {
          ar: "المدرب بيحوّل التقرير لبلوك ٤ أسابيع: أولويات، تمارين، عدد جلسات، وأرقام مستهدفة.",
          en: "The coach turns the report into a 4-week block: priorities, drills, session count and target numbers."
        },
        out: { ar: "برنامج ٤ أسابيع", en: "4-week programme" }
      },
      {
        n: "03",
        title: { ar: "التنفيذ", en: "Delivery" },
        body: {
          ar: "الجلسات بأي وضع اخترته، وكل جلسة بتتسجّل: إيه اللي اتعمل، وإيه اللي اتقاس.",
          en: "Sessions in whichever mode you chose, each one logged: what was done and what was measured."
        },
        out: { ar: "سجل جلسات", en: "Session log" }
      },
      {
        n: "04",
        title: { ar: "التقرير المفصّل", en: "The detailed report" },
        body: {
          ar: "كل ٤ أسابيع: درجة لكل معيار، مقارنة بالشهر اللي فات، ملاحظة مكتوبة، وفيديو للنقاط المهمة.",
          en: "Every 4 weeks: a score per criterion, the comparison with last month, a written note, and video of the key points."
        },
        out: { ar: "تقرير + بوابة اللاعب", en: "Report + player portal" }
      },
      {
        n: "05",
        title: { ar: "تعديل الخطة", en: "Rebuild the plan" },
        body: {
          ar: "الأولوية بتتغيّر على الأرقام الجديدة. اللي اتحسن بيقلّ وزنه في البلوك الجاي، واللي واقف بياخد وقت أكبر.",
          en: "Priorities change with the new numbers. What improved gets less weight next block; what stalled gets more time."
        },
        out: { ar: "بلوك جديد", en: "New block" }
      }
    ],
    levels: {
      title: { ar: "المستويات", en: "Levels" },
      lead: {
        ar: "نفس المحاور الأربعة لكل الأعمار، اللي بيتغيّر هو صعوبة التمرين والأرقام المستهدفة.",
        en: "The same four axes for every age; what changes is drill difficulty and the target numbers."
      },
      items: [
        { name: { ar: "تأسيس", en: "Foundation" }, ages: "U9–U11", focus: { ar: "التحكم الأول، التوافق، حب الكورة", en: "First touch, coordination, love of the ball" } },
        { name: { ar: "تطوير", en: "Development" }, ages: "U12–U14", focus: { ar: "القدمين الاتنين، القرار تحت ضغط", en: "Both feet, decisions under pressure" } },
        { name: { ar: "أداء", en: "Performance" }, ages: "U15–U18", focus: { ar: "المركز، السرعة، التكتيك الفردي", en: "Position, speed, individual tactics" } },
        { name: { ar: "كبار", en: "Senior" }, ages: "18+", focus: { ar: "الجاهزية للمباريات والاحتراف", en: "Match readiness and the professional step" } }
      ]
    },
    faq: [
      { q: { ar: "ينفع أبدأ من غير تقييم؟", en: "Can I start without the assessment?" },
        a: { ar: "لأ. التقييم هو اللي بيحدد البلوك الأول — من غيره هنكون بنخمّن.", en: "No. The assessment is what sets the first block. Without it we are guessing." } },
      { q: { ar: "أقدر أغيّر الوضع من ملعب لأونلاين؟", en: "Can I switch from pitch to online?" },
        a: { ar: "أيوه، وسط الباقة. الجلسة بتتسجّل بنفس الطريقة والتقييم بيتبني على المجموع.", en: "Yes, inside the package. Sessions are logged the same way and the evaluation builds on the total." } },
      { q: { ar: "السن الأدنى؟", en: "Youngest age?" },
        a: { ar: "من ٨ سنين، بشرط اللاعب يقدر يركّز ٤٥ دقيقة.", en: "From 8, as long as the player can hold focus for 45 minutes." } },
      { q: { ar: "بتدرّب بنات؟", en: "Do you coach girls?" },
        a: { ar: "أيوه، نفس البرنامج ونفس التقييم.", en: "Yes. Same programme, same evaluation." } }
    ]
  },

  /* ---------------- الباقات ---------------- */
  packages: {
    kicker: { ar: "الباقات", en: "Packages" },
    title: { ar: "أسعار واضحة، من غير مفاجآت", en: "Clear prices, no surprises" },
    lead: {
      ar: "كل باقة شهرية وفيها تقييم مكتوب. الفرق بينهم في عدد الجلسات وعدد أوضاع التدريب والمتابعة.",
      en: "Every package is monthly and includes a written evaluation. What differs is the number of sessions, the modes, and the follow-up."
    },
    items: [
      {
        id: "gold", name: "GOLD", price: 3500, sessions: 12, modes: 4, featured: true,
        badge: { ar: "الأكثر شمولًا", en: "Most complete" },
        summary: { ar: "١٢ جلسة في الشهر، كل الأوضاع، تغذية ومراجعة فيديو وتقرير مفصّل.", en: "12 sessions a month, every mode, nutrition, video review and the full report." },
        includes: [
          { ar: "١٢ جلسة فردية (٣ في الأسبوع)", en: "12 private sessions (3 per week)" },
          { ar: "التقييم المفصّل ٢٠ معيار كل ٤ أسابيع", en: "The full 20-criterion evaluation every 4 weeks" },
          { ar: "خطة تغذية فردية ومتابعة الوزن", en: "An individual nutrition plan and weight tracking" },
          { ar: "مراجعة فيديو فردية كل شهر", en: "An individual video review each month" },
          { ar: "متابعة أسبوعية على واتساب", en: "Weekly follow-up on WhatsApp" },
          { ar: "أولوية في مواعيد التقييم", en: "Priority on assessment slots" }
        ]
      },
      {
        id: "silver", name: "SILVER", price: 3000, sessions: 12, modes: 2, featured: false,
        badge: null,
        summary: { ar: "١٢ جلسة، وضعين تدريب، مراجعة فيديو شهرية.", en: "12 sessions, two modes, a monthly video review." },
        includes: [
          { ar: "١٢ جلسة فردية (٣ في الأسبوع)", en: "12 private sessions (3 per week)" },
          { ar: "التقييم المفصّل ٢٠ معيار", en: "The full 20-criterion evaluation" },
          { ar: "خطة تغذية أساسية", en: "A basic nutrition plan" },
          { ar: "مراجعة فيديو فردية كل شهر", en: "An individual video review each month" }
        ]
      },
      {
        id: "bronze", name: "BRONZE", price: 2500, sessions: 8, modes: 2, featured: false,
        badge: null,
        summary: { ar: "٨ جلسات في الشهر، مناسب كبداية منتظمة.", en: "8 sessions a month, a steady start." },
        includes: [
          { ar: "٨ جلسات فردية (٢ في الأسبوع)", en: "8 private sessions (2 per week)" },
          { ar: "التقييم المفصّل ٢٠ معيار", en: "The full 20-criterion evaluation" },
          { ar: "خطة تغذية أساسية", en: "A basic nutrition plan" },
          { ar: "متابعة أسبوعية على واتساب", en: "Weekly follow-up on WhatsApp" }
        ]
      },
      {
        id: "stander", name: "STANDARD", price: 2000, sessions: 8, modes: 1, featured: false,
        badge: null,
        summary: { ar: "٨ جلسات على الملعب، وتقرير التقييم.", en: "8 pitch sessions and the evaluation report." },
        includes: [
          { ar: "٨ جلسات فردية على الملعب", en: "8 private pitch sessions" },
          { ar: "التقييم المفصّل ٢٠ معيار", en: "The full 20-criterion evaluation" },
          { ar: "متابعة الحضور والالتزام", en: "Attendance and commitment tracking" }
        ]
      }
    ],
    common: [
      { ar: "تقييم مكتوب في ٢٠ معيار كل ٤ أسابيع", en: "A written 20-criterion evaluation every 4 weeks" },
      { ar: "برنامج مكتوب لكل بلوك تدريبي", en: "A written programme for every training block" },
      { ar: "إحماء منظم ووقاية من الإصابة في كل جلسة", en: "A structured warm-up and injury prevention in every session" },
      { ar: "تواصل مباشر مع المدرب على واتساب", en: "Direct WhatsApp line to the coach" },
      { ar: "بوابة اللاعب على الموبايل", en: "The player portal on the phone" }
    ],
    note: {
      ar: "الأسعار شهرية وتتحصّل أول كل شهر. الدفع كاش أو تحويل. مفيش رسوم تسجيل، ولو الجلسات الملغية بموعد مسبق بتتعوّض في نفس الشهر.",
      en: "Prices are monthly and collected at the start of each month. Cash or transfer. No joining fee, and sessions cancelled in advance are made up inside the same month."
    },
    addons: {
      title: { ar: "إضافات", en: "Add-ons" },
      items: [
        { name: { ar: "تقرير تقييم إضافي", en: "Extra evaluation report" }, price: 400, note: { ar: "لما تحتاج قراءة جديدة قبل مباراة", en: "When you need a fresh read before a match" } },
        { name: { ar: "تحليل مباراة كاملة", en: "Full match analysis" }, price: 500, note: { ar: "فيديو مباراة + تقرير مكتوب", en: "Match video plus a written report" } },
        { name: { ar: "جلسة فردية إضافية", en: "Extra private session" }, price: 350, note: { ar: "ملعب أو جيم", en: "Pitch or gym" } }
      ]
    },
    faq: [
      { q: { ar: "في جلسة تجريبية؟", en: "Is there a trial session?" },
        a: { ar: "في جلسة تعريفية ٣٠ دقيقة قبل الاشتراك، من غير فلوس.", en: "There is a free 30-minute intro session before you subscribe." } },
      { q: { ar: "لو غبت؟", en: "What if I miss a session?" },
        a: { ar: "الجلسة الملغية بموعد مسبق ٢٤ ساعة بتتعوّض داخل نفس الشهر.", en: "A session cancelled 24 hours ahead is made up inside the same month." } },
      { q: { ar: "الدفع إزاي؟", en: "How do I pay?" },
        a: { ar: "كاش أو تحويل بنكي أول كل شهر. مفيش التزام أكتر من شهر.", en: "Cash or bank transfer at the start of the month. No commitment beyond a month." } }
    ]
  },

  /* ---------------- التقييم ---------------- */
  evaluation: {
    kicker: { ar: "التقييم", en: "Evaluation" },
    title: { ar: "٤ محاور، ٢٠ معيار، درجة وملاحظة لكل واحد", en: "4 axes, 20 criteria, a score and a note on each" },
    lead: {
      ar: "التقرير مش أربع أرقام. كل محور متقسّم لخمسة معايير، وكل معيار ليه اختبار أو ملاحظة مكتوبة، ودرجة من ١ لـ٥. اللاعب بيشوف كل معيار لوحده ويعرف هو واقف فين بالظبط، وإيه اللي في الخطة الشهر الجاي.",
      en: "The report is not four numbers. Each axis splits into five criteria, each with a test or a written observation and a 1–5 score. The player sees every criterion on its own, knows exactly where he stands, and what the next plan targets."
    },
    scaleTitle: { ar: "سلّم الدرجات", en: "The scoring scale" },
    scale: [
      { n: "1", label: { ar: "ضعيف جدًا", en: "Very weak" }, desc: { ar: "المهارة مش موجودة أو بتنهار تحت أي ضغط", en: "Not there yet, or it breaks under any pressure" } },
      { n: "2", label: { ar: "تحت المستوى", en: "Below level" }, desc: { ar: "بتظهر أحيانًا، ومحتاجة تكرار كبير", en: "Shows sometimes, needs heavy repetition" } },
      { n: "3", label: { ar: "في المستوى", en: "At level" }, desc: { ar: "بتتنفّذ في التدريب، وبتقل تحت الضغط", en: "Done in training, drops under pressure" } },
      { n: "4", label: { ar: "فوق المستوى", en: "Above level" }, desc: { ar: "ثابتة في التدريب وبتظهر في المباراة", en: "Stable in training and shows in matches" } },
      { n: "5", label: { ar: "جاهز للمنافسة", en: "Competition ready" }, desc: { ar: "بتتنفّذ تحت ضغط المباراة من غير تفكير", en: "Executed under match pressure without thinking" } }
    ],
    axes: [
      {
        id: "technical", en: "TECHNICAL", ar: "فني", weight: "٣٠٪",
        summary: { ar: "التعامل مع الكورة نفسه: أول لمسة، التمرير، التسديد، واللعب بالقدمين.", en: "What he does with the ball: first touch, passing, finishing and both feet." },
        how: { ar: "اختبارات ثابتة كل ٤ أسابيع + فيديو للجلسة، ونفس الاختبار بيتكرر بنفس المسافات.", en: "Fixed tests every 4 weeks plus session video, with the same distances repeated each time." },
        criteria: [
          { id: "t1", en: "First touch", ar: "اللمسة الأولى", how: { ar: "٢٠ كرة متتالية من مسافة ١٠ متر، والكورة لازم توقف في مساحة ١×١ متر.", en: "20 consecutive balls from 10 m, with the ball settling inside a 1×1 m box." } },
          { id: "t2", en: "Passing", ar: "التمرير", how: { ar: "١٥ تمريرة بالقدم القوية و١٥ بالضعيفة على هدف ١ متر من ١٢ متر.", en: "15 passes with the strong foot and 15 with the weak foot into a 1 m target from 12 m." } },
          { id: "t3", en: "Ball control under pressure", ar: "التحكم تحت الضغط", how: { ar: "دقيقة كاملة في مساحة ٥×٥ مع مدافع، وعدد مرات فقدان الكورة.", en: "One full minute in a 5×5 m area with a defender, counting losses." } },
          { id: "t4", en: "Finishing", ar: "الإنهاء", how: { ar: "١٠ تسديدات من ١٢ متر: ٥ بالقدم القوية و٥ بالضعيفة، والهدف مقسوم ٤ أركان.", en: "10 shots from 12 m: 5 strong foot, 5 weak, target split into four corners." } },
          { id: "t5", en: "Weak foot", ar: "القدم الضعيفة", how: { ar: "نسبة استخدام القدم الضعيفة في التمرير والتسديد، ومن فيديو المباراة.", en: "Share of passes and shots taken with the weak foot, from match video." } }
        ]
      },
      {
        id: "physical", en: "PHYSICAL", ar: "بدني", weight: "٢٥٪",
        summary: { ar: "السرعة والتحمل والقوة والرشاقة، والوقاية من الإصابة.", en: "Speed, endurance, strength, agility and staying injury free." },
        how: { ar: "اختبارات مقاسة بالأرقام كل ٤ أسابيع، وبتتسجل في نفس الجدول للمقارنة.", en: "Measured tests every 4 weeks, logged in the same table so months can be compared." },
        criteria: [
          { id: "p1", en: "Acceleration", ar: "الانطلاقة", how: { ar: "٥ متر و١٠ متر من وقوف، أفضل من محاولتين.", en: "5 m and 10 m from standing, best of two." } },
          { id: "p2", en: "Top speed", ar: "السرعة القصوى", how: { ar: "٣٠ متر سرعة قصوى، بالثانية.", en: "30 m flying sprint, in seconds." } },
          { id: "p3", en: "Endurance", ar: "التحمل", how: { ar: "اختبار ٦ دقايق جري متقطع، والمسافة الإجمالية.", en: "A 6-minute intermittent run, total distance." } },
          { id: "p4", en: "Strength", ar: "القوة", how: { ar: "قفزة عمودية + أقصى تكرار قرفصاء بوزن الجسم في ٦٠ ثانية.", en: "Vertical jump plus max bodyweight squats in 60 seconds." } },
          { id: "p5", en: "Mobility & injury risk", ar: "المرونة وخطر الإصابة", how: { ar: "فحص حركة الكاحل والركبة والورك، وتسجيل أي شكوى متكررة.", en: "Ankle, knee and hip movement screen, plus any recurring complaint." } }
        ]
      },
      {
        id: "tactical", en: "TACTICAL", ar: "تكتيكي", weight: "٢٥٪",
        summary: { ar: "التمركز بدون كرة، قراءة اللعب، والقرار في الوقت الصح.", en: "Positioning off the ball, reading the game, and the right decision at the right time." },
        how: { ar: "مقاطع فيديو من اللعب الموجّه والمباريات + سجل قرارات لكل شوط.", en: "Video from guided play and matches, with a decision log for each period." },
        criteria: [
          { id: "k1", en: "Positioning off the ball", ar: "التمركز بدون كرة", how: { ar: "عدد مرات الاستلام في مساحة مفيدة من فيديو ٢٠ دقيقة لعب.", en: "Receipts in useful space, counted from 20 minutes of match video." } },
          { id: "k2", en: "Scanning", ar: "المسح البصري", how: { ar: "عدد مرات النظر حوله قبل الاستلام في مقطع ٥ دقايق.", en: "Looks over the shoulder before receiving, counted in a 5-minute clip." } },
          { id: "k3", en: "Decision making", ar: "اتخاذ القرار", how: { ar: "قرارات صح من إجمالي القرارات في اللعب الموجّه (نسبة مئوية).", en: "Correct decisions out of total decisions in guided play, as a percentage." } },
          { id: "k4", en: "Transitions", ar: "التحول", how: { ar: "سرعة الرجوع للدفاع والتقدم للهجوم بعد فقدان أو استرجاع الكورة.", en: "How fast he recovers or attacks after losing or winning the ball." } },
          { id: "k5", en: "Defensive work", ar: "العمل الدفاعي", how: { ar: "الضغط، التغطية، والوقوف الصح في الكتلة، من فيديو المباراة.", en: "Pressing, cover and shape inside the block, from match video." } }
        ]
      },
      {
        id: "psychological", en: "PSYCHOLOGICAL", ar: "نفسي", weight: "٢٠٪",
        summary: { ar: "الالتزام، الاستجابة للتصحيح، التحكم في الانفعال، والروح التنافسية.", en: "Commitment, response to correction, emotional control and competitiveness." },
        how: { ar: "ملاحظة المدرب بعد كل جلسة + سجل الحضور + استبيان قصير مع اللاعب كل شهر.", en: "A coach note after every session, the attendance log, and a short monthly player questionnaire." },
        criteria: [
          { id: "s1", en: "Commitment", ar: "الالتزام", how: { ar: "نسبة الحضور والوصول في الوقت من سجل الجلسات.", en: "Attendance and on-time arrival, from the session log." } },
          { id: "s2", en: "Response to correction", ar: "الاستجابة للتصحيح", how: { ar: "هل التصحيح اتنفّذ في المحاولة اللي بعدها؟ سجل بعد كل جلسة.", en: "Is the correction applied on the very next attempt? Logged after each session." } },
          { id: "s3", en: "Emotional control", ar: "التحكم في الانفعال", how: { ar: "ردّ الفعل بعد الغلط أو الخسارة، وعدد مرات الانفجار في الجلسة.", en: "Reaction after a mistake or a loss, and the number of blow-ups in a session." } },
          { id: "s4", en: "Competitiveness", ar: "الروح التنافسية", how: { ar: "شدة الأداء في آخر ١٠ دقايق من الجلسة وفي التمارين التنافسية.", en: "Output in the last 10 minutes of a session and in competitive drills." } },
          { id: "s5", en: "Focus & resilience", ar: "التركيز والصمود", how: { ar: "ثبات مستوى التركيز بعد الخطأ، ومقدرته يكمل بعد جلسة صعبة.", en: "Focus after an error, and the ability to keep going after a hard session." } }
        ]
      }
    ],
    reportTitle: { ar: "شكل التقرير اللي بيوصل للاعب", en: "What the player actually receives" },
    reportLead: {
      ar: "تقرير مكتوب + نسخة على بوابة اللاعب. فيه الدرجة، مقارنة بالشهر اللي فات، ملاحظة المدرب، وفيديو للنقاط المهمة.",
      en: "A written report plus a copy in the player portal: the score, the comparison with last month, the coach note, and video of the key points."
    },
    reportPoints: [
      { ar: "درجة لكل معيار من الـ٢٠، مش متوسط عام بس", en: "A score on each of the 20 criteria, not just one average" },
      { ar: "الفرق عن الشهر اللي فات لكل محور", en: "The change since last month, per axis" },
      { ar: "ملاحظة مكتوبة: إيه اللي اتحسن وإيه اللي واقف", en: "A written note: what improved and what stalled" },
      { ar: "أولوية البلوك الجاي والأرقام المستهدفة", en: "The next block's priority and the target numbers" },
      { ar: "مقاطع فيديو للنقاط اللي اتكلمنا فيها", en: "Video clips of the points discussed" }
    ],
    sheetTitle: { ar: "نموذج التقييم المطبوع", en: "The printed evaluation sheet" },
    sheetLead: {
      ar: "نفس التقرير بينفع يتطبع للتوقيع عليه أو يتسلّم لولي الأمر. من صفحة النماذج تقدر تطبع نسخة فاضية.",
      en: "The same report can be printed to sign or hand to a parent. The templates page prints a blank copy."
    }
  },

  /* ---------------- النماذج ---------------- */
  templates: {
    kicker: { ar: "النماذج", en: "Templates" },
    title: { ar: "نماذج جاهزة للتدريب والتقييم", en: "Ready training and evaluation templates" },
    lead: {
      ar: "دي النماذج اللي بيتبني عليها الشغل. المدرب بياخد النموذج ويعدّله على اللاعب — مش بيبدأ من ورقة فاضية.",
      en: "These are the templates the work is built on. The coach takes one and adapts it to the player instead of starting from a blank page."
    },
    programTitle: { ar: "نماذج البرامج التدريبية", en: "Training programme templates" },
    programLead: {
      ar: "بلوك ٤ أسابيع لكل مستوى: ٤ أيام شغل + يوم مراجعة. الأرقام المستهدفة بتتغير حسب نتيجة التقييم.",
      en: "A 4-week block per level: four working days plus a review day. Target numbers change with the evaluation result."
    },
    programs: [
      {
        id: "foundation", level: { ar: "تأسيس", en: "Foundation" }, ages: "U9–U11", weeks: 4,
        goal: { ar: "أول لمسة وحب الكورة: التحكم والتوافق قبل أي حاجة تكتيكية.", en: "First touch and love of the ball: control and coordination before anything tactical." },
        week: [
          { day: { ar: "السبت", en: "Sat" }, focus: { ar: "ملعب — تحكم", en: "Pitch — control" }, blocks: [{ ar: "إحماء بالكورة ١٠د", en: "Ball warm-up 10m" }, { ar: "لمسة أولى في مساحة صغيرة", en: "First touch in a small area" }, { ar: "لعبة ٣×٣", en: "3v3 game" }] },
          { day: { ar: "الاثنين", en: "Mon" }, focus: { ar: "جيم — حركة", en: "Gym — movement" }, blocks: [{ ar: "توافق وسلّم", en: "Coordination and ladder" }, { ar: "قفزات خفيفة", en: "Light jumps" }, { ar: "مرونة كاحل", en: "Ankle mobility" }] },
          { day: { ar: "الأربعاء", en: "Wed" }, focus: { ar: "ملعب — تمرير", en: "Pitch — passing" }, blocks: [{ ar: "تمرير بالقدمين", en: "Passing both feet" }, { ar: "استلام وفتح الجسم", en: "Receive and open up" }, { ar: "لعبة ٤×٤", en: "4v4 game" }] },
          { day: { ar: "الخميس", en: "Thu" }, focus: { ar: "أونلاين — واجب", en: "Online — homework" }, blocks: [{ ar: "جلسة ٤٥د", en: "45m session" }, { ar: "تصحيح بالكاميرا", en: "Camera correction" }] },
          { day: { ar: "الجمعة", en: "Fri" }, focus: { ar: "مراجعة", en: "Review" }, blocks: [{ ar: "فيديو ١٠د", en: "10m video review" }, { ar: "ملاحظة للأهل", en: "Note to parents" }] }
        ],
        notes: [
          { ar: "الجلسة مش أطول من ٦٠ دقيقة، والكورة موجودة في كل تمرين.", en: "No session longer than 60 minutes, and a ball in every drill." },
          { ar: "التركيز على قدم واحدة جديدة كل أسبوعين، مش الاتنين مع بعض.", en: "One new foot every two weeks, not both at once." }
        ]
      },
      {
        id: "development", level: { ar: "تطوير", en: "Development" }, ages: "U12–U14", weeks: 4,
        goal: { ar: "القدمين الاتنين والقرار تحت ضغط، مع بناء بدني أول.", en: "Both feet and decisions under pressure, with the first real physical base." },
        week: [
          { day: { ar: "السبت", en: "Sat" }, focus: { ar: "ملعب — فني", en: "Pitch — technical" }, blocks: [{ ar: "٢٠ لمسة أولى", en: "20 first touches" }, { ar: "تمرير بالضعيفة", en: "Weak-foot passing" }, { ar: "إنهاء بعد مجهود", en: "Finishing after effort" }] },
          { day: { ar: "الأحد", en: "Sun" }, focus: { ar: "جيم — قوة", en: "Gym — strength" }, blocks: [{ ar: "قرفصاء ودفع", en: "Squat and push" }, { ar: "قفزة عمودية", en: "Vertical jump" }, { ar: "وقاية ركبة", en: "Knee prevention" }] },
          { day: { ar: "الثلاثاء", en: "Tue" }, focus: { ar: "ملعب — تكتيك", en: "Pitch — tactical" }, blocks: [{ ar: "استلام في مساحة مفيدة", en: "Receive in useful space" }, { ar: "مسح بصري قبل الاستلام", en: "Scan before receiving" }, { ar: "لعب موجّه بقرارات", en: "Guided play with decisions" }] },
          { day: { ar: "الخميس", en: "Thu" }, focus: { ar: "أونلاين/متابعة", en: "Online / remote" }, blocks: [{ ar: "مراجعة فيديو اللاعب", en: "Player video review" }, { ar: "واجب أسبوعي", en: "Weekly task" }] },
          { day: { ar: "الجمعة", en: "Fri" }, focus: { ar: "مراجعة", en: "Review" }, blocks: [{ ar: "أرقام الأسبوع", en: "Week numbers" }, { ar: "تعديل الأولوية", en: "Priority adjustment" }] }
        ],
        notes: [
          { ar: "أي معيار تحت ٣ بياخد بلوك كامل لوحده.", en: "Any criterion under 3 gets a whole block on its own." },
          { ar: "اختبار السرعة والتحمل كل أسبوعين، مش كل شهر.", en: "Speed and endurance tested every two weeks, not monthly." }
        ]
      },
      {
        id: "performance", level: { ar: "أداء", en: "Performance" }, ages: "U15–U18", weeks: 4,
        goal: { ar: "الجاهزية للمباراة: مركز متخصص، سرعة، وقرارات تحت ضغط حقيقي.", en: "Match readiness: a specialist position, speed, and decisions under real pressure." },
        week: [
          { day: { ar: "السبت", en: "Sat" }, focus: { ar: "ملعب — مركز", en: "Pitch — position" }, blocks: [{ ar: "تمرين خاص بالمركز", en: "Position-specific work" }, { ar: "قرارات تحت ضغط", en: "Decisions under pressure" }] },
          { day: { ar: "الأحد", en: "Sun" }, focus: { ar: "جيم — قوة/سرعة", en: "Gym — strength/speed" }, blocks: [{ ar: "قوة أساسية", en: "Base strength" }, { ar: "سرعات قصيرة", en: "Short accelerations" }] },
          { day: { ar: "الثلاثاء", en: "Tue" }, focus: { ar: "ملعب — إنهاء", en: "Pitch — finishing" }, blocks: [{ ar: "إنهاء من الحركة", en: "Finishing in movement" }, { ar: "كرات عرضية", en: "Crosses and deliveries" }] },
          { day: { ar: "الخميس", en: "Thu" }, focus: { ar: "أونلاين — تحليل", en: "Online — analysis" }, blocks: [{ ar: "تحليل مباراة", en: "Match analysis" }, { ar: "خطة المباراة الجاية", en: "Next match plan" }] },
          { day: { ar: "الجمعة", en: "Fri" }, focus: { ar: "مراجعة", en: "Review" }, blocks: [{ ar: "أرقام + فيديو", en: "Numbers and video" }, { ar: "تقرير", en: "Report" }] }
        ],
        notes: [
          { ar: "كل أسبوع فيه تحميل وتبريد واضح — مفيش أسبوع كله شدة.", en: "Every week has a clear load and deload; no week is all intensity." },
          { ar: "لو اللاعب بيلعب مباراة رسمية، البلوك بيتقلّل مش بيتزوّد.", en: "If the player has an official match, the block shrinks, it does not grow." }
        ]
      },
      {
        id: "senior", level: { ar: "كبار", en: "Senior" }, ages: "18+", weeks: 4,
        goal: { ar: "الاحتراف: الحفاظ على الجاهزية، تقليل الإصابات، وتحسين نقطة واحدة في كل بلوك.", en: "The professional step: hold readiness, cut injury risk, and move one thing per block." },
        week: [
          { day: { ar: "السبت", en: "Sat" }, focus: { ar: "ملعب — مركز", en: "Pitch — position" }, blocks: [{ ar: "تمرين خاص", en: "Specific work" }, { ar: "قرارات ١١×١١", en: "11v11 decisions" }] },
          { day: { ar: "الأحد", en: "Sun" }, focus: { ar: "جيم — قوة", en: "Gym — strength" }, blocks: [{ ar: "قوة أقصى", en: "Max strength" }, { ar: "وقاية", en: "Prevention" }] },
          { day: { ar: "الثلاثاء", en: "Tue" }, focus: { ar: "ملعب — سرعة", en: "Pitch — speed" }, blocks: [{ ar: "سرعة قصوى", en: "Top speed" }, { ar: "تغيير اتجاه", en: "Change of direction" }] },
          { day: { ar: "الخميس", en: "Thu" }, focus: { ar: "متابعة", en: "Remote" }, blocks: [{ ar: "تحليل مباراة", en: "Match analysis" }, { ar: "مكالمة ٢٠د", en: "20m call" }] },
          { day: { ar: "الجمعة", en: "Fri" }, focus: { ar: "مراجعة", en: "Review" }, blocks: [{ ar: "تقرير", en: "Report" }, { ar: "قرار البلوك", en: "Block decision" }] }
        ],
        notes: [
          { ar: "لو بيلعب في نادي، البرنامج بيتظبط على جدول الفريق مش العكس.", en: "If he plays at a club, the programme bends to the team schedule, not the reverse." },
          { ar: "نقطة واحدة بس بتتغير في البلوك، عشان النتيجة تبان.", en: "Only one thing changes per block, so the result is visible." }
        ]
      }
    ],
    sheetTitle: { ar: "نماذج أوراق التقييم", en: "Evaluation sheet templates" },
    sheetLead: {
      ar: "نموذجين: تقرير شهري كامل، وسجل جلسة يومي. الاتنين قابلين للطبع وبيتملّوا باليد.",
      en: "Two sheets: the full monthly report and the daily session log. Both print and are filled by hand."
    },
    sheets: [
      { id: "monthly", name: { ar: "تقرير التقييم الشهري", en: "Monthly evaluation report" },
        fields: [
          { ar: "اسم اللاعب · السن · المركز · المستوى", en: "Player · age · position · level" },
          { ar: "التاريخ · الشهر · المدرب", en: "Date · month · coach" },
          { ar: "٢٠ معيار × درجة ١–٥ + ملاحظة", en: "20 criteria × 1–5 score plus a note" },
          { ar: "متوسط كل محور والفرق عن الشهر اللي فات", en: "Each axis average and the change since last month" },
          { ar: "أولوية البلوك الجاي + الأرقام المستهدفة", en: "Next block priority and target numbers" },
          { ar: "توقيع المدرب وتوقيع ولي الأمر", en: "Coach signature and parent signature" }
        ] },
      { id: "session", name: { ar: "سجل الجلسة اليومي", en: "Daily session log" },
        fields: [
          { ar: "التاريخ · الوقت · الوضع (ملعب/جيم/أونلاين)", en: "Date · time · mode (pitch/gym/online)" },
          { ar: "المعيار المستهدف في الجلسة", en: "The criterion targeted in the session" },
          { ar: "التمارين + عدد التكرارات/المسافات", en: "Drills plus reps and distances" },
          { ar: "أرقام اتسجلت في الجلسة", en: "Any numbers recorded in the session" },
          { ar: "ملاحظة المدرب: إيه اللي اتحسن وإيه اللي لسه", en: "Coach note: what improved, what is still open" },
          { ar: "واجب اللاعب لحد الجلسة الجاية", en: "The player's task until the next session" }
        ] }
    ],
    videoTitle: { ar: "فيديوهات تدريب", en: "Training videos" },
    videoLead: {
      ar: "مكتبة صغيرة مقسّمة على المحاور. أي فيديو جديد بيضاف من الاستوديو بلينك يوتيوب.",
      en: "A small library split by axis. A new video is added from the Studio with a YouTube link."
    }
  },

  /* ---------------- الفيديوهات ---------------- */
  videosNote: {
    ar: "فيديوهات مرجعية من يوتيوب باسامي أصحابها. تقدر تبدّلها بفيديوهاتك من الاستوديو (لينك يوتيوب + عنوان).",
    en: "Reference videos from YouTube, credited to their channels. You can swap any of them for your own from the Studio (YouTube link plus a title)."
  },
  videos: [
    { id: "v1", axis: "technical", title: { ar: "اللمسة الأولى: ٥ تمارين", en: "Perfect your first touch: 5 exercises" }, source: "7mlc", thumb: "assets/img/el7QvVnprOk.jpg", url: "https://www.youtube.com/watch?v=el7QvVnprOk" },
    { id: "v2", axis: "technical", title: { ar: "القدم الضعيفة: ماستر كلاس آدم لالانا", en: "Improving the weaker foot: Adam Lallana masterclass" }, source: "England", thumb: "assets/img/hTDWhFxvJr0.jpg", url: "https://www.youtube.com/watch?v=hTDWhFxvJr0" },
    { id: "v3", axis: "physical", title: { ar: "اختبارات الأداء في كرة القدم", en: "Football-based performance testing" }, source: "Oskar Jansson", thumb: "assets/img/E11i4SMkre0.jpg", url: "https://www.youtube.com/watch?v=E11i4SMkre0" },
    { id: "v4", axis: "physical", title: { ar: "إحماء FIFA 11+ للوقاية من الإصابة", en: "FIFA 11+ injury-prevention warm-up" }, source: "TRIA Orthopedics", thumb: "assets/img/v4GQXQTnr_Q.jpg", url: "https://www.youtube.com/watch?v=v4GQXQTnr_Q" },
    { id: "v5", axis: "tactical", title: { ar: "٥ تمارين مسح بصري", en: "5 scanning drills" }, source: "Training121", thumb: "assets/img/YFnhW3hcuU8.jpg", url: "https://www.youtube.com/watch?v=YFnhW3hcuU8" },
    { id: "v6", axis: "psychological", title: { ar: "إزاي تتعامل مع الغلط في الملعب", en: "How do I handle mistakes in soccer?" }, source: "Peak Performance Sports", thumb: "assets/img/JTP95mUISqI.jpg", url: "https://www.youtube.com/watch?v=JTP95mUISqI" }
  ],

  /* ---------------- بوابة اللاعب (بيانات نموذجية) ---------------- */
  portal: {
    kicker: { ar: "بوابة اللاعب", en: "Player portal" },
    title: { ar: "اللاعب بيدخل بكوده ويشوف كل حاجة", en: "The player signs in and sees everything" },
    lead: {
      ar: "نفس تقرير الشهر، بس على الموبايل: الدرجة في كل معيار، الفرق عن الشهر اللي فات، خطة الشهر، ومواعيد الجلسات. دي نسخة نموذجية ببيانات لاعب افتراضي.",
      en: "The same monthly report, on the phone: the score on every criterion, the change since last month, the month's plan and the session times. This is a sample with a placeholder player."
    },
    demo: {
      player: {
        name: { ar: "ياسين ع.", en: "Yassin A." },
        code: "SC-1001",
        level: { ar: "تطوير · U13", en: "Development · U13" },
        position: { ar: "وسط ملعب", en: "Central midfielder" },
        since: "2025-09"
      },
      nextDate: "2027-01-09",
      evals: [
        {
          id: "2026-11", date: "2026-11-14", label: { ar: "نوفمبر ٢٠٢٦", en: "November 2026" },
          scores: { t1:2,t2:3,t3:2,t4:3,t5:1, p1:3,p2:3,p3:2,p4:2,p5:3, k1:2,k2:2,k3:3,k4:2,k5:3, s1:4,s2:3,s3:2,s4:4,s5:3 },
          note: { ar: "", en: "" }
        },
        {
          id: "2026-12", date: "2026-12-12", label: { ar: "ديسمبر ٢٠٢٦", en: "December 2026" },
          scores: { t1:3,t2:3,t3:3,t4:3,t5:2, p1:3,p2:4,p3:3,p4:2,p5:3, k1:3,k2:3,k3:3,k4:2,k5:3, s1:4,s2:4,s3:3,s4:4,s5:4 },
          note: {
            ar: "أكبر تحسّن في اللمسة الأولى والمسح البصري — بقى بيلف قبل ما يستلم. القديمة الضعيفة لسه أقل معيار، وهي أولوية البلوك الجاي: ٣ تمارين أسبوعيًا بالقدم اليسرى + تسديد من ١٢ متر بعد مجهود. القوة (القرفصاء) واقفة من شهرين، فهنرفع الحمل شوية في الجيم.",
            en: "The biggest jump is first touch and scanning: he now checks his shoulder before receiving. The weak foot is still the lowest criterion and it is the next block's priority: three left-foot drills a week plus finishing from 12 m after effort. Strength (squat) has not moved in two months, so the gym load goes up slightly."
          }
        }
      ],
      plan: [
        { pri: 1, target: { ar: "القدم اليسرى", en: "Weak foot" }, action: { ar: "٣ تمارين أسبوعيًا + ٢٠ تمريرة يسرى قبل كل جلسة", en: "Three drills a week plus 20 left-foot passes before every session" }, from: "2", to: "3" },
        { pri: 2, target: { ar: "القوة", en: "Strength" }, action: { ar: "زيادة حمل القرفصاء ١٠٪ وقفزة عمودية مرتين أسبوعيًا", en: "Squat load up 10% and vertical jumps twice a week" }, from: "2", to: "3" },
        { pri: 3, target: { ar: "التحول للدفاع", en: "Defensive transition" }, action: { ar: "تمرين رجوع ٥ ثواني بعد فقدان الكورة", en: "Five-second recovery drill after losing the ball" }, from: "2", to: "3" }
      ],
      sessions: [
        { day: { ar: "السبت", en: "Sat" }, time: "5:00 م", mode: { ar: "ملعب", en: "Pitch" }, focus: { ar: "القدم اليسرى + إنهاء", en: "Weak foot and finishing" } },
        { day: { ar: "الأحد", en: "Sun" }, time: "6:30 م", mode: { ar: "جيم", en: "Gym" }, focus: { ar: "قوة وسرعة", en: "Strength and speed" } },
        { day: { ar: "الثلاثاء", en: "Tue" }, time: "5:00 م", mode: { ar: "ملعب", en: "Pitch" }, focus: { ar: "مسح بصري وقرارات", en: "Scanning and decisions" } },
        { day: { ar: "الخميس", en: "Thu" }, time: "8:00 م", mode: { ar: "أونلاين", en: "Online" }, focus: { ar: "مراجعة فيديو", en: "Video review" } }
      ]
    }
  },

  /* ---------------- صفحة التواصل ---------------- */
  contactPage: {
    kicker: { ar: "تواصل", en: "Contact" },
    title: { ar: "احجز تقييم البداية", en: "Book the first assessment" },
    lead: {
      ar: "ابعت اسم اللاعب وسنه ومركزه، وهنرد عليك بمواعيد التقييم. التقييم الأول ٩٠ دقيقة وبعده بتقرر إذا كنت هتكمّل.",
      en: "Send the player's name, age and position and you will get assessment slots back. The first assessment is 90 minutes, and you decide after it whether to continue."
    },
    introTitle: { ar: "قبل ما تبدأ", en: "Before you start" },
    intro: [
      { ar: "جلسة تعريفية ٣٠ دقيقة من غير فلوس قبل أي اشتراك.", en: "A free 30-minute intro session before any subscription." },
      { ar: "اللاعب يجيب كوتش رياضي وحاجة للشرب.", en: "The player brings trainers and water." },
      { ar: "التقييم الأول بياخد ٩٠ دقيقة ومحتاج حجز مسبق.", en: "The first assessment takes 90 minutes and needs booking." }
    ],
    placeTitle: { ar: "المكان والمواعيد", en: "Place and hours" },
    faqTitle: { ar: "أسئلة متكررة", en: "Questions" },
    faq: [
      { q: { ar: "بتدرب فين؟", en: "Where do you train?" },
        a: { ar: "الإسكندرية. عنوان الملعب بيتبعت بعد الحجز على واتساب.", en: "Alexandria. The pitch address is sent on WhatsApp after booking." } },
      { q: { ar: "اللاعب لازم يكون في نادي؟", en: "Does the player need to be at a club?" },
        a: { ar: "لأ. في لاعبين بيجو للتدريب الفردي بس، وفي لاعبين في أندية وبياخدوا شغل إضافي.", en: "No. Some players come only for private training; others are at clubs and take this on top." } },
      { q: { ar: "ينفع أونلاين من بلد تانية؟", en: "Can it work online from another country?" },
        a: { ar: "أيوه، وضع الأونلاين والمتابعة شغالين من أي مكان بنفس التقييم.", en: "Yes. Online and remote modes work from anywhere with the same evaluation." } }
    ]
  },

  /* ---------------- نموذج الحجز ---------------- */
  form: {
    positions: [
      { ar: "حارس مرمى", en: "Goalkeeper" }, { ar: "قلب دفاع", en: "Centre back" },
      { ar: "ظهير أيمن", en: "Right back" }, { ar: "ظهير أيسر", en: "Left back" },
      { ar: "وسط مدافع", en: "Defensive midfielder" }, { ar: "وسط ملعب", en: "Central midfielder" },
      { ar: "جناح أيمن", en: "Right winger" }, { ar: "جناح أيسر", en: "Left winger" },
      { ar: "مهاجم", en: "Striker" }
    ],
    ages: [
      { ar: "تحت ٩", en: "Under 9" }, { ar: "٩–١١", en: "9–11" }, { ar: "١٢–١٤", en: "12–14" },
      { ar: "١٥–١٧", en: "15–17" }, { ar: "١٨+", en: "18+" }
    ]
  },


  /* ---------------- دخول اللاعب ---------------- */
  login: {
    kicker: { ar: "بوابة اللاعب", en: "Player portal" },
    title: { ar: "ادخل بكودك", en: "Sign in with your code" },
    lead: {
      ar: "الكود والباسورد بيجيبهم المدرب أول ما تبدأ. بعد الدخول بتشوف تقييمك التفصيلي، مستواك، خطتك، ومواعيدك.",
      en: "The coach gives you the code and password when you start. After signing in you see your detailed evaluation, your level, your plan and your sessions."
    },
    code: { ar: "كود اللاعب", en: "Player code" },
    pass: { ar: "الباسورد", en: "Password" },
    submit: { ar: "دخول", en: "Sign in" },
    err: { ar: "الكود أو الباسورد غلط. راجعهم مع المدرب.", en: "Wrong code or password. Check them with the coach." },
    missing: { ar: "اكتب الكود والباسورد.", en: "Enter your code and password." },
    demoTitle: { ar: "تجربة سريعة", en: "Quick try" },
    demoBody: { ar: "لاعب تجريبي: الكود SC-1001 والباسورد yassin2026", en: "Sample player: code SC-1001, password yassin2026" },
    note: {
      ar: "صفحتك خاصة بكودك. متديش الكود لحد، ولو حسيت إن حد عرفه قول للمدرب يغيّره.",
      en: "Your page is tied to your code. Do not share it, and tell the coach to change it if you think someone has it."
    },
    logout: { ar: "خروج", en: "Sign out" },
    level: { ar: "مستواك الحالي", en: "Your current level" },
    history: { ar: "التقييمات السابقة", en: "Previous evaluations" },
    noSession: { ar: "لازم تدخل الأول.", en: "You need to sign in first." }
  },

  /* ---------------- لوحة التحكم ---------------- */
  admin: {
    passHash: "bcb0f2eee055c190adb12a379cb698e7c919d8dba001c49b3c6988086e2c2713",
    note: {
      ar: "باسورد لوحة التحكم محفوظ كـهاش. بيتغيّر من الإعدادات جوه اللوحة.",
      en: "The admin password is stored as a hash. It is changed from Settings inside the panel."
    }
  },

  /* ---------------- الفوتر ---------------- */
  footer: {
    note: {
      ar: "ساريز كلوب: تدريب فردي لكرة القدم في الإسكندرية وأونلاين. لاعب واحد مع المدرب، خطة مكتوبة، وتقييم مفصّل كل ٤ أسابيع.",
      en: "SARY'S CLUB: private football training in Alexandria and online. One player with the coach, a written plan, and a detailed evaluation every 4 weeks."
    }
  }
};
