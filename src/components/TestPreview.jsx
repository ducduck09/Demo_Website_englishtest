import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TestPreview = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const tests = [
    {
      id: 1,
      title: 'TOEIC Practice Test #1',
      difficulty: 'beginner',
      difficultyText: 'Cơ bản',
      duration: '120 phút',
      questions: '200 câu',
      skills: ['Reading', 'Listening'],
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      id: 2,
      title: 'IELTS Reading Practice',
      difficulty: 'intermediate',
      difficultyText: 'Trung bình',
      duration: '60 phút',
      questions: '40 câu',
      skills: ['Reading', 'Vocabulary'],
      gradient: 'from-pink-400 to-rose-500'
    },
    {
      id: 3,
      title: 'Business English Advanced',
      difficulty: 'advanced',
      difficultyText: 'Nâng cao',
      duration: '90 phút',
      questions: '50 câu',
      skills: ['Speaking', 'Writing'],
      gradient: 'from-sky-400 to-cyan-400'
    },
    {
      id: 4,
      title: 'Grammar Fundamentals',
      difficulty: 'beginner',
      difficultyText: 'Cơ bản',
      duration: '45 phút',
      questions: '30 câu',
      skills: ['Grammar', 'Writing'],
      gradient: 'from-teal-300 to-pink-200'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % tests.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [tests.length]);

  const getDifficultyClasses = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-emerald-400/10 text-emerald-500';
      case 'intermediate':
        return 'bg-amber-400/10 text-amber-500';
      case 'advanced':
        return 'bg-rose-400/10 text-rose-500';
      default:
        return 'bg-slate-100 text-slate-500';
    }
  };

  return (
    <section className="py-20 px-8 bg-slate-50" id="tests">
      <div className="section-container">
        <div className="section-header">
          <div className="section-subtitle">Đề thi mẫu</div>
          <h2 className="section-title">Khám phá đề thi</h2>
          <p className="section-description">
            Hàng trăm đề thi được cập nhật liên tục
          </p>
        </div>
        
        <div className="relative">
          <div className="flex gap-6 overflow-x-auto scroll-smooth pb-5 scrollbar-hide">
            {tests.map((test, index) => (
              <div 
                key={index} 
                className="flex-none w-[calc(33.333%-16px)] bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl max-lg:w-[calc(50%-12px)] max-md:w-[280px]"
              >
                <div className={`h-[200px] bg-gradient-to-br ${test.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] animate-pulse"></div>
                  <i className="fas fa-file-alt text-6xl text-white relative z-10"></i>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-slate-800">{test.title}</h3>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${getDifficultyClasses(test.difficulty)}`}>
                      {test.difficultyText}
                    </span>
                  </div>
                  <div className="flex gap-4 mb-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <i className="fas fa-clock"></i> {test.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <i className="fas fa-question-circle"></i> {test.questions}
                    </span>
                  </div>
                  <div className="flex gap-2 mb-5">
                    {test.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                          i === 0 ? 'border-indigo-500/30 bg-indigo-500/5 text-indigo-500' :
                          i === 1 ? 'border-rose-500/30 bg-rose-500/5 text-rose-500' :
                          i === 2 ? 'border-sky-500/30 bg-sky-500/5 text-sky-500' :
                          'border-emerald-500/30 bg-emerald-500/5 text-emerald-500'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="w-full py-3.5 bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none rounded-xl font-semibold cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 text-sm font-sans hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40"
                    onClick={() => navigate(`/test/${test.id}`)}
                  >
                    Bắt đầu làm bài <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {tests.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full border-none cursor-pointer transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-indigo-500 w-8' 
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
                onClick={() => setCurrentSlide(index)}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestPreview;
