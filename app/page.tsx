import Hero from "./components/Hero";
import Comments from "./components/Comments";
import ShareButtons from "./components/ShareButtons";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Hero />
      
      {/* أزرار القراءة والتحميل */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center my-8 px-4">
        <a 
          href="/book" 
          className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-full font-bold text-base transition-all duration-300 hover:shadow-lg flex items-center gap-2 group"
        >
          <span className="text-lg group-hover:animate-bounce">📖</span>
          <span>قراءة الكتاب</span>
        </a>
        
        <a 
          href="/taybat-system.pdf" 
          download
          className="bg-gold hover:bg-gold-dark text-primary-dark px-6 py-2 rounded-full font-bold text-base transition-all duration-300 hover:shadow-lg flex items-center gap-2 group"
        >
          <span className="text-lg group-hover:animate-bounce">📥</span>
          <span>تحميل الكتاب</span>
        </a>
      </div>
      
      {/* ======================================== */}
      {/* بطاقة تعريف الدكتور ضياء العوضي */}
      {/* ======================================== */}
      <div className="container-custom my-12">
        <div className="card bg-gradient-to-r from-primary/5 to-gold/5 border-r-4 border-primary hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            {/* صورة الدكتور المصغرة */}
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-gold shadow-lg flex-shrink-0 bg-gradient-to-br from-primary to-gold">
              <img
                src="https://i.imgur.com/rdppxi3.png"
                alt="الدكتور ضياء العوضي"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* النص التعريفي */}
            <div className="flex-1 text-center md:text-right">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                من هو الدكتور ضياء العوضي؟
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                طبيب مصري متخصص في التخدير والعناية المركزة، ولد وعاش في مصر قبل أن تتصدر قضيته المشهد الرقمي العربي. 
                اشتهر بشكل واسع عبر منصات التواصل الاجتماعي — تيك توك، يوتيوب، وفيسبوك — من خلال طرحه لنظام غذائي 
                أثار جدالاً واسعاً عُرف بـ <span className="text-primary font-bold">"نظام الطيبات"</span>. وقد ظلت قضيته محور نقاش حاد 
                بين المؤيدين الذين يشهدون بتحسن صحتهم، والأطباء الذين يرون في بعض توصياته مخاطر جسيمة. 
                توفي رحمه الله أثناء وجوده في الإمارات العربية المتحدة، ليتصدر اسمه الترند عربياً من جديد.
              </p>
              
              {/* الاقتباس */}
              <div className="mt-4 pt-3 border-t border-gold/30">
                <p className="text-gold-dark dark:text-gold font-bold italic text-lg">
                  "السرطان لا يبدأ في الخلية... بل يبدأ في الطبقة"
                </p>
                <p className="text-sm text-gray-500 mt-1">— الدكتور ضياء العوضي رحمه الله —</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* زر القواعد الذهبية */}
      <div className="text-center my-4">
        <Link 
          href="/rules" 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
        >
          <span>✨</span>
          <span>القواعد الذهبية السبع</span>
          <span>←</span>
        </Link>
      </div>
      
      {/* زر جدول التمارين */}
      <div className="text-center my-4">
        <Link 
          href="/exercises" 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
        >
          <span>💪</span>
          <span>جدول التمارين (6 أسابيع)</span>
          <span>←</span>
        </Link>
      </div>
      
      {/* أزرار المشاركة */}
      <div className="container-custom py-8">
        <ShareButtons />
      </div>
      
      {/* التعليقات */}
      <div className="container-custom py-12">
        <Comments />
      </div>
      
      {/* الفوتر */}
      <footer className="gradient-bg text-white py-6 mt-12">
        <div className="container-custom text-center">
          <p className="mb-2 text-sm">© 2025 نظام الطيبات - الدكتور ضياء العوضي رحمه الله</p>
          <p className="text-xs opacity-80">
            ⚠️ هذا الموقع لأغراض توعوية وتعليمية. استشر طبيبك قبل اتباع أي نظام غذائي
          </p>
          
          <div className="flex flex-wrap gap-3 justify-center mt-3">
            <Link href="/rules" className="bg-white/20 hover:bg-white/30 text-white px-4 py-1 rounded-full text-sm transition">
              ✨ القواعد الذهبية
            </Link>
            <Link href="/exercises" className="bg-white/20 hover:bg-white/30 text-white px-4 py-1 rounded-full text-sm transition">
              💪 جدول التمارين
            </Link>
            <a 
              href="/book" 
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-1 rounded-full text-sm transition"
            >
              📖 اقرأ الكتاب
            </a>
            <a 
              href="/taybat-system.pdf" 
              download
              className="bg-gold text-primary-dark px-4 py-1 rounded-full text-sm font-bold hover:bg-gold-dark transition"
            >
              📥 تحميل PDF
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}