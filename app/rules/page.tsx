import Link from "next/link";

const rules = [
  { num: 1, title: "الجوع الحقيقي", desc: "لا تأكل إلا عند الشعور الفعلي بالجوع، وليس عند الرغبة أو الملل" },
  { num: 2, title: "التوقف قبل الشبع", desc: "قف حين تبدأ بالشعور بالامتلاء" },
  { num: 3, title: "الصيام الدوري", desc: "صيام الإثنين والخميس والأيام البيض من كل شهر قمري" },
  { num: 4, title: "المياه عند العطش", desc: "لا تشرب الماء إلا عند الشعور بالعطش الحقيقي" },
  { num: 5, title: "الطبخ السليم", desc: "اللحوم تُسلق جيداً ثم تُحمّر، وتجنب المقليات الجاهزة" },
  { num: 6, title: "النوعية لا الكمية", desc: "التركيز على نوعية الطعام وقدرة الجسم على امتصاصه" },
  { num: 7, title: "الرياضة الخفيفة", desc: "المشي اليومي أو التمارين البسيطة - لا الجيم المرهق" }
];

export default function RulesPage() {
  return (
    <main className="min-h-screen py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        {/* زر العودة */}
        <div className="mb-6">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition"
          >
            <span>→</span>
            <span>العودة إلى الرئيسية</span>
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
            القواعد الذهبية السبع
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            نظام الطيبات - الدكتور ضياء العوضي رحمه الله
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.map((rule) => (
            <div key={rule.num} className="card group hover:scale-105 transition-all duration-300">
              <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center text-2xl font-bold mb-4 shadow-lg">
                {rule.num}
              </div>
              <h3 className="text-xl font-bold mb-2 text-primary">{rule.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>

        {/* اقتباس */}
        <div className="mt-12 text-center p-6 bg-gradient-to-r from-primary/10 to-gold/10 rounded-2xl">
          <p className="text-lg italic text-gray-700 dark:text-gray-300">
            "السرطان لا يبدأ في الخلية... بل يبدأ في الطبقة"
          </p>
          <p className="mt-2 text-primary font-bold">— الدكتور ضياء العوضي —</p>
        </div>
      </div>
    </main>
  );
}