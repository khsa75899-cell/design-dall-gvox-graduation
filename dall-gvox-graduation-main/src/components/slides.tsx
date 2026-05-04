import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { SlideShell } from "./SlideShell";
import { ImageSlot } from "./ImageSlot";
import {
  GraduationCap,
  Sparkles,
  Calendar,
  MessageSquare,
  Award,
  ClipboardList,
  Megaphone,
  Wrench,
  FileText,
  Heart,
  Users,
  Building2,
  Code2,
  Palette,
  Lock,
  Target,
  TrendingUp,
  Globe,
  Quote,
} from "lucide-react";

import logoImg from "@/assets/aldall-logo-new.png";
import gvoxNightImg from "@/assets/gvox-night.jpg";
import gvoxDayImg from "@/assets/gvox-museum.png";
import homeImg from "@/assets/2c9af688-bb39-48e8-82d2-ff561aa49946.png";
import studentImg from "@/assets/student-dashboard.jpg";
import teacherImg from "@/assets/teacher-interface.jpeg";
import adminImg from "@/assets/teacher-interface-new.png";

/* ---------- shared atoms ---------- */
function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.6 }}
      className={`text-5xl font-black leading-tight ${className}`}
    >
      {children}
    </motion.h1>
  );
}
function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className={`text-xl leading-relaxed ${className}`}
    >
      {children}
    </motion.p>
  );
}
function FeatureCard({
  icon: Icon,
  title,
  desc,
  delay = 0,
}: {
  icon: typeof GraduationCap;
  title: string;
  desc: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="rounded-2xl bg-card/80 backdrop-blur-sm p-5 shadow-soft ring-1 ring-aldall-green/10 hover:ring-aldall-gold/40 transition-all"
    >
      <div className="h-11 w-11 rounded-xl bg-aldall-green/10 text-aldall-green flex items-center justify-center mb-3">
        <Icon className="h-6 w-6" strokeWidth={1.8} />
      </div>
      <h4 className="font-bold text-base mb-1.5 text-aldall-green-deep">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}

/* ============================================================
   SLIDE 1 — Cover
   ============================================================ */
export function SlideCover() {
  return (
    <SlideShell variant="hero" eyebrow="Vision 2030 · Onaizah">
      <div className="m-auto text-center max-w-4xl">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-8"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-aldall-gold/30 blur-3xl rounded-full" />
            <img
              src={logoImg}
              alt="شعار تطبيق الدال"
              className="relative h-44 w-44 mx-auto object-contain drop-shadow-2xl animate-float"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full bg-aldall-cream/15 backdrop-blur px-4 py-1.5 mb-6 border border-aldall-cream/20"
        >
          <Sparkles className="h-3.5 w-3.5 text-aldall-gold" />
          <span className="text-xs font-medium tracking-widest">مشروع تخرج · ١٤٤٧هـ</span>
        </motion.div>

        <Title className="text-7xl mb-4 text-aldall-cream">
          تطبيق <span className="text-aldall-gold">الدال</span>
        </Title>
        <Lead className="text-aldall-cream/85 mb-2 italic">
          «مَن دَلَّ على خيرٍ فله مثل أجر فاعله»
        </Lead>
        <p className="text-lg text-aldall-cream/70 mt-6 max-w-2xl mx-auto">
          منصة رقمية متكاملة تربط الطالبات والمعلمات والإدارة في الثانوية الثالثة بعنيزة
        </p>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 2 — Identity & Vision
   ============================================================ */
export function SlideIdentity() {
  return (
    <SlideShell variant="cream" eyebrow="01 · الهوية والرؤية">
      <div className="grid grid-cols-2 gap-12 m-auto w-full max-w-6xl">
        <div className="flex flex-col justify-center">
          <span className="text-aldall-gold font-semibold text-sm tracking-widest mb-3">
            مفهوم الهوية
          </span>
          <Title className="mb-6 text-aldall-green-deep">
            اسمٌ من الحديث،<br />
            رمزٌ من الأرض،<br />
            رؤيةٌ نحو <span className="text-gradient-hero">٢٠٣٠</span>
          </Title>
          <div className="space-y-4 mt-4">
            <div className="flex gap-4 items-start">
              <Quote className="h-6 w-6 text-aldall-gold shrink-0 mt-1" />
              <div>
                <p className="font-bold text-aldall-green-deep mb-1">المعنى</p>
                <p className="text-muted-foreground text-base">
                  مستوحى من الحديث النبوي «مَن دلّ على خير فله مثل أجر فاعله»
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Building2 className="h-6 w-6 text-aldall-gold shrink-0 mt-1" />
              <div>
                <p className="font-bold text-aldall-green-deep mb-1">الشعار</p>
                <p className="text-muted-foreground text-base">
                  نخلتان وساعة محافظة عنيزة، مع رمز <strong className="text-aldall-green">20:30</strong> الذي يجمع بين الزمن ورؤية المملكة
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Target className="h-6 w-6 text-aldall-gold shrink-0 mt-1" />
              <div>
                <p className="font-bold text-aldall-green-deep mb-1">الهدف</p>
                <p className="text-muted-foreground text-base">
                  تقليل الورق، تنظيم المهام، ودعم التواصل الرقمي بين منسوبات المدرسة
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-aldall-gold/20 blur-3xl rounded-full" />
            <img
              src={logoImg}
              alt="شعار الدال"
              className="relative h-[420px] w-[420px] object-contain animate-float"
            />
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 3 — Problem statement
   ============================================================ */
export function SlideProblem() {
  return (
    <SlideShell variant="cream" eyebrow="02 · لماذا الدال؟">
      <div className="m-auto w-full max-w-6xl">
        <Title className="text-center mb-3 text-aldall-green-deep">
          المشكلة التي نحلّها
        </Title>
        <Lead className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
          البيئة المدرسية التقليدية تعاني من تشتّت في الورق وفقدان للتواصل المنظم
        </Lead>
        <div className="grid grid-cols-3 gap-6">
          {[
            { icon: FileText, title: "تكدّس الورق", desc: "أوراق الواجبات والمشاريع والأعذار تضيع وتُهدر يومياً" },
            { icon: MessageSquare, title: "ضعف التواصل", desc: "صعوبة وصول الطالبات للمعلمات خارج الحصة" },
            { icon: ClipboardList, title: "تشتّت المهام", desc: "لا يوجد مكان موحّد للجدول والاختبارات والمراجعات" },
          ].map((c, i) => (
            <FeatureCard key={i} {...c} delay={0.1 * (i + 1)} />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10 rounded-2xl bg-gradient-hero p-6 text-center text-aldall-cream shadow-soft"
        >
          <p className="text-lg font-medium">
            <Sparkles className="inline h-5 w-5 text-aldall-gold ml-2" />
            الحل: منصة واحدة، ثلاث واجهات، رؤية واحدة
          </p>
        </motion.div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 4 — Tech & Architecture
   ============================================================ */
export function SlideTech() {
  return (
    <SlideShell variant="dark" eyebrow="03 · البنية التقنية">
      <div className="m-auto w-full max-w-6xl">
        <Title className="text-aldall-cream mb-3">البنية التقنية ونظام التسجيل</Title>
        <Lead className="text-aldall-cream/70 mb-10">
          تم بناء التطبيق باستخدام منصات No-Code حديثة لسرعة التطوير وسهولة التطوير المستقبلي
        </Lead>

        <div className="grid grid-cols-1 gap-6">
          {/* Login system */}
          <div className="rounded-2xl bg-gradient-gold p-8">
            <Lock className="h-8 w-8 text-aldall-green-deep mb-3" />
            <h4 className="font-bold text-2xl mb-4 text-aldall-green-deep">
              نظام التسجيل المميّز
            </h4>
            <p className="text-base text-aldall-green-deep/80 mb-6">
              رمز فريد لكل نوع من المستخدمات يضمن الأمان وسهولة التمييز:
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-aldall-cream/80 p-4 flex items-center gap-4">
                <div className="h-14 w-14 rounded-lg bg-aldall-green text-aldall-cream flex items-center justify-center font-black text-3xl">
                  T
                </div>
                <div>
                  <p className="font-bold text-aldall-green-deep text-lg">حسابات المعلمات</p>
                  <p className="text-sm text-muted-foreground">Teacher · يبدأ الرمز بـ T</p>
                </div>
              </div>
              <div className="rounded-xl bg-aldall-cream/80 p-4 flex items-center gap-4">
                <div className="h-14 w-14 rounded-lg bg-aldall-green text-aldall-cream flex items-center justify-center font-black text-3xl">
                  S
                </div>
                <div>
                  <p className="font-bold text-aldall-green-deep text-lg">حسابات الطالبات</p>
                  <p className="text-sm text-muted-foreground">Student · يبدأ الرمز بـ S</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 5 — Live Home Preview
   ============================================================ */
export function SlideHomePreview() {
  return (
    <SlideShell variant="cream" eyebrow="04 · الواجهة الرئيسية">
      <div className="m-auto w-full max-w-6xl grid grid-cols-5 gap-8 items-center">
        <div className="col-span-2">
          <span className="text-aldall-gold font-semibold text-sm tracking-widest mb-3 block">
            النسخة المنشورة
          </span>
          <Title className="mb-5 text-aldall-green-deep">
            بوابة موحّدة<br />لكل المنسوبات
          </Title>
          <p className="text-muted-foreground text-base leading-relaxed mb-6">
            صفحة هبوط أنيقة تستقبل الطالبة والمعلمة والإدارية، وتقودها إلى لوحتها المخصّصة بنقرة واحدة.
          </p>
          <div className="space-y-2">
            {["تقويم ذكي", "بنك الملخصات", "تواصل مباشر", "مركز GVOX"].map((f) => (
              <div key={f} className="flex items-center gap-2 text-aldall-green-deep">
                <div className="h-1.5 w-1.5 rounded-full bg-aldall-gold" />
                <span className="font-medium">{f}</span>
              </div>
            ))}
          </div>
          <a
            href="https://al-dall.lovable.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-aldall-green/10 hover:bg-aldall-green/20 transition-colors px-4 py-2 cursor-pointer"
          >
            <Globe className="h-4 w-4 text-aldall-green" />
            <code className="text-xs font-mono text-aldall-green-deep underline-offset-2 hover:underline">al-dall.lovable.app</code>
          </a>
        </div>
        <div className="col-span-3">
          <ImageSlot
            src={homeImg}
            alt="الواجهة الرئيسية لتطبيق الدال"
            label="الصفحة الرئيسية"
            aspect="video"
          />
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 6 — Student Interface
   ============================================================ */
export function SlideStudent() {
  return (
    <SlideShell variant="cream" eyebrow="05 · واجهة الطالبة">
      <div className="m-auto w-full max-w-6xl">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-aldall-gold font-semibold text-sm tracking-widest">للطالبات</span>
            <Title className="mt-2 text-aldall-green-deep">
              واجهة الطالبة <span className="text-aldall-gold">·</span> رحلة دراسية ذكية
            </Title>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-aldall-green text-aldall-cream flex items-center justify-center font-black text-2xl shadow-soft">
            S
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left: feature list */}
          <div className="col-span-7 space-y-3">
            {[
              { icon: Calendar, title: "التقويم الدراسي", desc: "كل المواعيد والاختبارات والمشاريع في مكان واحد" },
              { icon: ClipboardList, title: "تسليم الواجبات والمشاريع", desc: "رفع الملفات إلكترونياً والتأكد من الاستلام" },
              { icon: MessageSquare, title: "التواصل مع المعلمات", desc: "محادثة مباشرة وآمنة مع طاقم التدريس" },
              { icon: Heart, title: "رفع الأعذار الطبية", desc: "إرسال الأعذار رقمياً ومتابعة حالتها" },
              { icon: Award, title: "نظام النقاط ولوحة الشرف", desc: "تحفيز التميّز الأكاديمي والسلوكي" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * i }}
                className="flex items-start gap-4 rounded-xl bg-card p-4 shadow-soft ring-1 ring-aldall-green/10"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-aldall-green/10 text-aldall-green flex items-center justify-center">
                  <f.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <h4 className="font-bold text-aldall-green-deep">{f.title}</h4>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Right: screenshot slots */}
          <div className="col-span-5 space-y-4">
            <ImageSlot
              src={studentImg}
              alt="لوحة الطالبة الرئيسية"
              label="لوحة الطالبة الرئيسية"
              aspect="portrait"
            />
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 7 — Teacher Interface
   ============================================================ */
export function SlideTeacher() {
  return (
    <SlideShell variant="cream" eyebrow="06 · واجهة المعلمة">
      <div className="m-auto w-full max-w-6xl">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-aldall-gold font-semibold text-sm tracking-widest">للمعلمات</span>
            <Title className="mt-2 text-aldall-green-deep">
              واجهة المعلمة <span className="text-aldall-gold">·</span> أدوات تدريس متكاملة
            </Title>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-aldall-green text-aldall-cream flex items-center justify-center font-black text-2xl shadow-soft">
            T
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 space-y-4">
            <ImageSlot
              src={teacherImg}
              alt="لوحة المعلمة"
              label="لوحة المعلمة"
              aspect="portrait"
            />
          </div>
          <div className="col-span-7 space-y-3">
            {[
              { icon: ClipboardList, title: "إضافة الاختبارات والمهام", desc: "إنشاء وتوزيع الواجبات على الفصول بسرعة" },
              { icon: Award, title: "استلام وتقييم المشاريع", desc: "مراجعة الأعمال الإلكترونية ووضع الدرجات والتغذية الراجعة" },
              { icon: FileText, title: "رفع الملخصات والمراجعات", desc: "إثراء بنك الملخصات بمواد تعليمية مرتّبة" },
              { icon: MessageSquare, title: "متابعة الطالبات", desc: "ردود سريعة على الاستفسارات ومتابعة التقدّم" },
              { icon: TrendingUp, title: "تقارير الأداء", desc: "نظرة شاملة على أداء كل فصل وكل طالبة" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * i }}
                className="flex items-start gap-4 rounded-xl bg-card p-4 shadow-soft ring-1 ring-aldall-green/10"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-aldall-gold/20 text-aldall-green-deep flex items-center justify-center">
                  <f.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <h4 className="font-bold text-aldall-green-deep">{f.title}</h4>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 8 — Admin Interface
   ============================================================ */
export function SlideAdmin() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const isYes = answer === "yes";
  const isNo = answer === "no";

  // Card states
  const mentorActive = isYes;
  const mentorDimmed = isNo;
  const adminActive = isNo;
  const adminDimmed = isYes;

  return (
    <SlideShell variant="cream" eyebrow="07 · الواجهة الإدارية">
      <div className="m-auto w-full max-w-6xl">
        <div className="text-center mb-6">
          <span className="text-aldall-gold font-semibold text-sm tracking-widest">للإدارة</span>
          <Title className="mt-2 text-aldall-green-deep">
            الواجهة الإدارية · مسارَان حسب الدور
          </Title>
        </div>

        {/* Signup question */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 rounded-2xl border-2 border-aldall-green/30 bg-white/70 p-5 text-center shadow-sm"
        >
          <p className="text-xs font-semibold tracking-widest text-aldall-gold mb-2">
            عند تسجيل حساب إدارة
          </p>
          <p className="text-xl font-bold text-aldall-green-deep mb-3">
            هل أنتِ مرشدة طلابية؟
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setAnswer("yes")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                isYes
                  ? "bg-aldall-green text-white shadow-lg shadow-aldall-green/40 scale-110"
                  : "bg-white border border-aldall-green/40 text-aldall-green-deep hover:bg-aldall-green/10"
              }`}
            >
              نعم
            </button>
            <button
              type="button"
              onClick={() => setAnswer("no")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                isNo
                  ? "bg-aldall-gold text-white shadow-lg shadow-aldall-gold/40 scale-110"
                  : "bg-white border border-aldall-gold/40 text-aldall-green-deep hover:bg-aldall-gold/10"
              }`}
            >
              لا
            </button>
          </div>
          {answer && (
            <motion.p
              key={answer}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-xs text-aldall-green-deep/70"
            >
              {isYes ? "← يتم تفعيل واجهة المرشدة الطلابية" : "← يتم تفعيل الواجهة الإدارية"}
            </motion.p>
          )}
        </motion.div>

        {/* Two role paths */}
        <div className="grid grid-cols-2 gap-5 mb-6">
          {/* مرشدة طلابية */}
          <motion.div
            animate={{
              scale: mentorActive ? 1.03 : mentorDimmed ? 0.97 : 1,
              opacity: mentorDimmed ? 0.4 : 1,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`relative rounded-2xl border-2 p-5 transition-all duration-500 ${
              mentorActive
                ? "border-aldall-green bg-gradient-to-br from-aldall-green/15 to-white shadow-2xl shadow-aldall-green/30 ring-4 ring-aldall-green/20"
                : "border-aldall-green/40 bg-white/80"
            }`}
          >
            {mentorActive && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-aldall-green text-white text-[10px] font-bold tracking-widest shadow-md"
              >
                مفعّلة ✓
              </motion.span>
            )}
            <div className="flex items-center gap-2 mb-3">
              <Heart className={`w-5 h-5 ${mentorActive ? "text-aldall-green animate-pulse" : "text-aldall-green"}`} />
              <h3 className="text-lg font-bold text-aldall-green-deep">المرشدة الطلابية</h3>
            </div>
            <ul className="space-y-2 text-sm text-aldall-green-deep/80">
              <li className="flex items-start gap-2"><MessageSquare className="w-4 h-4 mt-0.5 text-aldall-gold shrink-0" /> بريد المرشدة</li>
              <li className="flex items-start gap-2"><FileText className="w-4 h-4 mt-0.5 text-aldall-gold shrink-0" /> أعذار الغياب</li>
              <li className="flex items-start gap-2"><Megaphone className="w-4 h-4 mt-0.5 text-aldall-gold shrink-0" /> الإعلانات</li>
            </ul>
          </motion.div>

          {/* إدارية عادية */}
          <motion.div
            animate={{
              scale: adminActive ? 1.03 : adminDimmed ? 0.97 : 1,
              opacity: adminDimmed ? 0.4 : 1,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={`relative rounded-2xl border-2 p-5 transition-all duration-500 ${
              adminActive
                ? "border-aldall-gold bg-gradient-to-br from-aldall-gold/15 to-white shadow-2xl shadow-aldall-gold/30 ring-4 ring-aldall-gold/20"
                : "border-aldall-gold/40 bg-white/80"
            }`}
          >
            {adminActive && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-aldall-gold text-white text-[10px] font-bold tracking-widest shadow-md"
              >
                مفعّلة ✓
              </motion.span>
            )}
            <div className="flex items-center gap-2 mb-3">
              <Users className={`w-5 h-5 ${adminActive ? "text-aldall-gold animate-pulse" : "text-aldall-gold"}`} />
              <h3 className="text-lg font-bold text-aldall-green-deep">الإدارية</h3>
            </div>
            <ul className="space-y-2 text-sm text-aldall-green-deep/80">
              <li className="flex items-start gap-2"><Megaphone className="w-4 h-4 mt-0.5 text-aldall-green shrink-0" /> الإعلانات</li>
              <li className="flex items-start gap-2"><FileText className="w-4 h-4 mt-0.5 text-aldall-green shrink-0" /> أعذار الغياب</li>
              <li className="flex items-start gap-2"><Wrench className="w-4 h-4 mt-0.5 text-aldall-green shrink-0" /> بلاغات الصيانة</li>
            </ul>
          </motion.div>
        </div>

      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 9 — GVOX overview (architecture & external screen)
   ============================================================ */
export function SlideGvoxOverview() {
  return (
    <SlideShell variant="dark" eyebrow="08 · مركز GVOX · نظرة عامة">
      <div className="m-auto w-full max-w-6xl grid grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-aldall-gold font-semibold text-sm tracking-widest mb-3 block">
            مركز الابتكار والمستقبل
          </span>
          <Title className="text-aldall-cream mb-5">
            متحف <span className="text-aldall-gold">GVOX</span>
            <br />
            للذكاء الاصطناعي
          </Title>
          <Lead className="text-aldall-cream/75 mb-6">
            مركز معماري كرويّ متطوّر، واجهته الخارجية شاشة عرض ضخمة تنبض بالبيانات الحيّة
            وتجعله معلماً تقنياً يجذب الزوّار حتى قبل دخولهم.
          </Lead>
          <div className="space-y-2.5">
            {[
              { icon: Building2, text: "تصميم كروي زجاجي يعمل كشاشة عرض عملاقة" },
              { icon: Sparkles, text: "بثّ بيانات فورية وعروض بصرية للذكاء الاصطناعي" },
              { icon: Megaphone, text: "إبراز المشاريع الطلابية المتميّزة على الواجهة" },
              { icon: Globe, text: "معلم تقني بارز يجذب الزوّار من الخارج" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-aldall-cream/90">
              <div className="h-8 w-8 rounded-lg bg-aldall-gold/20 flex items-center justify-center">
                <item.icon className="h-4 w-4 text-aldall-gold" />
              </div>
              <span className="text-sm">{item.text}</span>
            </div>
          ))}
          </div>
          <a
            href="https://prezi.com/view/SswCx2xGol3uoyWmDehx/?referral_token=JTzKu4lnB3FN"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-aldall-gold/15 hover:bg-aldall-gold/25 transition-colors px-4 py-2 border border-aldall-gold/30 cursor-pointer"
          >
            <Globe className="h-4 w-4 text-aldall-gold" />
            <code className="text-xs font-mono text-aldall-cream underline-offset-2 hover:underline">عرض GVOX التفاعلي على Prezi</code>
          </a>
        </div>
        <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-0 bg-aldall-gold/15 blur-3xl rounded-full" />
            <div className="relative grid grid-cols-2 gap-3">
              <div className="rounded-2xl overflow-hidden ring-2 ring-aldall-gold/30 shadow-2xl relative">
                <img src={gvoxDayImg} alt="مبنى GVOX نهاراً" className="w-full h-[460px] object-cover" />
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-aldall-green-deep to-transparent">
                  <p className="text-[10px] font-mono text-aldall-cream/80">GVOX · DAY VIEW</p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden ring-2 ring-aldall-gold/30 shadow-2xl relative">
                <img src={gvoxNightImg} alt="مبنى GVOX ليلاً" className="w-full h-[460px] object-cover" />
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-aldall-green-deep to-transparent">
                  <p className="text-[10px] font-mono text-aldall-cream/80">GVOX · NIGHT VIEW</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 10 — GVOX services & integration with Al-Dall
   ============================================================ */
export function SlideGvoxServices() {
  return (
    <SlideShell variant="dark" eyebrow="09 · GVOX · الخدمات والتكامل">
      <div className="m-auto w-full max-w-6xl">
        <div className="mb-8">
          <span className="text-aldall-gold font-semibold text-sm tracking-widest">الخدمات التقنية</span>
          <Title className="text-aldall-cream mt-2">
            من المختبر إلى المنصة <span className="text-aldall-gold">·</span> حلقة وصل مع الدال
          </Title>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7 space-y-3">
            {[
              {
                icon: Code2,
                title: "مختبرات الأبحاث",
                desc: "مرافق مجهّزة بأحدث التقنيات لإجراء تجارب البرمجة والذكاء الاصطناعي",
              },
              {
                icon: Building2,
                title: "متحف التطور الرقمي",
                desc: "مساحات تستعرض تاريخ التقنية وتوضّح الأسس التي بُني عليها الذكاء الاصطناعي",
              },
              {
                icon: Sparkles,
                title: "منصة احتضان الابتكار",
                desc: "حلقة وصل داخل تطبيق الدال لدعم الطالب المبادر ومشاركة ملخصاته التقنية",
              },
              {
                icon: Award,
                title: "عرض المشاريع المتميّزة",
                desc: "إبراز أعمال الطلاب على الواجهة الرقمية الكروية للمركز",
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * i }}
                className="flex items-start gap-4 rounded-xl bg-aldall-cream/5 backdrop-blur-sm p-4 ring-1 ring-aldall-cream/10"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-aldall-gold/20 text-aldall-gold flex items-center justify-center">
                  <f.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <h4 className="font-bold text-aldall-cream">{f.title}</h4>
                  <p className="text-sm text-aldall-cream/70">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="col-span-5 space-y-4">
            <div className="rounded-2xl bg-gradient-gold p-6 text-center">
              <p className="text-xs font-bold text-aldall-green-deep tracking-widest">
                GVOX × الدال
              </p>
              <p className="text-base text-aldall-green-deep/80 mt-2">
                مدخل واحد للطالب من بوابة الدال إلى عالم الابتكار
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 10 — Vision 2030 alignment
   ============================================================ */
export function SlideVision() {
  return (
    <SlideShell variant="gold" eyebrow="10 · رؤية ٢٠٣٠">
      <div className="m-auto w-full max-w-6xl">
        <div className="text-center mb-10">
          <Title className="text-aldall-green-deep mb-3">
            مساهمتنا في رؤية المملكة <span className="text-aldall-green">٢٠٣٠</span>
          </Title>
          <Lead className="text-aldall-green-deep/80 max-w-3xl mx-auto">
            تطبيق الدال ليس مشروعاً مدرسياً فحسب — بل خطوة عملية ضمن مسيرة التحوّل الرقمي الوطني
          </Lead>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {[
            {
              num: "01",
              title: "التحوّل الرقمي",
              desc: "استبدال الإجراءات الورقية بحلول رقمية مستدامة وموثوقة",
              icon: TrendingUp,
            },
            {
              num: "02",
              title: "جودة التعليم",
              desc: "بيئة تعليمية أكثر تنظيماً وكفاءة وتفاعلية",
              icon: GraduationCap,
            },
            {
              num: "03",
              title: "الاستدامة البيئية",
              desc: "تقليل استهلاك الورق ودعم البيئة الخضراء",
              icon: Heart,
            },
            {
              num: "04",
              title: "ريادة الأعمال الشابة",
              desc: "تشجيع روح المبادرة وبناء حلول من الطالبات لمدرستهن",
              icon: Sparkles,
            },
            {
              num: "05",
              title: "الهوية الوطنية",
              desc: "ربط الحلول التقنية بالموروث الثقافي لمحافظة عنيزة",
              icon: Building2,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
              className="rounded-2xl bg-aldall-cream p-5 shadow-soft"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="h-11 w-11 rounded-xl bg-aldall-green text-aldall-cream flex items-center justify-center">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="text-2xl font-black text-aldall-gold/40 font-mono">{item.num}</span>
              </div>
              <h4 className="font-bold text-aldall-green-deep mb-1">{item.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 11 — Team
   ============================================================ */
export function SlideTeam() {
  const researchers = [
    "سيما السويل",
    "ريم الصخيبر",
    "أرين العبودي",
    "رفيف الطريف",
    "جمان الجبري",
    "جوري الصييفي",
  ];
  return (
    <SlideShell variant="cream" eyebrow="11 · فريق العمل">
      <div className="m-auto w-full max-w-6xl">
        <div className="text-center mb-10">
          <Title className="text-aldall-green-deep mb-3">العقول خلف المشروع</Title>
          <Lead className="text-muted-foreground">
            ست باحثات شغوفات، تحت إشراف معلّمة ملهمة
          </Lead>
        </div>

        {/* Supervisor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-md mb-8 rounded-3xl bg-gradient-hero p-6 text-center text-aldall-cream shadow-soft"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-aldall-gold font-semibold">
            تحت إشراف
          </span>
          <div className="my-3 h-20 w-20 rounded-full bg-aldall-gold mx-auto flex items-center justify-center font-black text-3xl text-aldall-green-deep">
            أ
          </div>
          <h3 className="text-2xl font-bold">أ. أمجاد الونين</h3>
        </motion.div>

        {/* Researchers */}
        <div className="grid grid-cols-6 gap-4">
          {researchers.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
              className="rounded-2xl bg-card p-4 text-center shadow-soft ring-1 ring-aldall-green/10 hover:ring-aldall-gold/40 transition-all"
            >
              <div className="h-14 w-14 mx-auto rounded-full bg-aldall-green/10 flex items-center justify-center font-black text-xl text-aldall-green mb-2">
                {name.charAt(0)}
              </div>
              <p className="text-sm font-bold text-aldall-green-deep leading-tight">{name}</p>
              
            </motion.div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ============================================================
   SLIDE 12 — Closing
   ============================================================ */
export function SlideClosing() {
  return (
    <SlideShell variant="hero" eyebrow="الخاتمة">
      <div className="m-auto text-center max-w-4xl">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "backOut" }}
          className="inline-block mb-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-aldall-gold/40 blur-2xl rounded-full" />
            <div className="relative h-20 w-20 rounded-2xl bg-aldall-gold flex items-center justify-center mx-auto shadow-glow">
              <Heart className="h-10 w-10 text-aldall-green-deep" strokeWidth={2} />
            </div>
          </div>
        </motion.div>

        <Title className="text-6xl text-aldall-cream mb-6">
          شكراً <span className="text-aldall-gold">لإصغائكم</span>
        </Title>
        <Lead className="text-aldall-cream/80 mb-10 max-w-2xl mx-auto">
          الدال خطوة صغيرة في رحلة طويلة نحو مدرسة رقمية، خضراء، ومُلهِمة.
          <br />
          <span className="text-aldall-gold italic">«مَن دلّ على خير فله مثل أجر فاعله»</span>
        </Lead>

        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { value: "٣", label: "واجهات متكاملة" },
            { value: "٥", label: "محاور لرؤية ٢٠٣٠" },
            { value: "٢٠٣٠", label: "أفقنا الذي نسعى إليه" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="rounded-2xl bg-aldall-cream/10 backdrop-blur p-5 border border-aldall-cream/15"
            >
              <div className="text-4xl font-black text-aldall-gold mb-1">{s.value}</div>
              <div className="text-xs text-aldall-cream/70 uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 inline-flex items-center gap-2 rounded-full bg-aldall-cream/10 backdrop-blur px-5 py-2.5 border border-aldall-cream/20">
          <Globe className="h-4 w-4 text-aldall-gold" />
          <code className="text-sm font-mono text-aldall-cream">al-dall.lovable.app</code>
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- export ordered list ---------- */
export const SLIDES = [
  { key: "cover", title: "الغلاف", Component: SlideCover },
  { key: "identity", title: "الهوية والرؤية", Component: SlideIdentity },
  { key: "problem", title: "لماذا الدال؟", Component: SlideProblem },
  { key: "tech", title: "البنية التقنية", Component: SlideTech },
  { key: "home", title: "الواجهة الرئيسية", Component: SlideHomePreview },
  { key: "student", title: "واجهة الطالبة", Component: SlideStudent },
  { key: "teacher", title: "واجهة المعلمة", Component: SlideTeacher },
  { key: "admin", title: "الواجهة الإدارية", Component: SlideAdmin },
  { key: "gvox-overview", title: "GVOX · نظرة عامة", Component: SlideGvoxOverview },
  { key: "gvox-services", title: "GVOX · الخدمات", Component: SlideGvoxServices },
  { key: "vision", title: "رؤية ٢٠٣٠", Component: SlideVision },
  { key: "team", title: "فريق العمل", Component: SlideTeam },
  { key: "closing", title: "الخاتمة", Component: SlideClosing },
] as const;
