export default function ComparisonTable() {
  const comparison = [
    { feature: "المبدأ الأساسي", tayebat: "الطبقة الصحية الأولى", others: "حساب السعرات" },
    { feature: "التركيز", tayebat: "الوقاية من الأمراض", others: "فقدان الوزن" },
    { feature: "جودة الطعام", tayebat: "أعلى (عضوي)", others: "متوسطة" },
    { feature: "الفترة الزمنية", tayebat: "6 أسابيع - 3 أشهر", others: "متغيرة" },
    { feature: "الرياضة", tayebat: "مرتفعة الأهمية", others: "اختيارية" },
    { feature: "التوجيه الطبي", tayebat: "متطلب أساسي", others: "اختياري" },
    { feature: "النتائج", tayebat: "صحة دائمة", others: "وزن - قد يعود" },
    { feature: "التكلفة", tayebat: "معتدلة", others: "متدرجة" },
    { feature: "المرونة", tayebat: "عالية", others: "عالية" },
    { feature: "الاستدامة", tayebat: "طويلة الأمد", others: "قصيرة الأمد" },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-primary to-gold text-white">
            <th className="border border-gold/20 px-4 py-3 text-right">المواصفة</th>
            <th className="border border-gold/20 px-4 py-3 text-right bg-gradient-to-r from-gold to-gold-dark">نظام الطيبات</th>
            <th className="border border-gold/20 px-4 py-3 text-right">الأنظمة الأخرى</th>
          </tr>
        </thead>
        <tbody>
          {comparison.map((item, index) => (
            <tr key={index} className={`hover:bg-gold/5 transition ${index % 2 === 0 ? 'bg-white' : 'bg-primary/2'}`}>
              <td className="border border-gold/20 px-4 py-3 font-semibold">{item.feature}</td>
              <td className="border border-gold/20 px-4 py-3 bg-gold/5 text-gold font-semibold">{item.tayebat}</td>
              <td className="border border-gold/20 px-4 py-3">{item.others}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-6 bg-gradient-to-r from-gold/10 to-primary/10 rounded-lg p-4">
        <p className="text-primary font-semibold">✓ اختر نظام الطيبات لحياة صحية أفضل وأطول!</p>
      </div>
    </div>
  );
}
