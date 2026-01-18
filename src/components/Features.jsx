import React from 'react';

const Features = () => {
  const features = [
    {
      icon: 'fas fa-brain',
      title: 'AI Thông minh',
      description: 'Hệ thống AI phân tích và đề xuất bài tập phù hợp với trình độ của bạn',
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Theo dõi tiến độ',
      description: 'Xem chi tiết quá trình học tập và cải thiện từng kỹ năng',
      gradient: 'from-pink-400 to-rose-500'
    },
    {
      icon: 'fas fa-certificate',
      title: 'Chứng chỉ uy tín',
      description: 'Nhận chứng chỉ sau khi hoàn thành khóa học để nâng cao CV',
      gradient: 'from-sky-400 to-cyan-400'
    }
  ];

  return (
    <section className="py-20 px-8 max-lg:py-16 max-lg:px-6 max-md:py-10 max-md:px-5" id="features">
      <div className="section-container">
        <div className="section-header">
          <div className="section-subtitle">Tại sao chọn chúng tôi</div>
          <h2 className="section-title">Tính năng nổi bật</h2>
          <p className="section-description">
            Trải nghiệm học tiếng Anh hiện đại với công nghệ AI tiên tiến
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-1 max-lg:gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-10 bg-white rounded-3xl border-2 border-slate-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-indigo-500 max-md:p-8"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-[28px] text-white mb-6 shadow-lg shadow-indigo-500/30 bg-gradient-to-br ${feature.gradient}`}>
                <i className={feature.icon}></i>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-slate-800">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
