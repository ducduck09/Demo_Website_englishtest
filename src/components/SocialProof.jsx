import React from 'react';

const SocialProof = () => {
  return (
    <section className="py-16 px-8 max-md:py-10 max-md:px-5">
      <div className="section-container">
        <div className="text-center mb-8 p-10 bg-white rounded-3xl shadow-lg max-md:p-8 max-md:px-5">
          <div className="text-5xl font-bold text-indigo-500 mb-2 max-md:text-4xl">50,000+</div>
          <div className="text-lg text-slate-500">Học viên tin tưởng</div>
        </div>
        
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-slate-100 border-[3px] border-white -ml-3 first:ml-0 shadow-md max-md:w-10 max-md:h-10 max-md:text-xl">👨</div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-slate-100 border-[3px] border-white -ml-3 shadow-md z-[4] max-md:w-10 max-md:h-10 max-md:text-xl">👩</div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-slate-100 border-[3px] border-white -ml-3 shadow-md z-[3] max-md:w-10 max-md:h-10 max-md:text-xl">👨</div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-slate-100 border-[3px] border-white -ml-3 shadow-md z-[2] max-md:w-10 max-md:h-10 max-md:text-xl">👩</div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-slate-100 border-[3px] border-white -ml-3 shadow-md z-[1] max-md:w-10 max-md:h-10 max-md:text-xl">👨</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <span className="text-amber-400 text-xl">★</span>
              <span className="text-amber-400 text-xl">★</span>
              <span className="text-amber-400 text-xl">★</span>
              <span className="text-amber-400 text-xl">★</span>
              <span className="text-amber-400 text-xl">★</span>
            </div>
            <span className="text-slate-500 text-sm font-medium">4.9/5 từ 12,000+ đánh giá</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
