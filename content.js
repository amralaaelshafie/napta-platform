/* NAPTA | نبتة — website copy, EN + AR. [[...]] renders as a labelled placeholder (unconfirmed business data). */
window.PHONES = ["01017997528", "01007934196"];
window.C = {
en: {
  dir: "ltr",
  nav: { home: "Home", programs: "Programs", how: "How it works", teachers: "Teachers", pricing: "Pricing", about: "About", faq: "FAQ", contact: "Contact", login: "Log in", trial: "Start free trial", menu: "Menu", close: "Close" },
  common: { explore: "Explore programs", learn: "Learn more", back: "Back", next: "Continue", home: "Home", allPrograms: "All programs", book: "Book a free trial", orContact: "Have a question first?", talk: "Talk to us", sample: "Sample content for layout. Final copy to be approved.", required: "Required", optional: "Optional", logoSlot: "Logo" },
  hero: {
    kicker: "Online Quran & Arabic for children",
    h1a: "Every child is a seed.", h1b: "Every lesson helps them grow.",
    lead: "One-to-one live lessons in Quran memorization, Arabic and Islamic foundations, with a dedicated teacher, scheduled in your time zone, wherever your family lives.",
    trust: ["One teacher, one child", "Arabic & English", "Lessons in your time zone"],
    live: "Live now", lessonT: "Surah Al-Fil · Memorization", lessonS: "with Teacher [name] · 30 min",
    memT: "Juz' Amma", memS: "Memorized so far", memV: "14 of 37 surahs",
    tzT: "7:00 PM Riyadh", tzS: "= 4:00 PM in London. Shown in your local time.",
    photoAlt: "A girl in a sage hijab learning on a tablet at home, her mother in the kitchen behind her"
  },
  programsSec: { kicker: "Learning programs", title: "Three programs. One clear path for each child.", lead: "Every child starts with a placement in the free trial lesson, then follows a structured level plan with their own teacher." },
  programs: [
    { id: "quran", glyph: "ق", title: "Quran memorization", short: "Memorize and recite with correct tajweed, at the child's own pace, with steady revision.", points: ["Correct recitation from the first lesson", "New memorization + daily revision plan", "Progress tracked surah by surah"] },
    { id: "arabic", glyph: "ع", title: "Arabic for children", short: "From the first letters to confident reading and speaking, for Arab and non-Arab children.", points: ["Starts from zero or builds on what they know", "Reading, writing, listening, speaking", "Taught in Arabic, explained in English when needed"] },
    { id: "foundations", glyph: "س", title: "Islamic foundations", short: "The essentials every Muslim child needs, taught warmly and at the right level for their age.", points: ["Beliefs, worship and manners", "Prayer and wudu, step by step", "Stories of the Prophets and the Seerah"] }
  ],
  why: { kicker: "Why NAPTA", title: "Built for families who want real learning, not just screen time.", items: [
    { ic: "user", t: "Truly one-to-one", d: "Each lesson is just your child and their teacher, so every minute is spent on what your child needs." },
    { ic: "shield", t: "Teachers we vet", d: "Every teacher is reviewed before joining NAPTA. Every teacher passes a test and an interview." },
    { ic: "globe", t: "Made for life abroad", d: "Arabic and English interfaces, and every lesson time shown in your own time zone." },
    { ic: "chart", t: "Progress you can see", d: "After each lesson you get the teacher's notes, homework and memorization progress." },
    { ic: "board", t: "A real classroom", d: "Interactive whiteboard, shared PDFs and supervised writing, not just a video call." },
    { ic: "calendar", t: "Schedules that fit", d: "Choose lesson times that suit school, sport and family routines." }
  ] },
  howSec: { kicker: "How online learning works", title: "From first click to first lesson in four steps.", steps: [
    { t: "Create your family account", d: "Add your child's age, language and what you'd like them to learn." },
    { t: "Book a free trial", d: "Pick a time that suits you. The teacher assesses your child's level." },
    { t: "Get your plan", d: "We recommend a program, level and teacher, then you choose a package." },
    { t: "Learn and grow", d: "Weekly live lessons, homework and progress updates in your parent portal." }
  ] },
  teach: { kicker: "Our teachers", title: "Qualified teachers who know how children learn.", lead: "NAPTA teachers combine sound knowledge with patience and experience teaching children online, in Arabic and English.", criteria: ["Quran and Arabic qualifications [[Criteria to confirm]]", "Experience teaching children online", "Clear Arabic, with English where needed", "Background review and teaching demo [[Process to confirm]]"], card: "Teacher profile", cardNote: "Real teacher photo, name and qualifications after approval", specs: ["Quran", "Arabic", "Foundations"] },
  benefits: { kicker: "Benefits for children", title: "What your child gains.", items: [
    { t: "Confidence with the Quran", d: "Reading and reciting correctly, and wanting to come back to it." },
    { t: "Arabic as a living language", d: "Not just letters: words they understand and can use." },
    { t: "A strong Muslim identity", d: "Understanding why we pray, how we behave, and who we follow." },
    { t: "A steady learning routine", d: "Short, regular lessons that fit easily into the week." }
  ], photoAlt: "A teacher with a headset smiling at her laptop during an online lesson, a Mushaf on a rehal beside her" },
  journey: { kicker: "Learning journey", title: "Growth you can follow, stage by stage.", lead: "Each child's journey is visible to you in the parent portal, without confusing charts.", stages: [
    { t: "Seed", d: "Trial lesson and placement. The teacher learns how your child learns." },
    { t: "Sprout", d: "Regular lessons begin. Notes and homework after every session." },
    { t: "Growing", d: "Milestones: a surah memorized, a level completed, a badge earned." },
    { t: "Flourishing", d: "Reading, reciting and understanding with confidence." }
  ] },
  testi: { kicker: "Parents' words", title: "What families say.", note: "Testimonials will be published only from real NAPTA parents, with their permission.", items: ["Parent testimonial", "Parent testimonial", "Parent testimonial"], who: "Parent name, country" },
  faqSec: { kicker: "Questions", title: "Frequently asked questions.", more: "See all questions" },
  faqCats: { all: "All", start: "Getting started", lessons: "Lessons", teachers: "Teachers", pay: "Packages & payment", tech: "Technical" },
  faq: [
    { c: "start", q: "Who is NAPTA for?", a: "Muslim children learning Quran, Arabic or Islamic foundations, including Arab families abroad and non-Arab children starting Arabic from the beginning." },
    { c: "start", q: "What ages do you teach?", a: "Children from about 5 to 15. The teacher confirms the level in the free trial." },
    { c: "start", q: "Is the trial lesson really free?", a: "Yes. The first trial lesson is free and lasts 30 minutes." },
    { c: "lessons", q: "How long is each lesson?", a: "Each lesson is 30 minutes." },
    { c: "lessons", q: "Can I reschedule or cancel a lesson?", a: "Yes, from your parent account, up to 8 hours before the lesson. The first 2 absences in each package are not deducted." },
    { c: "lessons", q: "Can I sit with my child during the lesson?", a: "Yes, children join from the parent's account, and you are welcome to sit nearby." },
    { c: "teachers", q: "Can I choose my child's teacher?", a: "We match each child with a teacher based on program and schedule. You can ask us for a change on WhatsApp." },
    { c: "teachers", q: "Do teachers speak English?", a: "Lessons are taught in Arabic, and teachers can explain in English when your child needs it." },
    { c: "pay", q: "How much do lessons cost?", a: "Packages start at 800 EGP for 8 lessons of 30 minutes. See the Packages page." },
    { c: "pay", q: "How can I pay?", a: "InstaPay and Vodafone Cash now. Card payments via Kashier are coming soon." },
    { c: "tech", q: "What does my child need to join?", a: "A laptop, desktop or tablet with a camera and microphone, a stable internet connection, and a quiet place. Phones work for joining, but a larger screen is better for the whiteboard." },
    { c: "tech", q: "Do we need to install anything?", a: "No. The whiteboard runs in the browser and the video call opens in Google Meet (free)." }
  ],
  ctaBand: { title: "Plant the first seed today.", lead: "Book a free trial lesson and meet a NAPTA teacher. No commitment.", alt: "Explore programs" },
  footer: { about: "Online Quran, Arabic and Islamic foundations for Muslim children worldwide.", explore: "Explore", company: "NAPTA", help: "Help", email: "Email", phone: "Phone", whatsapp: "WhatsApp", contactPh: "Contact details to confirm", privacy: "Privacy policy", terms: "Terms of use", safety: "Child safety", rights: "© NAPTA. All rights reserved.", proto: "Design prototype. No real bookings, payments or accounts." },
  pages: {
    programs: { title: "Our programs", lead: "Three structured programs, taught one-to-one, each with clear levels and regular feedback to parents.", compare: "Compare at a glance", rows: [["Best for", "Children starting or continuing Quran memorization", "Arab children abroad and non-Arab children", "Every Muslim child"], ["Focus", "Recitation, tajweed, memorization, revision", "Reading, writing, vocabulary, speaking", "Beliefs, worship, manners, Seerah"], ["Levels", "[[To confirm]]", "[[To confirm]]", "[[To confirm]]"], ["Lesson format", "Live one-to-one", "Live one-to-one", "Live one-to-one"]] },
    quran: { lead: "A patient, structured path to memorizing the Quran with correct recitation, built around each child's pace.", forWho: ["Children beginning with short surahs", "Children continuing memorization who need steady revision", "Children who read but need tajweed correction"], learn: ["Correct pronunciation of letters (makharij)", "Core tajweed rules, applied while reciting", "New memorization with a daily revision plan", "Recitation with understanding of key meanings"], tracking: "Parents see exactly which surahs and ayat are memorized and which are under revision." },
    arabic: { lead: "Arabic taught as a living language, from the first letters to reading and speaking, for children who grew up with Arabic and those meeting it for the first time.", forWho: ["Non-Arab Muslim children starting from zero", "Arab children abroad who speak but can't read well", "Children who want to understand the Quran's language"], learn: ["Letters, sounds and joining", "Reading fluency with short vowels and without", "Everyday vocabulary and simple conversation", "Handwriting and spelling"], tracking: "Each level ends with a short assessment, shared with parents." },
    foundations: { lead: "The essentials of Islam, taught with warmth and at the right depth for the child's age.", forWho: ["Young children taking their first steps", "Older children preparing to pray independently", "Families who want structured Islamic learning at home"], learn: ["Pillars of Islam and Iman", "Wudu and prayer, practised step by step", "Daily duas and good manners", "Stories of the Prophets and the Seerah"], tracking: "Teachers share what was covered and simple activities to practise at home." },
    sec: { forWho: "Who it's for", learn: "What your child learns", format: "Lesson format", tracking: "How progress is tracked", curriculum: "Curriculum outline: draft for client review", format1: "Live one-to-one with the same teacher", format2: "Duration and frequency per package", format3: "Homework and teacher notes after each lesson" },
    about: { title: "About NAPTA", lead: "NAPTA (نبتة) means a young plant. We believe every child is a seed, and every lesson helps them grow.", storyT: "Why we started", story: "Many Muslim families living abroad struggle to find qualified, reliable teachers for Quran and Arabic. NAPTA brings structured, one-to-one learning into the home, with teachers who understand children and progress parents can actually see.", missionT: "Our mission", mission: "To make high-quality Quran, Arabic and Islamic education accessible to every Muslim child, wherever they live.", valuesT: "What we value", values: [["Care", "Patience with every child and respect for every family."], ["Quality", "Sound knowledge, taught correctly and consistently."], ["Clarity", "Parents always know what was learned and what comes next."], ["Growth", "Small, steady steps that add up over time."]], serveT: "Who we serve", serve: ["Arabic-speaking children", "Non-Arab Muslim children", "Arab families living abroad", "Parents looking for qualified teachers"], storyNote: "Founding story to be replaced with the client's own words." },
    how: { title: "How it works", lead: "A simple process for parents, and a focused classroom for children.", classT: "Inside the NAPTA classroom", classItems: [["board", "Interactive whiteboard", "The teacher writes and explains; your child can write when the teacher allows."], ["file", "Shared lesson materials", "PDF pages the teacher highlights and annotates in real time."], ["video", "Clear video and audio", "Teacher and child see and hear each other throughout."], ["chart", "Lesson summary", "Notes, homework and progress after each lesson."]], needT: "What you need", need: ["Laptop, desktop or tablet (recommended)", "Camera, microphone and headphones", "Stable internet connection", "A quiet, well-lit place"], parentT: "What parents see", parent: ["Upcoming lessons and remaining balance", "Attendance and teacher feedback", "Homework status", "Quran memorization progress"] },
    teachers: { title: "Our teachers", lead: "The heart of NAPTA. Teacher profiles will be published here once teachers are approved.", joinT: "Are you a Quran or Arabic teacher?", joinD: "Join NAPTA and teach children around the world from home.", joinB: "Apply to teach" },
    pricing: { title: "Packages & pricing", lead: "Clear monthly packages. Every lesson is 30 minutes, one-to-one with a qualified teacher.", warn: "Prices, lesson quantities and durations below are placeholders. Nothing on this page is a commercial offer.", pk: [["Starter", false], ["Standard", true], ["Intensive", false]], pop: "Recommended", perMonth: "per month", lessons: "lessons", minutes: "min per lesson", period: "valid for 30 days", choose: "Choose package", payT: "Payment methods", payD: "Pay by InstaPay or Vodafone Cash and upload the screenshot. We activate the package after verifying it.", payEg: "Egypt", payIntl: "International", card: "Debit / credit card", incl: ["Live one-to-one lessons", "Teacher notes after every lesson", "Homework and progress tracking", "Parent portal access"], renew: "Renewal is manual. Reschedule up to 8 hours before a lesson. The first 2 absences per package are not deducted." },
    contact: { title: "Contact us", lead: "Questions about programs, teachers or schedules? Send us a message.", name: "Your name", email: "Email", phone: "WhatsApp number", topic: "Topic", topics: ["Programs", "Free trial", "Packages & payment", "Teaching at NAPTA", "Something else"], msg: "Message", send: "Send message", sent: "Message received", sentD: "Thank you. We'll reply by email [[Response time to confirm]].", again: "Send another message", errName: "Please enter your name.", errEmail: "Please enter a valid email address.", errMsg: "Please write a short message." },
    faq: { title: "Frequently asked questions", lead: "Can't find your answer? Contact us." }
  },
  auth: {
    loginT: "Welcome back", loginL: "Log in to your NAPTA account.", parentTeacher: "Parent or teacher", student: "Student",
    email: "Email or phone", password: "Password", forgot: "Forgot password?", login: "Log in", noAcc: "New to NAPTA?", create: "Create an account",
    childCode: "Child code", childCodeH: "Find it in your parent's NAPTA app.", pin: "4-digit PIN", studentNote: "Children log in with a code created by their parent [[Child login method to confirm]].",
    loginErr: "Email or password is incorrect. Try again or reset your password.",
    chooseT: "Create your account", chooseL: "Who is joining NAPTA?", parent: "I'm a parent or guardian", parentD: "Register, add your children and book a free trial.", teacher: "I'm a teacher", teacherD: "Apply to teach Quran, Arabic or Islamic foundations.", studentInfo: "Students join through their parent or guardian. Parents create the account and add each child.",
    sideT: "Every child is a seed.", sideL: "Join families around the world growing with NAPTA.", sideList: ["Free trial lesson [[Per trial policy]]", "One-to-one with a qualified teacher", "Progress you can follow"]
  },
  reg: {
    steps: ["Your account", "Verify", "Your child", "Program & goals", "Level", "Schedule"], of: "Step {n} of {t}",
    s1T: "Create your parent account", s1L: "You'll manage children, lessons and payments from here.",
    name: "Full name", email: "Email", phone: "Mobile / WhatsApp", phoneH: "Used for lesson reminders.", pass: "Password", passH: "At least 8 characters.", uiLang: "Preferred language", country: "Country of residence", tz: "Time zone", tzH: "Detected from your device. All lesson times will be shown in this zone.", terms: "I agree to the Terms of use and Privacy policy",
    s2T: "Check your email", s2L: "We sent a 6-digit code to", resend: "Resend code", resendIn: "Resend in {s}s", wrong: "That code isn't right. Check it and try again.", demoCode: "Prototype: any 6 digits work, 000000 shows the error state.",
    s3T: "Tell us about your child", s3L: "You can add more children later from your parent portal.", cName: "Child's first name", age: "Age group", ages: ["4–6", "7–9", "10–12", "13–15"], ageNote: "Age groups [[To confirm]]", cLang: "Language the child speaks best", langs: ["Arabic", "English", "Both", "Other"], gender: "Child is a", genders: ["Boy", "Girl"], genderH: "Helps us match a suitable teacher [[Matching policy to confirm]].",
    s4T: "What should {c} learn?", s4L: "Choose the main program for now. You can add others later.", goals: "Goals (optional)", goalList: ["Read the Quran correctly", "Memorize Juz' Amma", "Understand Arabic", "Speak Arabic", "Learn to pray", "Islamic manners"],
    s5T: "Where is {c} starting from?", s5L: "Don't worry about being exact. The teacher confirms the level in the trial lesson.", arLvl: "Arabic level", arLvls: [["Beginner", "Doesn't read Arabic letters yet"], ["Early reader", "Knows letters, reads slowly"], ["Reader", "Reads with harakat"], ["Fluent", "Reads and understands"]], qLvl: "Quran level", qLvls: [["Starting", "Not memorizing yet"], ["Short surahs", "Some of Juz' Amma"], ["Juz' Amma", "Most or all of Juz' Amma"], ["Advanced", "More than one juz'"]], notSure: "Not sure, let the teacher assess",
    s6T: "When does {c} usually have time?", s6L: "This helps us suggest trial times and the right teacher.", days: "Preferred days", dayList: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"], times: "Preferred time of day", timeList: ["Morning", "Afternoon", "Evening"], finish: "Save and continue",
    checking: "Checking trial eligibility…", eligT: "{c} is eligible for a free trial lesson", eligL: "Book it now, or go to your parent portal and book later.", notEligT: "A trial lesson isn't available for {c}", notEligL: "This account has already used its trial [[Trial policy to confirm]]. You can choose a package instead.", bookNow: "Book free trial", later: "I'll book later", seePk: "See packages",
    errReq: "This field is required.", errEmail: "Enter a valid email address.", errPass: "Use at least 8 characters.", errTerms: "Please accept to continue.", errPick: "Please choose one option.", errDays: "Choose at least one day."
  },
  trial: {
    introT: "Free trial lesson", introL: "A relaxed first meeting between {c} and a NAPTA teacher.", what: "What happens in the trial", whatList: ["The teacher gets to know {c}", "A short, friendly level check", "A taste of a real lesson", "A recommended plan, shared with you"], dur: "Duration", durV: "[[Trial duration]]", start: "Choose a time",
    progT: "Program", pickT: "Pick a day and time", tzNote: "Times shown in {tz}", change: "Change", loading: "Loading available times…", noSlots: "No times available this day. Try another day.", sampleNote: "Sample availability for the prototype.",
    reviewT: "Review your booking", child: "Child", program: "Program", date: "Date", time: "Time", duration: "Duration", teacher: "Teacher", teacherV: "Assigned after booking", confirm: "Confirm booking", edit: "Edit", reviewNote: "You can reschedule from your parent portal [[Notice period to confirm]].",
    takenT: "That time was just booked", takenL: "Someone booked this slot a moment ago. Please choose another time.", failT: "We couldn't complete your booking", failL: "Check your connection and try again. You haven't been charged.", retry: "Try again",
    okT: "Your trial lesson is booked", okL: "We've sent the details to your email and WhatsApp.", addCal: "Add to calendar", portal: "Go to parent portal", prepT: "Before the lesson", prep: ["Test camera and microphone with the device check", "Choose a quiet spot with good light", "Join 5 minutes early from the parent portal [[Join window to confirm]]"], check: "Run device check",
    simTaken: "Simulate: slot taken", simFail: "Simulate: network error", simNot: "Simulate: not eligible"
  },
  tapp: {
    steps: ["Account", "Profile", "Teaching", "Availability", "Review"], t1: "Apply to teach at NAPTA", l1: "Create your teacher account to start the application.",
    t2: "Your teaching profile", country: "Country", langs: "Languages you teach in", bio: "Short introduction", bioH: "Parents may see this [[Public profile policy to confirm]].",
    t3: "What do you teach?", subjects: "Programs", quals: "Qualifications", qualsH: "Upload certificates such as ijazah or degrees. Required documents [[To confirm]].", upload: "Upload files", uploadH: "PDF or image, up to [[size]] each", exp: "Years teaching children", expList: ["Less than 1", "1–3", "3–5", "5+"],
    t4: "When can you teach?", t4L: "Set your weekly availability in your time zone. You can change it later.",
    t5: "Review and submit", t5L: "Our team will review your application and contact you about a teaching demo [[Process to confirm]].", submit: "Submit application",
    doneT: "Application submitted", doneL: "Thank you. We'll email you when your application has been reviewed [[Review time to confirm]].", status: "Status", statusV: "Under review"
  },
  ttl: { home: "Home", programs: "Programs", quran: "Quran memorization", arabic: "Arabic for children", foundations: "Islamic foundations", about: "About", how: "How it works", teachers: "Teachers", pricing: "Pricing", faq: "FAQ", contact: "Contact", login: "Log in", register: "Register", trial: "Free trial", teach: "Teacher application" }
},

ar: {
  dir: "rtl",
  nav: { home: "الرئيسية", programs: "البرامج", how: "كيف نعمل", teachers: "المعلمون", pricing: "الباقات", about: "عن نبتة", faq: "الأسئلة الشائعة", contact: "تواصل معنا", login: "تسجيل الدخول", trial: "احجز حصة مجانية", menu: "القائمة", close: "إغلاق" },
  common: { explore: "تعرّف على البرامج", learn: "اعرف المزيد", back: "رجوع", next: "متابعة", home: "الرئيسية", allPrograms: "كل البرامج", book: "احجز حصة تجريبية مجانية", orContact: "عندك سؤال قبل البدء؟", talk: "تواصل معنا", sample: "محتوى مبدئي للتصميم، والنص النهائي بانتظار الاعتماد.", required: "مطلوب", optional: "اختياري", logoSlot: "الشعار" },
  hero: {
    kicker: "تعليم القرآن والعربية للأطفال أونلاين",
    h1a: "كل طفل بذرة،", h1b: "وكل درس يُنبِتُه.",
    lead: "حصص مباشرة فردية في تحفيظ القرآن واللغة العربية وأساسيات الإسلام، مع معلم مخصص لطفلك، وفي مواعيد تناسب توقيتكم أينما كنتم.",
    trust: ["معلم واحد لطفل واحد", "بالعربية والإنجليزية", "مواعيد بتوقيت بلدك"],
    live: "مباشر الآن", lessonT: "سورة الفيل · حفظ", lessonS: "مع المعلم [الاسم] · ٣٠ دقيقة",
    memT: "جزء عمّ", memS: "ما تم حفظه", memV: "١٤ من ٣٧ سورة",
    tzT: "٧:٠٠ م بتوقيت الرياض", tzS: "= ٤:٠٠ م في لندن. تظهر المواعيد بتوقيتك المحلي.",
    photoAlt: "طفلة بحجاب أخضر فاتح تتعلم على جهاز لوحي في البيت ووالدتها في المطبخ خلفها"
  },
  programsSec: { kicker: "البرامج التعليمية", title: "ثلاثة برامج، ومسار واضح لكل طفل.", lead: "يبدأ كل طفل بتحديد مستواه في الحصة التجريبية المجانية، ثم يسير في خطة مستويات واضحة مع معلمه الخاص." },
  programs: [
    { id: "quran", glyph: "ق", title: "تحفيظ القرآن الكريم", short: "حفظ وتلاوة بأحكام التجويد الصحيحة، بإيقاع يناسب الطفل ومراجعة منتظمة.", points: ["تلاوة صحيحة من أول حصة", "حفظ جديد مع خطة مراجعة يومية", "متابعة التقدم سورة بسورة"] },
    { id: "arabic", glyph: "ع", title: "العربية للأطفال", short: "من الحروف الأولى حتى القراءة والتحدث بثقة، للأطفال العرب وغير العرب.", points: ["من الصفر أو استكمالًا لما يعرفه الطفل", "قراءة وكتابة واستماع وتحدث", "التدريس بالعربية مع شرح بالإنجليزية عند الحاجة"] },
    { id: "foundations", glyph: "س", title: "أساسيات الإسلام", short: "ما يحتاجه كل طفل مسلم من أساسيات، بأسلوب دافئ ومناسب لعمره.", points: ["العقيدة والعبادات والأخلاق", "الوضوء والصلاة خطوة بخطوة", "قصص الأنبياء والسيرة النبوية"] }
  ],
  why: { kicker: "لماذا نبتة", title: "منصة لأسرٍ تريد تعلّمًا حقيقيًا، لا مجرد وقت أمام الشاشة.", items: [
    { ic: "user", t: "فردي بالكامل", d: "الحصة لطفلك ومعلمه فقط، فتُستثمر كل دقيقة فيما يحتاجه طفلك." },
    { ic: "shield", t: "معلمون نختارهم بعناية", d: "يُراجَع كل معلم قبل انضمامه إلى نبتة. وكل معلم بيعدّي اختبار ومقابلة." },
    { ic: "globe", t: "مصممة للحياة في الغربة", d: "واجهة بالعربية والإنجليزية، وكل موعد يظهر بتوقيتك المحلي." },
    { ic: "chart", t: "تقدّم تراه بوضوح", d: "بعد كل حصة تصلك ملاحظات المعلم والواجب ومستوى الحفظ." },
    { ic: "board", t: "فصل دراسي حقيقي", d: "سبورة تفاعلية وملفات مشتركة وكتابة بإشراف المعلم، وليست مجرد مكالمة فيديو." },
    { ic: "calendar", t: "مواعيد تناسبكم", d: "اختر أوقات الحصص بما يناسب المدرسة والأنشطة وروتين الأسرة." }
  ] },
  howSec: { kicker: "كيف يتم التعلم أونلاين", title: "من أول خطوة إلى أول حصة في أربع مراحل.", steps: [
    { t: "أنشئ حساب الأسرة", d: "أضف عمر طفلك ولغته وما تريد أن يتعلمه." },
    { t: "احجز حصة تجريبية مجانية", d: "اختر الوقت المناسب، ويحدد المعلم مستوى طفلك." },
    { t: "استلم خطة طفلك", d: "نرشح البرنامج والمستوى والمعلم، ثم تختار الباقة المناسبة." },
    { t: "تعلّم ونمو", d: "حصص مباشرة أسبوعية وواجبات وتقارير تقدم في بوابة ولي الأمر." }
  ] },
  teach: { kicker: "معلمونا", title: "معلمون مؤهلون يعرفون كيف يتعلم الأطفال.", lead: "يجمع معلمو نبتة بين العلم الصحيح والصبر والخبرة في تعليم الأطفال أونلاين، بالعربية والإنجليزية.", criteria: ["مؤهلات في القرآن واللغة العربية [[المعايير بانتظار التأكيد]]", "خبرة في تعليم الأطفال أونلاين", "عربية واضحة، مع الإنجليزية عند الحاجة", "مراجعة الخلفية وحصة تدريسية تجريبية [[الإجراءات بانتظار التأكيد]]"], card: "ملف المعلم", cardNote: "صورة واسم ومؤهلات المعلم الحقيقية بعد الاعتماد", specs: ["القرآن", "العربية", "الأساسيات"] },
  benefits: { kicker: "ماذا يستفيد طفلك", title: "ما يكسبه طفلك.", items: [
    { t: "ثقة مع القرآن", d: "يقرأ ويتلو بشكل صحيح، ويحب أن يعود إليه." },
    { t: "العربية لغة حية", d: "ليست حروفًا فقط، بل كلمات يفهمها ويستخدمها." },
    { t: "هوية إسلامية راسخة", d: "يفهم لماذا نصلي، وكيف نتعامل، ومن نقتدي به." },
    { t: "روتين تعلّم ثابت", d: "حصص قصيرة ومنتظمة تناسب أسبوعه بسهولة." }
  ], photoAlt: "معلمة بسماعة تبتسم أمام اللابتوب أثناء حصة أونلاين وبجانبها مصحف على حامل" },
  journey: { kicker: "رحلة التعلم", title: "نموّ تتابعه مرحلة بمرحلة.", lead: "رحلة كل طفل واضحة أمامك في بوابة ولي الأمر، بدون رسوم بيانية معقدة.", stages: [
    { t: "بذرة", d: "الحصة التجريبية وتحديد المستوى. يتعرف المعلم على طريقة تعلم طفلك." },
    { t: "بُرعم", d: "تبدأ الحصص المنتظمة، مع ملاحظات وواجب بعد كل حصة." },
    { t: "نموّ", d: "إنجازات: سورة محفوظة، مستوى مكتمل، وسام مستحق." },
    { t: "ازدهار", d: "يقرأ ويتلو ويفهم بثقة." }
  ] },
  testi: { kicker: "كلمات أولياء الأمور", title: "ماذا تقول الأسر.", note: "لن تُنشر آراء إلا من أولياء أمور حقيقيين في نبتة وبعد موافقتهم.", items: ["رأي ولي أمر", "رأي ولي أمر", "رأي ولي أمر"], who: "اسم ولي الأمر، الدولة" },
  faqSec: { kicker: "أسئلة", title: "الأسئلة الشائعة.", more: "كل الأسئلة" },
  faqCats: { all: "الكل", start: "البداية", lessons: "الحصص", teachers: "المعلمون", pay: "الباقات والدفع", tech: "تقنيًا" },
  faq: [
    { c: "start", q: "لمن منصة نبتة؟", a: "للأطفال المسلمين الذين يتعلمون القرآن أو العربية أو أساسيات الإسلام، ومنهم أبناء الأسر العربية في الخارج والأطفال غير العرب الذين يبدؤون العربية من الصفر." },
    { c: "start", q: "ما الأعمار التي تدرّسونها؟", a: "الأطفال من حوالي 5 لـ15 سنة، والمعلم بيحدد المستوى في الحصة التجريبية المجانية." },
    { c: "start", q: "هل الحصة التجريبية مجانية فعلًا؟", a: "أيوه. أول حصة تجريبية مجانية ومدتها 30 دقيقة." },
    { c: "lessons", q: "كم مدة الحصة؟", a: "مدة الحصة 30 دقيقة." },
    { c: "lessons", q: "هل يمكن تأجيل حصة أو إلغاؤها؟", a: "نعم، من حساب ولي الأمر لحد قبل الحصة بـ8 ساعات. وأول غيابين في كل باقة مش بيتخصموا." },
    { c: "lessons", q: "هل يمكنني الجلوس مع طفلي أثناء الحصة؟", a: "أيوه، الطفل بيدخل من حساب ولي الأمر، وتقدر تكون جنبه." },
    { c: "teachers", q: "هل يمكنني اختيار معلم طفلي؟", a: "بنرشح لكل طفل معلم حسب البرنامج والمواعيد، وتقدر تطلب تغيير على واتساب." },
    { c: "teachers", q: "هل يتحدث المعلمون الإنجليزية؟", a: "التدريس بالعربية، ويمكن للمعلم الشرح بالإنجليزية عندما يحتاج طفلك." },
    { c: "pay", q: "كم تكلفة الحصص؟", a: "الباقات تبدأ من 800 جنيه لـ8 حصص مدة كل حصة 30 دقيقة. تفاصيلها في صفحة الباقات." },
    { c: "pay", q: "ما طرق الدفع؟", a: "حاليًا إنستاباي وفودافون كاش، والدفع بالبطاقة عن طريق Kashier قريبًا." },
    { c: "tech", q: "ماذا يحتاج طفلي للانضمام؟", a: "لابتوب أو كمبيوتر أو جهاز لوحي بكاميرا وميكروفون، واتصال إنترنت مستقر، ومكان هادئ. يمكن الدخول من الجوال، لكن الشاشة الأكبر أفضل للسبورة." },
    { c: "tech", q: "هل نحتاج إلى تثبيت أي برنامج؟", a: "لا. السبورة بتشتغل من المتصفح، ومكالمة الفيديو بتفتح على Google Meet مجانًا." }
  ],
  ctaBand: { title: "ازرع البذرة الأولى اليوم.", lead: "احجز حصة تجريبية مجانية وتعرّف على معلم من نبتة، دون أي التزام.", alt: "تعرّف على البرامج" },
  footer: { about: "تعليم القرآن والعربية وأساسيات الإسلام لأطفال المسلمين حول العالم، أونلاين.", explore: "استكشف", company: "نبتة", help: "المساعدة", email: "البريد الإلكتروني", phone: "الهاتف", whatsapp: "واتساب", contactPh: "بيانات التواصل بانتظار التأكيد", privacy: "سياسة الخصوصية", terms: "شروط الاستخدام", safety: "حماية الأطفال", rights: "© نبتة. جميع الحقوق محفوظة.", proto: "نموذج تصميم أولي. لا توجد حجوزات أو مدفوعات أو حسابات حقيقية." },
  pages: {
    programs: { title: "برامجنا", lead: "ثلاثة برامج منظمة، تُدرَّس بشكل فردي، ولكل منها مستويات واضحة ومتابعة منتظمة لولي الأمر.", compare: "مقارنة سريعة", rows: [["مناسب لـ", "من يبدأ حفظ القرآن أو يستكمله", "الأطفال العرب في الخارج وغير العرب", "كل طفل مسلم"], ["التركيز", "التلاوة والتجويد والحفظ والمراجعة", "القراءة والكتابة والمفردات والتحدث", "العقيدة والعبادات والأخلاق والسيرة"], ["المستويات", "[[بانتظار التأكيد]]", "[[بانتظار التأكيد]]", "[[بانتظار التأكيد]]"], ["شكل الحصة", "مباشرة وفردية", "مباشرة وفردية", "مباشرة وفردية"]] },
    quran: { lead: "مسار صبور ومنظم لحفظ القرآن بتلاوة صحيحة، مبني على إيقاع كل طفل.", forWho: ["الأطفال الذين يبدؤون بقصار السور", "من يستكمل الحفظ ويحتاج مراجعة ثابتة", "من يقرأ ويحتاج تصحيح التجويد"], learn: ["النطق الصحيح للحروف ومخارجها", "أحكام التجويد الأساسية تطبيقًا أثناء التلاوة", "حفظ جديد مع خطة مراجعة يومية", "تلاوة مع فهم المعاني الأساسية"], tracking: "يرى ولي الأمر بالضبط السور والآيات المحفوظة وما هو قيد المراجعة." },
    arabic: { lead: "العربية لغة حية، من الحروف الأولى إلى القراءة والتحدث، لمن نشأ عليها ولمن يتعرف عليها لأول مرة.", forWho: ["الأطفال المسلمون غير العرب من الصفر", "الأطفال العرب في الخارج الذين يتحدثون ولا يقرؤون جيدًا", "من يريد فهم لغة القرآن"], learn: ["الحروف وأصواتها ووصلها", "طلاقة القراءة بالتشكيل وبدونه", "مفردات يومية ومحادثة بسيطة", "الخط والإملاء"], tracking: "ينتهي كل مستوى بتقييم قصير يُشارَك مع ولي الأمر." },
    foundations: { lead: "أساسيات الإسلام، تُقدَّم بدفء وبالعمق المناسب لعمر الطفل.", forWho: ["الصغار في خطواتهم الأولى", "الأكبر سنًا استعدادًا للصلاة باستقلالية", "الأسر التي تريد تعليمًا إسلاميًا منظمًا في البيت"], learn: ["أركان الإسلام والإيمان", "الوضوء والصلاة بالتطبيق خطوة بخطوة", "الأذكار اليومية والآداب", "قصص الأنبياء والسيرة النبوية"], tracking: "يشارك المعلم ما تم شرحه وأنشطة بسيطة للتطبيق في البيت." },
    sec: { forWho: "لمن هذا البرنامج", learn: "ماذا يتعلم طفلك", format: "شكل الحصة", tracking: "كيف نتابع التقدم", curriculum: "مخطط المنهج: مسودة بانتظار مراجعة العميل", format1: "مباشرة وفردية مع نفس المعلم", format2: "المدة وعدد الحصص حسب الباقة", format3: "واجب وملاحظات المعلم بعد كل حصة" },
    about: { title: "عن نبتة", lead: "نبتة هي الغرسة الصغيرة. نؤمن أن كل طفل بذرة، وأن كل درس يُنبِته.", storyT: "لماذا بدأنا", story: "تواجه أسر مسلمة كثيرة في الخارج صعوبة في إيجاد معلمين مؤهلين وموثوقين للقرآن والعربية. تقدّم نبتة تعليمًا فرديًا منظمًا داخل البيت، مع معلمين يفهمون الأطفال، وتقدّمٍ يراه ولي الأمر فعلًا.", missionT: "رسالتنا", mission: "أن نجعل تعليم القرآن والعربية والعلوم الإسلامية بجودة عالية في متناول كل طفل مسلم، أينما كان.", valuesT: "قيمنا", values: [["الرعاية", "صبر مع كل طفل واحترام لكل أسرة."], ["الجودة", "علم صحيح يُقدَّم بإتقان وانتظام."], ["الوضوح", "يعرف ولي الأمر دائمًا ما تم تعلمه وما هو قادم."], ["النمو", "خطوات صغيرة ثابتة تصنع فرقًا مع الوقت."]], serveT: "من نخدم", serve: ["الأطفال الناطقون بالعربية", "الأطفال المسلمون غير العرب", "الأسر العربية في الخارج", "أولياء الأمور الباحثون عن معلمين مؤهلين"], storyNote: "قصة التأسيس تُستبدل بكلمات العميل نفسه." },
    how: { title: "كيف نعمل", lead: "خطوات بسيطة لولي الأمر، وفصل مركّز للطفل.", classT: "داخل فصل نبتة", classItems: [["board", "سبورة تفاعلية", "يكتب المعلم ويشرح، ويكتب طفلك عندما يسمح له المعلم."], ["file", "مواد الدرس المشتركة", "صفحات PDF يظللها المعلم ويكتب عليها مباشرة."], ["video", "صوت وصورة واضحان", "يرى المعلم والطفل ويسمع كل منهما الآخر طوال الحصة."], ["chart", "ملخص الحصة", "ملاحظات وواجب وتقدم بعد كل حصة."]], needT: "ماذا تحتاج", need: ["لابتوب أو كمبيوتر أو جهاز لوحي (مستحسن)", "كاميرا وميكروفون وسماعات", "اتصال إنترنت مستقر", "مكان هادئ وإضاءة جيدة"], parentT: "ماذا يرى ولي الأمر", parent: ["الحصص القادمة والرصيد المتبقي", "الحضور وملاحظات المعلم", "حالة الواجبات", "تقدم حفظ القرآن"] },
    teachers: { title: "معلمونا", lead: "قلب نبتة. تُنشر ملفات المعلمين هنا بعد اعتمادهم.", joinT: "هل أنت معلم قرآن أو لغة عربية؟", joinD: "انضم إلى نبتة وعلّم أطفالًا حول العالم من بيتك.", joinB: "قدّم طلب تدريس" },
    pricing: { title: "الباقات والأسعار", lead: "باقات شهرية واضحة. كل حصة 30 دقيقة، فردية مع معلم مؤهل.", warn: "الأسعار وعدد الحصص والمدد أدناه بيانات مؤقتة، ولا يمثل أي شيء في هذه الصفحة عرضًا تجاريًا.", pk: [["البداية", false], ["الأساسية", true], ["المكثفة", false]], pop: "مُوصى بها", perMonth: "شهريًا", lessons: "حصة", minutes: "دقيقة للحصة", period: "صالحة لمدة 30 يوم", choose: "اختر الباقة", payT: "طرق الدفع", payD: "ادفع بإنستاباي أو فودافون كاش وارفع صورة التحويل، وبنفعّل الباقة بعد التأكد.", payEg: "مصر", payIntl: "دوليًا", card: "بطاقة خصم / ائتمان", incl: ["حصص مباشرة وفردية", "ملاحظات المعلم بعد كل حصة", "متابعة الواجبات والتقدم", "الدخول إلى بوابة ولي الأمر"], renew: "التجديد يدوي. التأجيل لحد قبل الحصة بـ8 ساعات. أول غيابين في الباقة مش بيتخصموا." },
    contact: { title: "تواصل معنا", lead: "لديك سؤال عن البرامج أو المعلمين أو المواعيد؟ أرسل لنا رسالة.", name: "الاسم", email: "البريد الإلكتروني", phone: "رقم واتساب", topic: "الموضوع", topics: ["البرامج", "الحصة التجريبية", "الباقات والدفع", "التدريس في نبتة", "موضوع آخر"], msg: "الرسالة", send: "إرسال الرسالة", sent: "تم استلام رسالتك", sentD: "شكرًا لك. سنرد عبر البريد الإلكتروني [[مدة الرد بانتظار التأكيد]].", again: "إرسال رسالة أخرى", errName: "من فضلك اكتب اسمك.", errEmail: "من فضلك اكتب بريدًا إلكترونيًا صحيحًا.", errMsg: "من فضلك اكتب رسالة قصيرة." },
    faq: { title: "الأسئلة الشائعة", lead: "لم تجد إجابتك؟ تواصل معنا." }
  },
  auth: {
    loginT: "أهلًا بعودتك", loginL: "سجّل الدخول إلى حسابك في نبتة.", parentTeacher: "ولي أمر أو معلم", student: "طالب",
    email: "البريد الإلكتروني أو الجوال", password: "كلمة المرور", forgot: "نسيت كلمة المرور؟", login: "تسجيل الدخول", noAcc: "جديد في نبتة؟", create: "أنشئ حسابًا",
    childCode: "رمز الطفل", childCodeH: "تجده في تطبيق نبتة لدى ولي أمرك.", pin: "الرقم السري (٤ أرقام)", studentNote: "يدخل الأطفال برمز ينشئه ولي الأمر [[طريقة دخول الطفل بانتظار التأكيد]].",
    loginErr: "البريد أو كلمة المرور غير صحيحة. حاول مرة أخرى أو أعد تعيين كلمة المرور.",
    chooseT: "أنشئ حسابك", chooseL: "من ينضم إلى نبتة؟", parent: "أنا ولي أمر", parentD: "سجّل، وأضف أبناءك، واحجز حصة تجريبية مجانية.", teacher: "أنا معلم", teacherD: "قدّم لتدريس القرآن أو العربية أو أساسيات الإسلام.", studentInfo: "ينضم الطلاب عن طريق ولي الأمر، فهو من ينشئ الحساب ويضيف كل طفل.",
    sideT: "كل طفل بذرة.", sideL: "انضم إلى أسر حول العالم تنمو مع نبتة.", sideList: ["حصة تجريبية مجانية [[حسب سياسة التجربة]]", "تعليم فردي مع معلم مؤهل", "تقدّم تتابعه بوضوح"]
  },
  reg: {
    steps: ["حسابك", "التحقق", "طفلك", "البرنامج والأهداف", "المستوى", "المواعيد"], of: "الخطوة {n} من {t}",
    s1T: "أنشئ حساب ولي الأمر", s1L: "من هنا تدير الأبناء والحصص والمدفوعات.",
    name: "الاسم الكامل", email: "البريد الإلكتروني", phone: "الجوال / واتساب", phoneH: "لإرسال تذكيرات الحصص.", pass: "كلمة المرور", passH: "٨ أحرف على الأقل.", uiLang: "اللغة المفضلة", country: "بلد الإقامة", tz: "المنطقة الزمنية", tzH: "تم تحديدها من جهازك. ستظهر كل المواعيد بهذا التوقيت.", terms: "أوافق على شروط الاستخدام وسياسة الخصوصية",
    s2T: "تحقق من بريدك", s2L: "أرسلنا رمزًا من ٦ أرقام إلى", resend: "إعادة إرسال الرمز", resendIn: "إعادة الإرسال خلال {s} ث", wrong: "الرمز غير صحيح. راجعه وحاول مرة أخرى.", demoCode: "نموذج أولي: أي ٦ أرقام تعمل، و000000 تعرض حالة الخطأ.",
    s3T: "حدّثنا عن طفلك", s3L: "يمكنك إضافة أبناء آخرين لاحقًا من بوابة ولي الأمر.", cName: "اسم الطفل", age: "الفئة العمرية", ages: ["٤–٦", "٧–٩", "١٠–١٢", "١٣–١٥"], ageNote: "الفئات العمرية [[بانتظار التأكيد]]", cLang: "اللغة الأقوى لدى الطفل", langs: ["العربية", "الإنجليزية", "الاثنتان", "أخرى"], gender: "الطفل", genders: ["ولد", "بنت"], genderH: "يساعدنا على ترشيح المعلم المناسب [[سياسة الترشيح بانتظار التأكيد]].",
    s4T: "ماذا يتعلم {c}؟", s4L: "اختر البرنامج الأساسي الآن، ويمكنك إضافة غيره لاحقًا.", goals: "الأهداف (اختياري)", goalList: ["قراءة القرآن بشكل صحيح", "حفظ جزء عمّ", "فهم العربية", "التحدث بالعربية", "تعلّم الصلاة", "الآداب الإسلامية"],
    s5T: "من أين يبدأ {c}؟", s5L: "لا تقلق من الدقة، فالمعلم يؤكد المستوى في الحصة التجريبية.", arLvl: "مستوى العربية", arLvls: [["مبتدئ", "لا يقرأ الحروف بعد"], ["قارئ مبتدئ", "يعرف الحروف ويقرأ ببطء"], ["قارئ", "يقرأ بالتشكيل"], ["متمكن", "يقرأ ويفهم"]], qLvl: "مستوى القرآن", qLvls: [["البداية", "لم يبدأ الحفظ"], ["قصار السور", "بعض جزء عمّ"], ["جزء عمّ", "معظم جزء عمّ أو كله"], ["متقدم", "أكثر من جزء"]], notSure: "لست متأكدًا، دع المعلم يحدد",
    s6T: "متى يكون {c} متاحًا عادةً؟", s6L: "يساعدنا ذلك على اقتراح مواعيد التجربة والمعلم المناسب.", days: "الأيام المفضلة", dayList: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"], times: "الفترة المفضلة", timeList: ["صباحًا", "بعد الظهر", "مساءً"], finish: "حفظ ومتابعة",
    checking: "جارٍ التحقق من أهلية الحصة التجريبية…", eligT: "{c} مؤهل لحصة تجريبية مجانية", eligL: "احجزها الآن، أو انتقل إلى بوابة ولي الأمر واحجز لاحقًا.", notEligT: "الحصة التجريبية غير متاحة لـ {c}", notEligL: "استُخدمت الحصة التجريبية لهذا الحساب من قبل [[سياسة التجربة بانتظار التأكيد]]. يمكنك اختيار باقة بدلًا من ذلك.", bookNow: "احجز الحصة المجانية", later: "سأحجز لاحقًا", seePk: "عرض الباقات",
    errReq: "هذا الحقل مطلوب.", errEmail: "اكتب بريدًا إلكترونيًا صحيحًا.", errPass: "استخدم ٨ أحرف على الأقل.", errTerms: "يجب الموافقة للمتابعة.", errPick: "اختر خيارًا واحدًا.", errDays: "اختر يومًا واحدًا على الأقل."
  },
  trial: {
    introT: "الحصة التجريبية المجانية", introL: "لقاء أول مريح بين {c} ومعلم من نبتة.", what: "ماذا يحدث في الحصة التجريبية", whatList: ["يتعرف المعلم على {c}", "تحديد مستوى قصير وودّي", "تجربة حصة حقيقية", "خطة مقترحة تُرسل إليك"], dur: "المدة", durV: "[[مدة الحصة التجريبية]]", start: "اختر الموعد",
    progT: "البرنامج", pickT: "اختر اليوم والوقت", tzNote: "المواعيد بتوقيت {tz}", change: "تغيير", loading: "جارٍ تحميل المواعيد المتاحة…", noSlots: "لا توجد مواعيد متاحة في هذا اليوم. جرّب يومًا آخر.", sampleNote: "مواعيد افتراضية للنموذج الأولي.",
    reviewT: "راجع الحجز", child: "الطفل", program: "البرنامج", date: "التاريخ", time: "الوقت", duration: "المدة", teacher: "المعلم", teacherV: "يُحدَّد بعد الحجز", confirm: "تأكيد الحجز", edit: "تعديل", reviewNote: "يمكنك تغيير الموعد من بوابة ولي الأمر [[مهلة التعديل بانتظار التأكيد]].",
    takenT: "تم حجز هذا الموعد للتو", takenL: "حجز شخص آخر هذا الموعد قبل لحظات. اختر وقتًا آخر من فضلك.", failT: "لم نتمكن من إتمام الحجز", failL: "تحقق من الاتصال وحاول مرة أخرى. لم يتم خصم أي مبلغ.", retry: "حاول مرة أخرى",
    okT: "تم حجز الحصة التجريبية", okL: "أرسلنا التفاصيل إلى بريدك وواتساب.", addCal: "أضف إلى التقويم", portal: "بوابة ولي الأمر", prepT: "قبل الحصة", prep: ["اختبر الكاميرا والميكروفون من فحص الجهاز", "اختر مكانًا هادئًا بإضاءة جيدة", "ادخل قبل الموعد بـ ٥ دقائق من بوابة ولي الأمر [[نافذة الدخول بانتظار التأكيد]]"], check: "فحص الجهاز",
    simTaken: "محاكاة: الموعد محجوز", simFail: "محاكاة: خطأ في الشبكة", simNot: "محاكاة: غير مؤهل"
  },
  tapp: {
    steps: ["الحساب", "الملف", "التدريس", "الإتاحة", "المراجعة"], t1: "قدّم للتدريس في نبتة", l1: "أنشئ حساب معلم لبدء الطلب.",
    t2: "ملفك التدريسي", country: "الدولة", langs: "لغات التدريس", bio: "نبذة قصيرة", bioH: "قد يراها أولياء الأمور [[سياسة الملف العام بانتظار التأكيد]].",
    t3: "ماذا تدرّس؟", subjects: "البرامج", quals: "المؤهلات", qualsH: "ارفع الشهادات مثل الإجازة أو الشهادات الجامعية. المستندات المطلوبة [[بانتظار التأكيد]].", upload: "رفع الملفات", uploadH: "PDF أو صورة، بحد أقصى [[الحجم]] للملف", exp: "سنوات تدريس الأطفال", expList: ["أقل من سنة", "١–٣", "٣–٥", "+٥"],
    t4: "متى يمكنك التدريس؟", t4L: "حدد أوقاتك الأسبوعية بتوقيتك، ويمكنك تعديلها لاحقًا.",
    t5: "المراجعة والإرسال", t5L: "سيراجع فريقنا طلبك ويتواصل معك بشأن حصة تدريسية تجريبية [[الإجراءات بانتظار التأكيد]].", submit: "إرسال الطلب",
    doneT: "تم إرسال طلبك", doneL: "شكرًا لك. سنراسلك بالبريد عند مراجعة طلبك [[مدة المراجعة بانتظار التأكيد]].", status: "الحالة", statusV: "قيد المراجعة"
  },
  ttl: { home: "الرئيسية", programs: "البرامج", quran: "تحفيظ القرآن", arabic: "العربية للأطفال", foundations: "أساسيات الإسلام", about: "عن نبتة", how: "كيف نعمل", teachers: "المعلمون", pricing: "الباقات", faq: "الأسئلة الشائعة", contact: "تواصل معنا", login: "تسجيل الدخول", register: "التسجيل", trial: "الحصة التجريبية", teach: "طلب تدريس" }
}
};
