"use client";

export default function Hero() {
  return (
    <section className="gradient-bg py-12 md:py-16 relative overflow-hidden">
      {/* خلفية مزخرفة */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="container-custom text-center relative z-10">

        {/* صورة الدكتور */}
        <div className="flex justify-center mb-6">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-gold shadow-xl bg-gradient-to-br from-primary to-gold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://i.imgur.com/rdppxi3.png"
              alt="الدكتور ضياء العوضي"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  parent.innerHTML = '<span className="text-4xl md:text-5xl">👨‍⚕️</span>';
                }
              }}
            />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          نظام الطيبات
        </h1>
        
        <p className="text-xl md:text-2xl mb-2 text-gold">
          الدكتور ضياء العوضي
        </p>
        
        <p className="text-base md:text-lg max-w-2xl mx-auto opacity-90">
          "السرطان لا يبدأ في الخلية... بل يبدأ في الطبقة"
        </p>
      </div>
    </section>
  );
}