import pptxgen from "pptxgenjs";

const GREEN_DEEP = "1F3D2E";
const GREEN = "2C5F4A";
const GOLD = "C9A961";
const CREAM = "FAF7EE";
const TEXT_DARK = "1F3D2E";
const MUTED = "6B7C72";

type Slide = pptxgen.Slide;

/* helpers */
function addBrand(slide: Slide, dark: boolean) {
  const txtColor = dark ? CREAM : GREEN_DEEP;
  slide.addShape("roundRect", {
    x: 0.4,
    y: 0.3,
    w: 0.4,
    h: 0.4,
    fill: { color: dark ? GOLD : GREEN },
    line: { type: "none" },
    rectRadius: 0.08,
  });
  slide.addText("د", {
    x: 0.4,
    y: 0.3,
    w: 0.4,
    h: 0.4,
    fontSize: 18,
    bold: true,
    color: dark ? GREEN_DEEP : CREAM,
    align: "center",
    valign: "middle",
    fontFace: "Tajawal",
  });
  slide.addText("تطبيق الدال · 2030", {
    x: 0.9,
    y: 0.3,
    w: 3,
    h: 0.4,
    fontSize: 10,
    color: txtColor,
    fontFace: "Tajawal",
    valign: "middle",
  });
}

function addPageNum(slide: Slide, n: number, total: number, dark: boolean) {
  slide.addText(`${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, {
    x: 0,
    y: 7.2,
    w: 13.33,
    h: 0.3,
    fontSize: 9,
    color: dark ? CREAM : MUTED,
    fontFace: "Courier New",
    align: "center",
  });
}

export async function generatePptx() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
  pres.rtlMode = true;
  pres.title = "عرض تطبيق الدال";
  pres.author = "فريق الدال";

  const total = 12;

  // ===== Slide 1: Cover =====
  let s = pres.addSlide();
  s.background = { color: GREEN_DEEP };
  // gold glow circle
  s.addShape("ellipse", {
    x: 5.5, y: 1.0, w: 2.5, h: 2.5,
    fill: { color: GOLD, transparency: 70 },
    line: { type: "none" },
  });
  s.addText("د", {
    x: 5.5, y: 1.0, w: 2.5, h: 2.5,
    fontSize: 140, bold: true, color: GOLD,
    align: "center", valign: "middle", fontFace: "Tajawal",
  });
  s.addText("مشروع تخرج · 1447هـ", {
    x: 0, y: 3.7, w: 13.33, h: 0.4,
    fontSize: 12, color: GOLD, align: "center",
    fontFace: "Tajawal", charSpacing: 4,
  });
  s.addText([
    { text: "تطبيق ", options: { color: CREAM } },
    { text: "الدال", options: { color: GOLD } },
  ], {
    x: 0, y: 4.1, w: 13.33, h: 1.2,
    fontSize: 72, bold: true, align: "center",
    fontFace: "Amiri",
  });
  s.addText("«مَن دَلَّ على خيرٍ فله مثل أجر فاعله»", {
    x: 0, y: 5.4, w: 13.33, h: 0.5,
    fontSize: 20, italic: true, color: "E8DCC0",
    align: "center", fontFace: "Amiri",
  });
  s.addText("منصة رقمية متكاملة تربط الطالبات والمعلمات والإدارة في الثانوية الثالثة بعنيزة", {
    x: 1.5, y: 6.0, w: 10.33, h: 0.6,
    fontSize: 14, color: "C9D4CC", align: "center",
    fontFace: "Tajawal",
  });
  addPageNum(s, 1, total, true);

  // ===== Slide 2: Identity =====
  s = pres.addSlide();
  s.background = { color: CREAM };
  addBrand(s, false);
  s.addText("01 · الهوية والرؤية", {
    x: 7, y: 0.35, w: 5.8, h: 0.3,
    fontSize: 10, color: GREEN, align: "left",
    fontFace: "Tajawal", charSpacing: 4,
  });
  s.addText("اسمٌ من الحديث، رمزٌ من الأرض، رؤيةٌ نحو 2030", {
    x: 0.6, y: 1.3, w: 12.13, h: 1.1,
    fontSize: 38, bold: true, color: GREEN_DEEP,
    align: "right", fontFace: "Amiri",
  });

  const identityItems = [
    { t: "المعنى", d: "مستوحى من الحديث النبوي «مَن دلّ على خير فله مثل أجر فاعله»" },
    { t: "الشعار", d: "نخلتان وساعة محافظة عنيزة، مع رمز 20:30 الذي يجمع بين الزمن ورؤية المملكة" },
    { t: "الهدف", d: "تقليل الورق، تنظيم المهام، ودعم التواصل الرقمي بين منسوبات المدرسة" },
  ];
  identityItems.forEach((item, i) => {
    const y = 2.7 + i * 1.3;
    s.addShape("roundRect", {
      x: 0.6, y, w: 12.13, h: 1.1,
      fill: { color: "FFFFFF" }, line: { color: "E8DCC0", width: 1 },
      rectRadius: 0.1,
    });
    s.addShape("ellipse", {
      x: 11.8, y: y + 0.3, w: 0.5, h: 0.5,
      fill: { color: GOLD }, line: { type: "none" },
    });
    s.addText(item.t, {
      x: 7.5, y: y + 0.15, w: 4.0, h: 0.4,
      fontSize: 16, bold: true, color: GREEN_DEEP, align: "right", fontFace: "Tajawal",
    });
    s.addText(item.d, {
      x: 0.8, y: y + 0.55, w: 10.7, h: 0.5,
      fontSize: 12, color: MUTED, align: "right", fontFace: "Tajawal",
    });
  });
  addPageNum(s, 2, total, false);

  // ===== Slide 3: Problem =====
  s = pres.addSlide();
  s.background = { color: CREAM };
  addBrand(s, false);
  s.addText("02 · لماذا الدال؟", {
    x: 7, y: 0.35, w: 5.8, h: 0.3,
    fontSize: 10, color: GREEN, align: "left", fontFace: "Tajawal", charSpacing: 4,
  });
  s.addText("المشكلة التي نحلّها", {
    x: 0.6, y: 1.3, w: 12.13, h: 0.7,
    fontSize: 36, bold: true, color: GREEN_DEEP, align: "center", fontFace: "Amiri",
  });
  s.addText("البيئة المدرسية التقليدية تعاني من تشتّت في الورق وفقدان للتواصل المنظم", {
    x: 1, y: 2.1, w: 11.33, h: 0.5,
    fontSize: 14, color: MUTED, align: "center", fontFace: "Tajawal",
  });
  const problems = [
    { t: "تكدّس الورق", d: "أوراق الواجبات والمشاريع والأعذار تضيع وتُهدر يومياً" },
    { t: "ضعف التواصل", d: "صعوبة وصول الطالبات للمعلمات خارج الحصة" },
    { t: "تشتّت المهام", d: "لا يوجد مكان موحّد للجدول والاختبارات والمراجعات" },
  ];
  problems.forEach((p, i) => {
    const x = 0.6 + i * 4.18;
    s.addShape("roundRect", {
      x, y: 3.0, w: 3.95, h: 2.5,
      fill: { color: "FFFFFF" }, line: { color: "E8DCC0", width: 1 },
      rectRadius: 0.15,
    });
    s.addShape("roundRect", {
      x: x + 1.55, y: 3.25, w: 0.85, h: 0.85,
      fill: { color: "E8F0EA" }, line: { type: "none" }, rectRadius: 0.15,
    });
    s.addText(`0${i + 1}`, {
      x: x + 1.55, y: 3.25, w: 0.85, h: 0.85,
      fontSize: 22, bold: true, color: GREEN, align: "center", valign: "middle", fontFace: "Tajawal",
    });
    s.addText(p.t, {
      x: x + 0.2, y: 4.25, w: 3.55, h: 0.4,
      fontSize: 18, bold: true, color: GREEN_DEEP, align: "center", fontFace: "Tajawal",
    });
    s.addText(p.d, {
      x: x + 0.3, y: 4.7, w: 3.35, h: 0.7,
      fontSize: 11, color: MUTED, align: "center", fontFace: "Tajawal",
    });
  });
  s.addShape("roundRect", {
    x: 0.6, y: 5.9, w: 12.13, h: 0.9,
    fill: { color: GREEN }, line: { type: "none" }, rectRadius: 0.15,
  });
  s.addText("✦  الحل: منصة واحدة، ثلاث واجهات، رؤية واحدة", {
    x: 0.6, y: 5.9, w: 12.13, h: 0.9,
    fontSize: 16, bold: true, color: CREAM, align: "center", valign: "middle", fontFace: "Tajawal",
  });
  addPageNum(s, 3, total, false);

  // ===== Slide 4: Tech =====
  s = pres.addSlide();
  s.background = { color: GREEN_DEEP };
  addBrand(s, true);
  s.addText("03 · البنية التقنية", {
    x: 7, y: 0.35, w: 5.8, h: 0.3,
    fontSize: 10, color: GOLD, align: "left", fontFace: "Tajawal", charSpacing: 4,
  });
  s.addText("البنية التقنية ونظام التسجيل", {
    x: 0.6, y: 1.2, w: 12.13, h: 0.7,
    fontSize: 36, bold: true, color: CREAM, align: "right", fontFace: "Amiri",
  });
  s.addText("تم بناء التطبيق باستخدام منصات No-Code حديثة لسرعة التطوير", {
    x: 0.6, y: 1.95, w: 12.13, h: 0.4,
    fontSize: 14, color: "C9D4CC", align: "right", fontFace: "Tajawal",
  });

  // Centered card: login system
  s.addShape("roundRect", {
    x: 2.5, y: 2.7, w: 8.33, h: 4.2,
    fill: { color: GOLD }, line: { type: "none" }, rectRadius: 0.2,
  });
  s.addText("نظام التسجيل المميّز", {
    x: 2.8, y: 2.95, w: 7.73, h: 0.5,
    fontSize: 22, bold: true, color: GREEN_DEEP, align: "right", fontFace: "Tajawal",
  });
  s.addText("رمز فريد لكل نوع من المستخدمات يضمن الأمان وسهولة التمييز:", {
    x: 2.8, y: 3.5, w: 7.73, h: 0.4,
    fontSize: 12, color: GREEN_DEEP, align: "right", fontFace: "Tajawal",
  });
  ["T · حسابات المعلمات (Teacher)", "S · حسابات الطالبات (Student)"].forEach((txt, i) => {
    const y = 4.1 + i * 1.3;
    s.addShape("roundRect", {
      x: 2.8, y, w: 7.73, h: 1.1,
      fill: { color: CREAM }, line: { type: "none" }, rectRadius: 0.1,
    });
    s.addShape("roundRect", {
      x: 9.6, y: y + 0.2, w: 0.8, h: 0.7,
      fill: { color: GREEN }, line: { type: "none" }, rectRadius: 0.08,
    });
    s.addText(i === 0 ? "T" : "S", {
      x: 9.6, y: y + 0.2, w: 0.8, h: 0.7,
      fontSize: 28, bold: true, color: CREAM, align: "center", valign: "middle",
    });
    s.addText(txt, {
      x: 2.9, y: y + 0.3, w: 6.6, h: 0.5,
      fontSize: 14, bold: true, color: GREEN_DEEP, align: "right", fontFace: "Tajawal", valign: "middle",
    });
  });
  addPageNum(s, 4, total, true);

  // Generic content slide builder for the remaining slides
  function contentSlide(eyebrow: string, titleText: string, lead: string, items: { t: string; d: string }[], slideNum: number, dark = false) {
    const sl = pres.addSlide();
    sl.background = { color: dark ? GREEN_DEEP : CREAM };
    addBrand(sl, dark);
    sl.addText(eyebrow, {
      x: 7, y: 0.35, w: 5.8, h: 0.3,
      fontSize: 10, color: dark ? GOLD : GREEN, align: "left", fontFace: "Tajawal", charSpacing: 4,
    });
    sl.addText(titleText, {
      x: 0.6, y: 1.2, w: 12.13, h: 0.8,
      fontSize: 34, bold: true, color: dark ? CREAM : GREEN_DEEP, align: "right", fontFace: "Amiri",
    });
    sl.addText(lead, {
      x: 0.6, y: 2.05, w: 12.13, h: 0.5,
      fontSize: 13, color: dark ? "C9D4CC" : MUTED, align: "right", fontFace: "Tajawal",
    });
    const cols = items.length <= 3 ? items.length : 3;
    const rows = Math.ceil(items.length / cols);
    const cardW = (12.13 - (cols - 1) * 0.25) / cols;
    const cardH = rows === 1 ? 4 : (4.4 - (rows - 1) * 0.25) / rows;
    items.forEach((it, i) => {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = 0.6 + c * (cardW + 0.25);
      const y = 2.85 + r * (cardH + 0.25);
      sl.addShape("roundRect", {
        x, y, w: cardW, h: cardH,
        fill: { color: dark ? "2A4A3A" : "FFFFFF" },
        line: { color: dark ? "3A5A4A" : "E8DCC0", width: 1 },
        rectRadius: 0.15,
      });
      sl.addShape("roundRect", {
        x: x + cardW - 0.85, y: y + 0.25, w: 0.6, h: 0.6,
        fill: { color: dark ? GOLD : "E8F0EA" }, line: { type: "none" }, rectRadius: 0.1,
      });
      sl.addText(it.t, {
        x: x + 0.2, y: y + 0.3, w: cardW - 1.0, h: 0.5,
        fontSize: 15, bold: true, color: dark ? CREAM : GREEN_DEEP,
        align: "right", fontFace: "Tajawal",
      });
      sl.addText(it.d, {
        x: x + 0.2, y: y + 1.0, w: cardW - 0.4, h: cardH - 1.2,
        fontSize: 11, color: dark ? "C9D4CC" : MUTED,
        align: "right", fontFace: "Tajawal", valign: "top",
      });
    });
    addPageNum(sl, slideNum, total, dark);
  }

  // ===== Slide 5: Home preview =====
  contentSlide(
    "04 · الواجهة الرئيسية",
    "بوابة موحّدة لكل المنسوبات",
    "صفحة هبوط أنيقة تستقبل الطالبة والمعلمة والإدارية وتقودها إلى لوحتها المخصّصة.",
    [
      { t: "تقويم ذكي", d: "جدولك الدراسي وكل مواعيدك في مكان واحد" },
      { t: "بنك الملخصات", d: "ملفات المعلمات وملخصات الزميلات في متناولك" },
      { t: "تواصل مباشر", d: "راسلي معلماتك وسلّمي مشاريعك بسهولة" },
      { t: "مركز GVOX", d: "بوابتك إلى عالم الذكاء الاصطناعي" },
    ],
    5
  );

  // ===== Slide 6: Student =====
  contentSlide(
    "05 · واجهة الطالبة",
    "واجهة الطالبة · رحلة دراسية ذكية",
    "كل ما تحتاجه الطالبة في مكان واحد، من الجدول إلى لوحة الشرف.",
    [
      { t: "التقويم الدراسي", d: "كل المواعيد والاختبارات والمشاريع في مكان واحد" },
      { t: "تسليم الواجبات", d: "رفع الملفات إلكترونياً والتأكد من الاستلام" },
      { t: "التواصل مع المعلمات", d: "محادثة مباشرة وآمنة مع طاقم التدريس" },
      { t: "رفع الأعذار الطبية", d: "إرسال الأعذار رقمياً ومتابعة حالتها" },
      { t: "نظام النقاط", d: "تحفيز التميّز الأكاديمي عبر لوحة الشرف" },
      { t: "بنك الملخصات", d: "وصول لملخصات المعلمات ومراجعات الزميلات" },
    ],
    6
  );

  // ===== Slide 7: Teacher =====
  contentSlide(
    "06 · واجهة المعلمة",
    "واجهة المعلمة · أدوات تدريس متكاملة",
    "تمكين المعلمة من إدارة فصلها بكفاءة وتفاعل أعلى.",
    [
      { t: "إضافة الاختبارات والمهام", d: "إنشاء وتوزيع الواجبات على الفصول بسرعة" },
      { t: "استلام وتقييم المشاريع", d: "مراجعة الأعمال إلكترونياً ووضع الدرجات" },
      { t: "رفع الملخصات", d: "إثراء بنك الملخصات بمواد تعليمية مرتّبة" },
      { t: "متابعة الطالبات", d: "ردود سريعة على الاستفسارات ومتابعة التقدّم" },
      { t: "تقارير الأداء", d: "نظرة شاملة على أداء كل فصل وطالبة" },
      { t: "تواصل مع الإدارة", d: "قنوات مباشرة لتنسيق العمل المدرسي" },
    ],
    7
  );

  // ===== Slide 8: Admin =====
  contentSlide(
    "07 · الواجهة الإدارية",
    "الواجهة الإدارية · إشراف وتنظيم شامل",
    "أدوات الإدارة لإدارة المدرسة بسلاسة وسرعة.",
    [
      { t: "نشر التعاميم والأخبار", d: "وصول فوري لكل المنسوبات بالإعلانات الرسمية" },
      { t: "الإشراف العام", d: "إدارة الحسابات وصلاحيات الوصول للنظام" },
      { t: "مراجعة الأعذار", d: "اعتماد الأعذار الطبية ومتابعتها مركزياً" },
      { t: "متابعة بلاغات الصيانة", d: "استلام البلاغات وتحويلها للجهات المختصة" },
    ],
    8
  );

  // ===== Slide 9: GVOX overview =====
  s = pres.addSlide();
  s.background = { color: GREEN_DEEP };
  addBrand(s, true);
  s.addText("08 · مركز GVOX · نظرة عامة", {
    x: 7, y: 0.35, w: 5.8, h: 0.3,
    fontSize: 10, color: GOLD, align: "left", fontFace: "Tajawal", charSpacing: 4,
  });
  s.addText("مركز الابتكار والمستقبل", {
    x: 0.6, y: 1.3, w: 12.13, h: 0.4,
    fontSize: 11, color: GOLD, align: "right", fontFace: "Tajawal", charSpacing: 3,
  });
  s.addText([
    { text: "متحف ", options: { color: CREAM } },
    { text: "GVOX ", options: { color: GOLD } },
    { text: "للذكاء الاصطناعي", options: { color: CREAM } },
  ], {
    x: 0.6, y: 1.7, w: 12.13, h: 1.2,
    fontSize: 38, bold: true, align: "right", fontFace: "Amiri",
  });
  s.addText("مركز معماري كرويّ متطوّر، واجهته الخارجية شاشة عرض ضخمة تنبض بالبيانات الحيّة وتجعله معلماً تقنياً يجذب الزوّار حتى قبل دخولهم.", {
    x: 0.6, y: 3.0, w: 6.5, h: 1.4,
    fontSize: 13, color: "C9D4CC", align: "right", fontFace: "Tajawal",
  });
  [
    "تصميم كروي زجاجي يعمل كشاشة عرض عملاقة",
    "بثّ بيانات فورية وعروض بصرية للذكاء الاصطناعي",
    "إبراز المشاريع الطلابية المتميّزة على الواجهة",
    "معلم تقني بارز يجذب الزوّار من الخارج",
  ].forEach((t, i) => {
    const y = 4.5 + i * 0.5;
    s.addShape("ellipse", {
      x: 6.7, y: y + 0.07, w: 0.25, h: 0.25,
      fill: { color: GOLD }, line: { type: "none" },
    });
    s.addText(t, {
      x: 0.6, y, w: 6.0, h: 0.4,
      fontSize: 12, color: CREAM, align: "right", fontFace: "Tajawal", valign: "middle",
    });
  });
  s.addShape("roundRect", {
    x: 7.5, y: 2.7, w: 5.3, h: 4.0,
    fill: { color: GOLD, transparency: 80 }, line: { color: GOLD, width: 2 }, rectRadius: 0.2,
  });
  s.addText("[ صورة المبنى الكروي GVOX ]", {
    x: 7.5, y: 4.4, w: 5.3, h: 0.5,
    fontSize: 14, color: GOLD, align: "center", fontFace: "Courier New",
  });
  s.addText("GVOX · EXTERIOR", {
    x: 7.5, y: 4.9, w: 5.3, h: 0.3,
    fontSize: 10, color: "C9D4CC", align: "center", fontFace: "Courier New",
  });
  addPageNum(s, 9, total, true);

  // ===== Slide 10: GVOX services & integration =====
  contentSlide(
    "09 · GVOX · الخدمات والتكامل",
    "من المختبر إلى المنصة · حلقة وصل مع الدال",
    "خدمات تقنية متكاملة تربط مركز GVOX بتطبيق الدال لاحتضان الطلاب المبادرين.",
    [
      { t: "مختبرات الأبحاث", d: "مرافق مجهّزة بأحدث التقنيات لتجارب البرمجة والذكاء الاصطناعي" },
      { t: "متحف التطور الرقمي", d: "مساحات تستعرض تاريخ التقنية وأسس الذكاء الاصطناعي" },
      { t: "منصة احتضان الابتكار", d: "حلقة وصل داخل الدال لدعم الطالب المبادر ومشاركة ملخصاته" },
      { t: "عرض المشاريع المتميّزة", d: "إبراز أعمال الطلاب على الواجهة الرقمية الكروية" },
    ],
    10,
    true
  );

  // ===== Slide 11: Vision 2030 =====
  contentSlide(
    "10 · رؤية 2030",
    "مساهمتنا في رؤية المملكة 2030",
    "تطبيق الدال خطوة عملية ضمن مسيرة التحوّل الرقمي الوطني.",
    [
      { t: "01 · التحوّل الرقمي", d: "استبدال الإجراءات الورقية بحلول رقمية مستدامة" },
      { t: "02 · جودة التعليم", d: "بيئة تعليمية أكثر تنظيماً وتفاعلية" },
      { t: "03 · الاستدامة البيئية", d: "تقليل استهلاك الورق ودعم البيئة الخضراء" },
      { t: "04 · ريادة الأعمال", d: "تشجيع روح المبادرة من الطالبات لمدرستهن" },
      { t: "05 · الهوية الوطنية", d: "ربط التقنية بالموروث الثقافي لعنيزة" },
    ],
    11
  );

  // ===== Slide 11: Team =====
  s = pres.addSlide();
  s.background = { color: CREAM };
  addBrand(s, false);
  s.addText("11 · فريق العمل", {
    x: 7, y: 0.35, w: 5.8, h: 0.3,
    fontSize: 10, color: GREEN, align: "left", fontFace: "Tajawal", charSpacing: 4,
  });
  s.addText("العقول خلف المشروع", {
    x: 0.6, y: 1.2, w: 12.13, h: 0.7,
    fontSize: 34, bold: true, color: GREEN_DEEP, align: "center", fontFace: "Amiri",
  });
  s.addText("ست باحثات شغوفات، تحت إشراف معلّمة ملهمة", {
    x: 0.6, y: 1.95, w: 12.13, h: 0.4,
    fontSize: 13, color: MUTED, align: "center", fontFace: "Tajawal",
  });

  // supervisor
  s.addShape("roundRect", {
    x: 4.66, y: 2.6, w: 4.0, h: 1.7,
    fill: { color: GREEN_DEEP }, line: { type: "none" }, rectRadius: 0.2,
  });
  s.addText("تحت إشراف", {
    x: 4.66, y: 2.7, w: 4.0, h: 0.3,
    fontSize: 9, color: GOLD, align: "center", fontFace: "Tajawal", charSpacing: 3,
  });
  s.addText("أ. أمجاد الونين", {
    x: 4.66, y: 3.05, w: 4.0, h: 0.6,
    fontSize: 24, bold: true, color: CREAM, align: "center", fontFace: "Tajawal",
  });
  s.addText("المشرفة الأكاديمية", {
    x: 4.66, y: 3.7, w: 4.0, h: 0.4,
    fontSize: 11, color: "C9D4CC", align: "center", fontFace: "Tajawal",
  });

  const team = ["سيما السويل", "ريم الصخيبر", "أرين العبودي", "رفيف الطريف", "جمان الجبري", "جوري الصييفي"];
  const cardW = (12.13 - 5 * 0.2) / 6;
  team.forEach((name, i) => {
    const x = 0.6 + i * (cardW + 0.2);
    s.addShape("roundRect", {
      x, y: 4.6, w: cardW, h: 1.8,
      fill: { color: "FFFFFF" }, line: { color: "E8DCC0", width: 1 }, rectRadius: 0.15,
    });
    s.addShape("ellipse", {
      x: x + cardW / 2 - 0.4, y: 4.85, w: 0.8, h: 0.8,
      fill: { color: "E8F0EA" }, line: { type: "none" },
    });
    s.addText(name.charAt(0), {
      x: x + cardW / 2 - 0.4, y: 4.85, w: 0.8, h: 0.8,
      fontSize: 24, bold: true, color: GREEN, align: "center", valign: "middle", fontFace: "Tajawal",
    });
    s.addText(name, {
      x: x + 0.05, y: 5.8, w: cardW - 0.1, h: 0.4,
      fontSize: 11, bold: true, color: GREEN_DEEP, align: "center", fontFace: "Tajawal",
    });
    s.addText("باحثة", {
      x: x + 0.05, y: 6.15, w: cardW - 0.1, h: 0.3,
      fontSize: 9, color: MUTED, align: "center", fontFace: "Tajawal",
    });
  });
  addPageNum(s, 11, total, false);

  // ===== Slide 12: Closing =====
  s = pres.addSlide();
  s.background = { color: GREEN_DEEP };
  s.addShape("ellipse", {
    x: 5.66, y: 0.8, w: 2.0, h: 2.0,
    fill: { color: GOLD, transparency: 60 }, line: { type: "none" },
  });
  s.addText("♡", {
    x: 5.66, y: 0.8, w: 2.0, h: 2.0,
    fontSize: 70, color: GOLD, align: "center", valign: "middle",
  });
  s.addText([
    { text: "شكراً ", options: { color: CREAM } },
    { text: "لإصغائكم", options: { color: GOLD } },
  ], {
    x: 0, y: 3.0, w: 13.33, h: 1.0,
    fontSize: 56, bold: true, align: "center", fontFace: "Amiri",
  });
  s.addText("الدال خطوة صغيرة في رحلة طويلة نحو مدرسة رقمية، خضراء، ومُلهِمة.", {
    x: 1, y: 4.0, w: 11.33, h: 0.5,
    fontSize: 14, color: "C9D4CC", align: "center", fontFace: "Tajawal",
  });
  s.addText("«مَن دلّ على خير فله مثل أجر فاعله»", {
    x: 1, y: 4.5, w: 11.33, h: 0.5,
    fontSize: 16, italic: true, color: GOLD, align: "center", fontFace: "Amiri",
  });

  const stats = [
    { v: "3", l: "واجهات متكاملة" },
    { v: "5", l: "محاور لرؤية 2030" },
    { v: "2030", l: "أفقنا الذي نسعى إليه" },
  ];
  stats.forEach((st, i) => {
    const x = 2.0 + i * 3.3;
    s.addShape("roundRect", {
      x, y: 5.4, w: 3.0, h: 1.4,
      fill: { color: "2A4A3A" }, line: { color: "3A5A4A", width: 1 }, rectRadius: 0.15,
    });
    s.addText(st.v, {
      x, y: 5.5, w: 3.0, h: 0.7,
      fontSize: 36, bold: true, color: GOLD, align: "center", fontFace: "Tajawal",
    });
    s.addText(st.l, {
      x, y: 6.25, w: 3.0, h: 0.4,
      fontSize: 11, color: "C9D4CC", align: "center", fontFace: "Tajawal",
    });
  });
  s.addText("al-dall.lovable.app", {
    x: 0, y: 7.0, w: 13.33, h: 0.3,
    fontSize: 11, color: GOLD, align: "center", fontFace: "Courier New",
  });

  await pres.writeFile({ fileName: "عرض-تطبيق-الدال.pptx" });
}
