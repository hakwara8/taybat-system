"use client";

export default function BookPage() {
  return (
    <div className="min-h-screen py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
            📖 كتاب نظام الطيبات
          </h1>
          <p className="text-gray-600 dark:text-gray-400">الدكتور ضياء العوضي رحمه الله</p>

          <div className="flex gap-4 justify-center mt-6">
            <a
              href="/taybat-system.pdf"
              download
              className="bg-gold hover:bg-gold-dark text-primary-dark px-6 py-2 rounded-full font-bold transition"
            >
              📥 تحميل الكتاب الأصلي PDF
            </a>
            <a
              href="/"
              className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-full font-bold transition"
            >
              ← العودة للرئيسية
            </a>
          </div>
        </div>

        {/* عرض HTML مباشرة في iframe */}
        <div className="w-full overflow-hidden rounded-2xl shadow-2xl" style={{ height: "85vh" }}>
          <iframe 
            src="/book-content.html" 
            className="w-full h-full border-0"
            title="نظام الطيبات"
          />
        </div>
      </div>
    </div>
  );
}