import Link from "next/link";

export default function ExercisesPage() {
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
            📋 جدول التدريب - 6 أسابيع
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            نظام الطيبات - الدكتور ضياء العوضي رحمه الله
          </p>
          <p className="text-sm text-gray-500 mt-2">
            ⏱ مدة كل جلسة: 35-50 دقيقة | 🏃 استشفاء نشط: مشي أو تمدد 30 دقيقة
          </p>
        </div>

        {/* المرحلة الأولى */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6 border-r-4 border-gold pr-4">
            المرحلة الأولى: بناء الأساس (الأسبوع 1-3)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg">
              <thead>
                <tr className="gradient-bg">
                  <th className="p-3 border text-right">اليوم</th>
                  <th className="p-3 border text-right">المجموعة العضلية</th>
                  <th className="p-3 border text-right">التمارين</th>
                 </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">السبت</td>
                  <td className="p-3 border">الصدر + ثلاثية الرأس</td>
                  <td className="p-3 border text-sm">ضغط صدر (4×10)، ضغط مائل (3×12)، فتحة صدر (3×14)، ضغط أرضي (3×إرهاق)، ضغط ضيق القبضة (3×12)</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الأحد</td>
                  <td className="p-3 border">الظهر + ثنائية الرأس</td>
                  <td className="p-3 border text-sm">سحب أرضي (3×8)، كابل بولي داون (4×12)، تجعيد دمبل (3×10)، هامر كيرل (3×12)</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الاثنين</td>
                  <td className="p-3 border">استشفاء نشط</td>
                  <td className="p-3 border text-sm">مشي 30 دقيقة أو تمارين تمدد (Mobility Work)</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الثلاثاء</td>
                  <td className="p-3 border">الأرجل + المؤخرة</td>
                  <td className="p-3 border text-sm">سكوات (5×8)، ليج بريس (4×12)، لانجز (3×10 لكل رجل)، رومانيان ديدليفت (4×10)، هيب ثراست (4×12)، كالف رايز (4×20)</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الأربعاء</td>
                  <td className="p-3 border">الكتف + البطن</td>
                  <td className="p-3 border text-sm">أوفر هيد بريس (4×8)، رايز جانبي (4×15)، بلانك (3×45 ثانية)، بايسكل كرانش (3×20)</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الخميس</td>
                  <td className="p-3 border">راحة</td>
                  <td className="p-3 border text-sm">راحة كاملة أو صيام - استشفاء وفق مبادئ نظام الطيبات</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الجمعة</td>
                  <td className="p-3 border">Full Body</td>
                  <td className="p-3 border text-sm">ديدليفت (4×6)، بوربي (3×10)، كارديو خفيف 25 دقيقة</td>
                 </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* المرحلة الثانية */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6 border-r-4 border-gold pr-4">
            المرحلة الثانية: التكثيف والتشكيل (الأسبوع 4-6)
          </h2>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-6">
            <p className="text-yellow-800 dark:text-yellow-300">
              📈 في هذه المرحلة يرتفع الحجم بنسبة 15%، وتُضاف تقنية Drop Sets في الجلسة الأخيرة لكل مجموعة، 
              وتُقلص فترات الراحة بمقدار 10-15 ثانية.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg">
              <thead>
                <tr className="gradient-bg">
                  <th className="p-3 border text-right">اليوم</th>
                  <th className="p-3 border text-right">المجموعة العضلية</th>
                  <th className="p-3 border text-right">التعديل عن المرحلة الأولى</th>
                  <th className="p-3 border text-right">كارديو</th>
                 </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">السبت</td>
                  <td className="p-3 border">الصدر + ثلاثية الرأس</td>
                  <td className="p-3 border text-sm">رفع الوزن 5-10% + Drop Set في آخر سبوت</td>
                  <td className="p-3 border">تجديف 10 دقائق</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الأحد</td>
                  <td className="p-3 border">الظهر + ثنائية الرأس</td>
                  <td className="p-3 border text-sm">إضافة سبت رابع لـ Pull-down + Super Set</td>
                  <td className="p-3 border">مشي سريع 12 دقيقة</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الثلاثاء</td>
                  <td className="p-3 border">الأرجل + المؤخرة</td>
                  <td className="p-3 border text-sm">رفع التكرار إلى 10 مع نفس الوزن + Pause Squat</td>
                  <td className="p-3 border">ركض خفيف 15 دقيقة</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الأربعاء</td>
                  <td className="p-3 border">الكتف + البطن</td>
                  <td className="p-3 border text-sm">إضافة Arnold Press أو Giant Set (4 تمارين متتالية)</td>
                  <td className="p-3 border">دراجة 10 دقائق</td>
                 </tr>
                <tr className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                  <td className="p-3 border font-bold text-primary">الجمعة</td>
                  <td className="p-3 border">Full Body</td>
                  <td className="p-3 border text-sm">رفع وزن الـ Deadlift + إضافة Clean &amp; Press</td>
                  <td className="p-3 border">مشي/هرولة 25 دقيقة</td>
                 </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* نصائح */}
        <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-gold/10 rounded-2xl">
          <h3 className="text-xl font-bold text-primary mb-3">💪 نصائح مهمة</h3>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li>✓ لا تتمرن إذا كنت مريضاً أو مرهقاً</li>
            <li>✓ اشرب الماء فقط عند العطش (حسب مبدأ نظام الطيبات)</li>
            <li>✓ تناول الطعام قبل التدريب بساعة على الأقل</li>
            <li>✓ استشر طبيبك قبل بدء أي برنامج تدريبي</li>
          </ul>
        </div>
      </div>
    </main>
  );
}