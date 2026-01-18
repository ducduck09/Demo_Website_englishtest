import React from 'react';

const Hero = () => {
  return (
    <section className="pt-36 pb-20 px-8 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden max-lg:pt-28 max-lg:pb-16 max-lg:px-6">
      <div className="absolute inset-0 opacity-[0.03] text-[200px] font-black pointer-events-none overflow-hidden">
        <span className="absolute top-[10%] left-[5%] text-indigo-500 animate-float">A</span>
        <span className="absolute top-[60%] left-[80%] text-indigo-500 animate-float" style={{animationDelay: '1s'}}>B</span>
        <span className="absolute top-[30%] right-[10%] text-indigo-500 animate-float" style={{animationDelay: '2s'}}>C</span>
        <span className="absolute bottom-[10%] left-[50%] text-indigo-500 animate-float" style={{animationDelay: '3s'}}>D</span>
      </div>
      
      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="grid grid-cols-2 gap-20 items-center max-lg:grid-cols-1 max-lg:gap-16">
          <div>
            <h1 className="text-[56px] font-extrabold leading-tight mb-6 bg-gradient-to-br from-slate-800 to-indigo-500 bg-clip-text text-transparent max-lg:text-5xl">
              Nâng cao trình độ tiếng Anh của bạn
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              Học tiếng Anh hiệu quả với hàng ngàn bài tập và đề thi thực tế. 
              Theo dõi tiến độ học tập và nhận chứng chỉ sau khi hoàn thành.
            </p>
            
            <div className="flex gap-4">
              <button className="btn-large bg-gradient-to-br from-indigo-500 to-purple-600 text-white hover:-translate-y-[3px] hover:shadow-xl hover:shadow-indigo-500/40">
                <i className="fas fa-play"></i>
                Bắt đầu ngay
              </button>
              <button className="btn-large bg-white text-indigo-500 border-2 border-slate-200 hover:border-indigo-500 hover:bg-slate-50">
                <i className="fas fa-book"></i>
                Xem demo
              </button>
            </div>
            
            <div className="flex gap-12 mt-12">
              <div className="text-center">
                <div className="text-[32px] font-bold text-indigo-500 mb-2">50,000+</div>
                <div className="text-slate-500 text-sm">Học viên</div>
              </div>
              <div className="text-center">
                <div className="text-[32px] font-bold text-indigo-500 mb-2">1,000+</div>
                <div className="text-slate-500 text-sm">Đề thi</div>
              </div>
              <div className="text-center">
                <div className="text-[32px] font-bold text-indigo-500 mb-2">4.9/5</div>
                <div className="text-slate-500 text-sm">Đánh giá</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white p-8 rounded-3xl shadow-xl animate-card-float">
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex gap-3 p-4 bg-slate-50 rounded-2xl transition-all duration-300 hover:bg-slate-100 hover:-translate-y-0.5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl text-white shrink-0 bg-gradient-to-br from-indigo-500 to-purple-600">
                    <i className="fas fa-book-open"></i>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1 text-slate-800">Reading</h4>
                    <p className="text-slate-500 text-[13px]">120 bài đọc</p>
                  </div>
                </div>
                <div className="flex gap-3 p-4 bg-slate-50 rounded-2xl transition-all duration-300 hover:bg-slate-100 hover:-translate-y-0.5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl text-white shrink-0 bg-gradient-to-br from-pink-400 to-rose-500">
                    <i className="fas fa-headphones"></i>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1 text-slate-800">Listening</h4>
                    <p className="text-slate-500 text-[13px]">85 bài nghe</p>
                  </div>
                </div>
                <div className="flex gap-3 p-4 bg-slate-50 rounded-2xl transition-all duration-300 hover:bg-slate-100 hover:-translate-y-0.5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl text-white shrink-0 bg-gradient-to-br from-sky-400 to-cyan-400">
                    <i className="fas fa-pen"></i>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1 text-slate-800">Writing</h4>
                    <p className="text-slate-500 text-[13px]">50 bài viết</p>
                  </div>
                </div>
                <div className="flex gap-3 p-4 bg-slate-50 rounded-2xl transition-all duration-300 hover:bg-slate-100 hover:-translate-y-0.5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl text-white shrink-0 bg-gradient-to-br from-emerald-400 to-teal-400">
                    <i className="fas fa-microphone"></i>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1 text-slate-800">Speaking</h4>
                    <p className="text-slate-500 text-[13px]">40 bài nói</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
