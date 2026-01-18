import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const SECTION_CONFIG = [
  {
    id: 'listening',
    label: 'Listening',
    icon: 'fa-headphones',
    helper: '30 phút',
    buildPath: (testId) => `/test/${testId}/listening`
  },
  {
    id: 'reading',
    label: 'Reading',
    icon: 'fa-book-open',
    helper: '60 phút',
    buildPath: (testId) => `/test/${testId}/reading`
  },
  {
    id: 'speaking',
    label: 'Speaking',
    icon: 'fa-microphone',
    helper: '15 phút',
    buildPath: (testId) => `/test/${testId}/speaking`
  },
  {
    id: 'writing',
    label: 'Writing',
    icon: 'fa-pen',
    helper: '60 phút',
    buildPath: (testId) => `/test/${testId}/writing`
  }
];

const SectionNavigation = ({ currentSection, className = '' }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleNavigate = (section) => {
    if (!id || section.id === currentSection) {
      return;
    }
    navigate(section.buildPath(id));
  };

  return (
    <div className={`bg-white rounded-xl md:rounded-[20px] p-3 md:p-5 px-3 md:px-6 mb-4 md:mb-6 shadow-lg border border-slate-800/[0.08] ${className}`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 md:mb-4 gap-1 md:gap-y-2">
        <span className="font-semibold text-slate-900 text-sm md:text-base">Chuyển nhanh giữa các kỹ năng</span>
        <span className="text-xs md:text-sm text-gray-500">Click để mở phần cần luyện</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
        {SECTION_CONFIG.map((section, index) => {
          const isActive = section.id === currentSection;
          const order = (index + 1).toString().padStart(2, '0');
          return (
            <button
              key={section.id}
              type="button"
              className={`flex items-center gap-2 md:gap-3.5 rounded-xl md:rounded-2xl p-2 md:p-3.5 px-2.5 md:px-4 font-semibold transition-all duration-200 border ${
                isActive 
                  ? 'bg-slate-800 text-white border-slate-900' 
                  : 'bg-slate-50 text-slate-900 border-transparent hover:border-indigo-600/40 hover:shadow-lg hover:shadow-indigo-600/10'
              } ${!id || isActive ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
              onClick={() => handleNavigate(section)}
              disabled={!id || isActive}
              aria-current={isActive ? 'step' : undefined}
            >
              <div className="hidden md:block text-[0.85rem] font-bold min-w-[2.4ch]">{order}</div>
              <div className={`w-8 h-8 md:w-[42px] md:h-[42px] rounded-lg md:rounded-xl flex items-center justify-center text-sm md:text-base ${
                isActive 
                  ? 'bg-white/15 text-white' 
                  : 'bg-indigo-600/10 text-indigo-600'
              }`}>
                <i className={`fas ${section.icon}`}></i>
              </div>
              <div className="flex-1 flex flex-col text-left">
                <span className="text-xs md:text-base">{section.label}</span>
                <span className="text-[10px] md:text-[0.85rem] opacity-80 hidden sm:block">{section.helper}</span>
              </div>
              <div className="opacity-70 hidden md:block">
                <i className="fas fa-arrow-right"></i>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SectionNavigation;
