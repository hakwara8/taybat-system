export default function ExercisesTable() {
  const exercises = {
    week1: [
      { day: "السبت", muscles: "الصدر + ثلاثية الرأس", exercises: "ضغط صدر (4×10)، ضغط مائل (3×12)، فتحة صدر (3×14)، ضغط أرضي (3×إرهاق)، ضغط ضيق القبضة (3×12)" },
      { day: "الأحد", muscles: "الظهر + ثنائية الرأس", exercises: "سحب أرضي (3×8)، كابل بولي داون (4×12)، تجعيد دمبل (3×10)، هامر كيرل (3×12)" },
      { day: "الثلاثاء", muscles: "الأرجل + المؤخرة", exercises: "سكوات (5×8)، ليج بريس (4×12)، لانجز (3×10 لكل رجل)، رومانيان ديدليفت (4×10)" },
      { day: "الأربعاء", muscles: "الكتف + البطن", exercises: "أوفر هيد بريس (4×8)، رايز جانبي (4×15)، بلانك (3×45 ثانية)" },
      { day: "الخميس", muscles: "راحة", exercises: "راحة كاملة أو صيام - استشفاء وفق مبادئ نظام الطيبات" },
      { day: "الجمعة", muscles: "Full Body", exercises: "ديدليفت (4×6)، بوربي (3×10)، كارديو خفيف" }
    ]
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="gradient-bg">
            <th className="p-3 border text-right">اليوم</th>
            <th className="p-3 border text-right">المجموعة العضلية</th>
            <th className="p-3 border text-right">التمارين</th>
          </tr>
        </thead>
        <tbody>
          {exercises.week1.map((item, idx) => (
            <tr key={idx} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="p-3 border font-bold">{item.day}</td>
              <td className="p-3 border">{item.muscles}</td>
              <td className="p-3 border text-sm">{item.exercises}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 text-center text-sm text-gray-500">
        <p>📌 المرحلة الأولى: بناء الأساس (الأسبوع 1-3) | المرحلة الثانية: التكثيف والتشكيل (الأسبوع 4-6)</p>
        <p className="mt-2">⏱ مدة كل جلسة: 35-50 دقيقة | 🏃 استشفاء نشط: مشي أو تمدد 30 دقيقة</p>
      </div>
    </div>
  );
}