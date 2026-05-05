const rules = [
  { num: 1, title: "الجوع الحقيقي", desc: "لا تأكل إلا عند الشعور الفعلي بالجوع، وليس عند الرغبة أو الملل" },
  { num: 2, title: "التوقف قبل الشبع", desc: "قف حين تبدأ بالشعور بالامتلاء" },
  { num: 3, title: "الصيام الدوري", desc: "صيام الإثنين والخميس والأيام البيض من كل شهر قمري" },
  { num: 4, title: "المياه عند العطش", desc: "لا تشرب الماء إلا عند الشعور بالعطش الحقيقي" },
  { num: 5, title: "الطبخ السليم", desc: "اللحوم تُسلق جيداً ثم تُحمّر، وتجنب المقليات الجاهزة" },
  { num: 6, title: "النوعية لا الكمية", desc: "التركيز على نوعية الطعام وقدرة الجسم على امتصاصه" },
  { num: 7, title: "الرياضة الخفيفة", desc: "المشي اليومي أو التمارين البسيطة - لا الجيم المرهق" }
];

export default function GoldenRules() {
  return (
    <div id="rules" className="container-custom py-12">
      <h2 className="text-3xl font-bold mb-8 text-center">
        <span className="bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
          القواعد الذهبية السبع
        </span>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rules.map((rule) => (
          <div key={rule.num} className="card group hover:scale-105">
            <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-xl font-bold mb-4">
              {rule.num}
            </div>
            <h3 className="text-xl font-bold mb-2 text-primary">{rule.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{rule.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}