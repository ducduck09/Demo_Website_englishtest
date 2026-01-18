import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [activeView, setActiveView] = useState('grid');
  const [bookmarkedTests, setBookmarkedTests] = useState([1, 4]);
  const [activePage, setActivePage] = useState(1);

  const stats = [
    {
      label: 'Bài thi đã hoàn thành',
      value: '23',
      icon: 'fas fa-clipboard-check',
      color: 'blue',
      trend: '+3 từ tuần trước',
      trendUp: true
    },
    {
      label: 'Điểm trung bình',
      value: '7.5/10',
      icon: 'fas fa-star',
      color: 'green',
      trend: '+0.5 điểm',
      trendUp: true
    },
    {
      label: 'Thời gian học',
      value: '45h',
      icon: 'fas fa-clock',
      color: 'amber',
      trend: '+8h tuần này',
      trendUp: true
    },
    {
      label: 'Mục tiêu tiếp theo',
      value: 'IELTS 8.0',
      icon: 'fas fa-trophy',
      color: 'purple',
      progress: 65
    }
  ];

  const filters = ['Tất cả', 'IELTS', 'TOEFL', 'Business', 'Academic'];

  const tests = [
    {
      id: 1,
      title: 'IELTS Academic Practice Test - Full Test',
      difficulty: 'Intermediate',
      duration: '180 phút',
      rating: 4.8,
      reviewCount: 1234,
      thumbnail: 'https://storage.googleapis.com/forge-sites/e5df5c44acb097e7d96ce9904ad206cdc79d9141c0886139face04e195ed74ee.webp',
      category: 'ielts',
      featured: true,
      recommended: true,
      skills: ['listening', 'reading', 'writing', 'speaking']
    },
    {
      id: 2,
      title: 'TOEFL iBT Reading & Listening',
      difficulty: 'Intermediate',
      duration: '120 phút',
      thumbnail: 'https://storage.googleapis.com/forge-sites/a24d1889f75ec0af121fe9a65fbb607193d0c29b4ff350dfe714efe3ab906a95.webp',
      category: 'toefl',
      skills: ['listening', 'reading']
    },
    {
      id: 3,
      title: 'Business English Communication',
      difficulty: 'Advanced',
      duration: '90 phút',
      thumbnail: 'https://storage.googleapis.com/forge-sites/cf1101c7e10dafa54fb6dd9835f62b7ebbf4c2398cf3c7b7afe6ff94e54ad8c4.webp',
      category: 'business',
      skills: ['listening', 'reading', 'writing']
    },
    {
      id: 4,
      title: 'Academic Writing Skills Test',
      difficulty: 'Intermediate',
      duration: '60 phút',
      thumbnail: 'https://storage.googleapis.com/forge-sites/27d5691f6e27cc7e7b42051feefa3a937fe30dd30c04caf9a269548732ee802a.webp',
      category: 'academic',
      skills: ['reading', 'writing']
    },
    {
      id: 5,
      title: 'IELTS Speaking Mock Test',
      difficulty: 'Beginner',
      duration: '15 phút',
      thumbnail: 'https://storage.googleapis.com/forge-sites/0226e5649d79dddeb45f54ef6cf8cccb12db1dc306c9993d6dcb8f6b0a07a161.webp',
      category: 'ielts',
      skills: ['speaking']
    },
    {
      id: 6,
      title: 'General English Proficiency',
      difficulty: 'Beginner',
      duration: '45 phút',
      thumbnail: 'https://storage.googleapis.com/forge-sites/fd473f5067da05de18167d97d762bd2787bf080003d14e8aa9c869763587af62.webp',
      category: 'toefl',
      skills: ['listening', 'reading']
    }
  ];

  const recentTests = [
    { id: 1, title: 'IELTS Academic Reading', date: '2 ngày trước', score: '8.0/10' },
    { id: 2, title: 'TOEFL Listening Practice', date: '5 ngày trước', score: '7.5/10' },
    { id: 3, title: 'Business English Writing', date: '1 tuần trước', score: '6.5/10' }
  ];

  const weeklyGoal = {
    percentage: 65,
    completed: 13,
    total: 20,
    studyHours: 8,
    targetHours: 15,
    currentScore: 7.5,
    targetScore: 8.0
  };

  useEffect(() => {
    // Animate progress ring
    const progressCircle = document.querySelector('.progress-ring-circle-progress');
    if (progressCircle) {
      const circumference = 2 * Math.PI * 70;
      const offset = circumference - (weeklyGoal.percentage / 100) * circumference;
      progressCircle.style.strokeDashoffset = offset;
    }
  }, []);

  const toggleBookmark = (testId, e) => {
    e.stopPropagation();
    setBookmarkedTests(prev =>
      prev.includes(testId) ? prev.filter(id => id !== testId) : [...prev, testId]
    );
  };

  const handleTestClick = (testId) => {
    navigate(`/test/${testId}`);
  };

  const handleStartTest = (testId, e) => {
    e.stopPropagation();
    navigate(`/test/${testId}/listening`);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-yellow-100 text-yellow-700';
    }
  };

  const getSkillIcon = (skill) => {
    switch (skill) {
      case 'listening': return 'fa-headphones';
      case 'reading': return 'fa-book-open';
      case 'writing': return 'fa-pen';
      case 'speaking': return 'fa-microphone';
      default: return 'fa-file';
    }
  };

  const getStatIconColor = (color) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 text-blue-500';
      case 'green': return 'bg-green-100 text-green-500';
      case 'amber': return 'bg-amber-100 text-amber-500';
      case 'purple': return 'bg-purple-100 text-purple-500';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a href="#" className="flex items-center gap-3" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <i className="fas fa-graduation-cap text-white text-lg"></i>
            </div>
            <div className="text-xl font-bold text-gray-900 hidden sm:block">EnglishTest <span className="text-blue-500">Pro</span></div>
          </a>

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-1">
              <li><a href="#" className="px-4 py-2 rounded-lg text-sm font-medium text-blue-600 bg-blue-50" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }}>Dashboard</a></li>
              <li><a href="#" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors" onClick={(e) => { e.preventDefault(); }}>Bài thi</a></li>
              <li><a href="#" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors" onClick={(e) => { e.preventDefault(); }}>Luyện tập</a></li>
              <li><a href="#" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors" onClick={(e) => { e.preventDefault(); }}>Kết quả</a></li>
              <li><a href="#" className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors" onClick={(e) => { e.preventDefault(); }}>Khóa học</a></li>
            </ul>
          </nav>

          <div className="hidden md:flex items-center gap-2 flex-1 max-w-md bg-slate-100 rounded-xl px-4 py-2.5">
            <i className="fas fa-search text-gray-400"></i>
            <input type="text" placeholder="Tìm kiếm bài test..." className="flex-1 bg-transparent border-none outline-none text-sm text-gray-900 placeholder-gray-400" />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center text-gray-500">
              <i className="fas fa-bell"></i>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">NA</div>
              <div className="hidden sm:block">
                <div className="text-sm font-semibold text-gray-900">Nguyen Van A</div>
                <div className="text-xs text-gray-500">Premium Member</div>
              </div>
              <i className="fas fa-chevron-down text-gray-400 text-xs hidden sm:block"></i>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-4 md:px-6 py-4 md:py-8 flex flex-col xl:flex-row gap-4 md:gap-8">
        <div className="flex-1 min-w-0">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-purple-500 rounded-xl md:rounded-2xl p-4 md:p-6 mb-4 md:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-10"></div>
            <div className="relative z-10">
              <h1 className="text-lg md:text-2xl font-bold mb-1 md:mb-2">Xin chào, Nguyen Van A! 👋</h1>
              <p className="text-blue-100 text-xs md:text-sm">"Success is the sum of small efforts repeated day in and day out."</p>
            </div>
            <div className="relative z-10 flex items-center gap-3 md:gap-4 bg-white/20 backdrop-blur-sm rounded-lg md:rounded-xl px-3 md:px-5 py-2 md:py-3">
              <div className="text-2xl md:text-3xl">🔥</div>
              <div>
                <div className="text-xl md:text-2xl font-bold">7 ngày</div>
                <div className="text-xs md:text-sm text-blue-100">Streak hiện tại</div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 mb-4 md:mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg md:rounded-xl p-3 md:p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-start justify-between mb-2 md:mb-3">
                  <span className="text-xs md:text-sm text-gray-500 line-clamp-2">{stat.label}</span>
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center text-sm md:text-base shrink-0 ${getStatIconColor(stat.color)}`}>
                    <i className={stat.icon}></i>
                  </div>
                </div>
                <div className="text-lg md:text-2xl font-bold text-gray-900 mb-1 md:mb-2">{stat.value}</div>
                {stat.trend && (
                  <div className={`flex items-center gap-1 text-sm ${stat.trendUp ? 'text-green-500' : 'text-red-500'}`}>
                    <i className={`fas fa-arrow-${stat.trendUp ? 'up' : 'down'}`}></i>
                    <span>{stat.trend}</span>
                  </div>
                )}
                {stat.progress !== undefined && (
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mt-2">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500" style={{ width: `${stat.progress}%` }}></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Filter Section */}
          <div className="mb-4 md:mb-6">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h2 className="text-base md:text-xl font-bold text-gray-900">Chọn bài test của bạn</h2>
              <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <button
                  className={`w-8 h-8 md:w-9 md:h-9 rounded-lg flex items-center justify-center transition-all text-sm ${activeView === 'grid' ? 'bg-white shadow-sm text-blue-500' : 'text-gray-400 hover:text-gray-600'}`}
                  onClick={() => setActiveView('grid')}
                >
                  <i className="fas fa-th"></i>
                </button>
                <button
                  className={`w-8 h-8 md:w-9 md:h-9 rounded-lg flex items-center justify-center transition-all text-sm ${activeView === 'list' ? 'bg-white shadow-sm text-blue-500' : 'text-gray-400 hover:text-gray-600'}`}
                  onClick={() => setActiveView('list')}
                >
                  <i className="fas fa-list"></i>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all ${activeFilter === filter ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-500'}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="hidden md:flex gap-2 ml-auto">
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors">
                  <i className="fas fa-signal"></i>
                  <span>Độ khó</span>
                  <i className="fas fa-chevron-down text-xs"></i>
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors">
                  <i className="fas fa-clock"></i>
                  <span>Thời lượng</span>
                  <i className="fas fa-chevron-down text-xs"></i>
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors">
                  <i className="fas fa-filter"></i>
                  <span>Kỹ năng</span>
                  <i className="fas fa-chevron-down text-xs"></i>
                </button>
              </div>
              {/* Mobile filter button */}
              <button className="md:hidden ml-auto w-9 h-9 flex items-center justify-center bg-white border border-gray-200 rounded-lg text-gray-600">
                <i className="fas fa-sliders-h"></i>
              </button>
            </div>
          </div>

          {/* Test Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-5 mb-4 md:mb-8">
            {tests.map((test) => (
              <div
                key={test.id}
                className={`bg-white rounded-xl md:rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group ${test.featured ? 'ring-2 ring-blue-500/20' : ''}`}
                onClick={() => handleTestClick(test.id)}
              >
                <div className="relative h-32 sm:h-44 overflow-hidden">
                  {test.recommended && (
                    <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 px-2 sm:px-3 py-0.5 sm:py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-[10px] sm:text-xs font-semibold rounded-full">Đề xuất cho bạn</span>
                  )}
                  <button
                    className={`absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm transition-all ${bookmarkedTests.includes(test.id) ? 'bg-blue-500 text-white' : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-blue-500 hover:text-white'}`}
                    onClick={(e) => toggleBookmark(test.id, e)}
                  >
                    <i className={bookmarkedTests.includes(test.id) ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
                  </button>
                  <img src={test.thumbnail} alt={test.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-3 sm:p-5">
                  <div className="mb-2 sm:mb-4">
                    <h3 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base line-clamp-2 group-hover:text-blue-500 transition-colors">{test.title}</h3>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                      <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium ${getDifficultyColor(test.difficulty)}`}>
                        {test.difficulty}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <i className="fas fa-clock text-[10px] sm:text-xs"></i>
                        {test.duration}
                      </span>
                      {test.rating && (
                        <span className="hidden sm:flex items-center gap-1 text-amber-500">
                          <i className="fas fa-star text-xs"></i>
                          {test.rating} <span className="text-gray-400">({test.reviewCount})</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-4">
                    {['listening', 'reading', 'writing', 'speaking'].map((skill) => (
                      <div
                        key={skill}
                        className={`relative w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center text-xs sm:text-sm ${test.skills.includes(skill) ? 'bg-blue-100 text-blue-500' : 'bg-gray-100 text-gray-400'}`}
                        title={skill.charAt(0).toUpperCase() + skill.slice(1)}
                      >
                        <i className={`fas ${getSkillIcon(skill)}`}></i>
                        {test.skills.includes(skill) && (
                          <span className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <i className="fas fa-check text-white text-[6px] sm:text-[8px]"></i>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex-1 py-2 sm:py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium text-sm sm:text-base rounded-lg sm:rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-1.5 sm:gap-2" onClick={(e) => handleStartTest(test.id, e)}>
                      <span>Bắt đầu</span>
                      <i className="fas fa-arrow-right text-xs sm:text-sm"></i>
                    </button>
                    {test.featured && (
                      <button className="hidden sm:flex w-10 h-10 border border-gray-200 rounded-xl items-center justify-center text-gray-400 hover:border-blue-300 hover:text-blue-500 transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                        <i className="fas fa-eye"></i>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-1 sm:gap-2">
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 text-sm hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed" disabled={activePage === 1}>
              <i className="fas fa-chevron-left"></i>
            </button>
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center text-sm sm:text-base font-medium transition-all ${activePage === page ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30' : 'border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-500'}`}
                onClick={() => setActivePage(page)}
              >
                {page}
              </button>
            ))}
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 text-sm hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed" disabled={activePage === 5}>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-full xl:w-80 shrink-0 space-y-4 md:space-y-6 mt-4 xl:mt-0">
          {/* Recent Tests */}
          <div className="bg-white rounded-xl md:rounded-2xl border border-gray-100 p-4 md:p-5">
            <div className="flex items-center gap-2 text-gray-900 font-semibold mb-3 md:mb-4 text-sm md:text-base">
              <i className="fas fa-history text-blue-500"></i>
              Lịch sử gần đây
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-2 sm:gap-3">
              {recentTests.map((test) => (
                <div key={test.id} className="p-2.5 md:p-3 bg-slate-50 rounded-lg md:rounded-xl hover:bg-blue-50 transition-colors cursor-pointer" onClick={() => handleTestClick(test.id)}>
                  <div className="font-medium text-gray-900 text-xs md:text-sm mb-1 line-clamp-1">{test.title}</div>
                  <div className="flex items-center justify-between text-[10px] md:text-xs">
                    <span className="text-gray-500">{test.date}</span>
                    <span className="font-semibold text-blue-500">{test.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Goals */}
          <div className="bg-white rounded-xl md:rounded-2xl border border-gray-100 p-4 md:p-5">
            <div className="flex items-center gap-2 text-gray-900 font-semibold mb-3 md:mb-4 text-sm md:text-base">
              <i className="fas fa-bullseye text-blue-500"></i>
              Mục tiêu tuần này
            </div>

            <div className="flex flex-row xl:flex-col items-center gap-4 xl:gap-0">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 xl:w-40 xl:h-40 mb-0 xl:mb-4 shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#2563EB', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#10B981', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  <circle className="fill-none stroke-slate-100 stroke-[8]" cx="80" cy="80" r="70" />
                  <circle
                    className="progress-ring-circle-progress fill-none stroke-[url(#progressGradient)] stroke-[8] transition-all duration-1000"
                    cx="80"
                    cy="80"
                    r="70"
                    strokeLinecap="round"
                    strokeDasharray="440"
                    strokeDashoffset="154"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-xl sm:text-2xl xl:text-3xl font-bold text-gray-900">{weeklyGoal.percentage}%</div>
                  <div className="text-xs sm:text-sm text-gray-500">Hoàn thành</div>
                </div>
              </div>

              <div className="flex-1 xl:w-full space-y-2 xl:space-y-3">
                <div className="flex items-center justify-between py-1.5 xl:py-2 border-b border-gray-100">
                  <span className="text-xs xl:text-sm text-gray-500">Bài thi hoàn thành</span>
                  <span className="font-semibold text-gray-900 text-sm xl:text-base">{weeklyGoal.completed}/{weeklyGoal.total}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 xl:py-2 border-b border-gray-100">
                  <span className="text-xs xl:text-sm text-gray-500">Thời gian học</span>
                  <span className="font-semibold text-gray-900 text-sm xl:text-base">{weeklyGoal.studyHours}h/{weeklyGoal.targetHours}h</span>
                </div>
                <div className="flex items-center justify-between py-1.5 xl:py-2">
                  <span className="text-xs xl:text-sm text-gray-500">Điểm mục tiêu</span>
                  <span className="font-semibold text-gray-900 text-sm xl:text-base">{weeklyGoal.currentScore}/{weeklyGoal.targetScore}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Dashboard;
