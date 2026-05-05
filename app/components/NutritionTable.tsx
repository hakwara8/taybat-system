export default function NutritionTable() {
  const meals = [
    { time: "عند الاستيقاظ", meal: "3-5 تمرات", goal: "تنشيط الجهاز الهضمي برفق" },
    { time: "ما قبل التدريب (قبل الجلسة بساعة)", meal: "توست بالردة + ملعقة سمن + شاي بسكر", goal: "طاقة مستدامة من نشويات معقدة" },
    { time: "ما بعد التدريب (خلال 30 دقيقة)", meal: "أرز مصري + قطعة لحم بقري مسلوقة + بطاطس مسلوقة", goal: "استعادة الجليكوجين وبناء العضلات" },
    { time: "الغداء (عند الشعور بالجوع 12-3 م)", meal: "أرز + سمك بحري مشوي + بطاطس مسلوقة + خبز كامل", goal: "الوجبة الرئيسية والأخيرة" },
    { time: "وجبة خفيفة (عند الجوع فقط)", meal: "تفاح أو عنب أو رمان + جبن قريش", goal: "سكريات طبيعية وبروتين خفيف" },
    { time: "العشاء (2-3 ساعات قبل النوم)", meal: "توست بالردة + جبن بلدي + عسل أو زبدة", goal: "وجبة خفيفة لا ترهق الجسم أثناء النوم" }
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="gradient-bg">
            <th className="p-3 border text-right">التوقيت المقترح</th>
            <th className="p-3 border text-right">الوجبة</th>
            <th className="p-3 border text-right">الهدف</th>
          </tr>
        </thead>
        <tbody>
          {meals.map((meal, idx) => (
            <tr key={idx} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="p-3 border font-bold">{meal.time}</td>
              <td className="p-3 border">{meal.meal}</td>
              <td className="p-3 border text-sm">{meal.goal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}