import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../styles/SectionNavigation.css';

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

  const rootClassName = ['section-navigation', className]
    .filter(Boolean)
    .join(' ');

  const handleNavigate = (section) => {
    if (!id || section.id === currentSection) {
      return;
    }
    navigate(section.buildPath(id));
  };

  return (
    <div className={rootClassName}>
      <div className="section-navigation__header">
        <span className="section-navigation__label">Chuyển nhanh giữa các kỹ năng</span>
        <span className="section-navigation__hint">Click để mở phần cần luyện</span>
      </div>
      <div className="section-navigation__list">
        {SECTION_CONFIG.map((section, index) => {
          const isActive = section.id === currentSection;
          const order = (index + 1).toString().padStart(2, '0');
          return (
            <button
              key={section.id}
              type="button"
              className={`section-navigation__item ${isActive ? 'active' : ''}`}
              onClick={() => handleNavigate(section)}
              disabled={!id || isActive}
              aria-current={isActive ? 'step' : undefined}
            >
              <div className="section-navigation__index">{order}</div>
              <div className="section-navigation__icon">
                <i className={`fas ${section.icon}`}></i>
              </div>
              <div className="section-navigation__text">
                <span className="section-navigation__title">{section.label}</span>
                <span className="section-navigation__helper">{section.helper}</span>
              </div>
              <div className="section-navigation__chevron">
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
