import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';

function TestDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [expandedSkills, setExpandedSkills] = useState([]);
  const [notesExpanded, setNotesExpanded] = useState(false);

  const testData = {
    id: 1,
    title: 'IELTS Academic Practice Test 2024',
    thumbnail: 'https://storage.googleapis.com/forge-sites/2f890942e9386da88e573bc4ad201ac5ea5d2b74c749a26444f1350c6374b5fc.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251107%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251107T154716Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=82597c9f231984096a9d8bcf226979ba68f6824a6e61d59dce813017791b7f6473ba0b494156d1a0d1195b004d0c169400e405c5801d6a923043c2fade77c7c9be89a7ca8a2526b93a2c9ab59f248838223be44ccfb9ab806d6c81424af9520aeb2f2edc74c79434437cdd9bbfa4a8d3521fdd8afa3c7934733f5b416ea153fa54393d87106d191c5d2c23b39c6b4592991df9d94ad95c880819e87a501cae25c9bb6db03b809678795d8aca7e79af1e9bb7dbaff12ac743e8a7b11717a034d60008e499f1ca4df968b3c690491a387d48f3e4ffe5c0e3a471f19e4fa0b7829b4595af08d138d53da0382e9af491fd16cd3ddfea4fab1b111174f3fe0352ae79',
    difficulty: 'Intermediate',
    level: 'B2-C1',
    rating: 4.8,
    reviewCount: 342,
    attemptCount: 2847,
    duration: '165 phút',
    verified: true,
    description: 'Bài test thực hành IELTS Academic hoàn chỉnh với format chuẩn theo đúng quy định của British Council. Bài test bao gồm đầy đủ 4 kỹ năng: Listening, Reading, Writing và Speaking với độ khó tương đương kỳ thi thực tế. Được thiết kế bởi giáo viên có chứng chỉ IELTS 8.5 và kinh nghiệm giảng dạy 10 năm.',
    skills: [
      {
        id: 1,
        name: 'Listening',
        icon: 'fa-headphones',
        color: 'listening',
        time: '30 phút',
        details: {
          questions: '40 câu',
          parts: '4 phần',
          types: 'Multiple choice, Gap-fill, Matching',
          scoring: 'Band 0-9'
        }
      },
      {
        id: 2,
        name: 'Reading',
        icon: 'fa-book-open',
        color: 'reading',
        time: '60 phút',
        details: {
          questions: '40 câu',
          parts: '3 passages',
          types: 'True/False, Matching, Summary',
          scoring: 'Band 0-9'
        }
      },
      {
        id: 3,
        name: 'Speaking',
        icon: 'fa-microphone',
        color: 'speaking',
        time: '15 phút',
        details: {
          parts: '3 parts',
          part1: 'Introduction & Interview (4-5 phút)',
          part2: 'Long turn (3-4 phút)',
          part3: 'Discussion (4-5 phút)'
        }
      },
      {
        id: 4,
        name: 'Writing',
        icon: 'fa-pen',
        color: 'writing',
        time: '60 phút',
        details: {
          questions: '2 tasks',
          task1: '150 từ (Report/Graph/Chart)',
          task2: '250 từ (Essay)',
          scoring: 'Band 0-9 (4 tiêu chí)'
        }
      }
    ],
    requirements: [
      { icon: 'fa-volume-up', text: 'Môi trường yên tĩnh, không bị làm phiền' },
      { icon: 'fa-headphones', text: 'Tai nghe hoặc loa chất lượng tốt' },
      { icon: 'fa-clock', text: '165 phút không bị gián đoạn' },
      { icon: 'fa-wifi', text: 'Kết nối internet ổn định' }
    ],
    leaderboard: [
      { rank: 1, name: 'Trần Hoàng', avatar: 'TH', score: 8.5, date: '3 ngày trước', badge: 'gold' },
      { rank: 2, name: 'Lê Phương', avatar: 'LP', score: 8.0, date: '5 ngày trước', badge: 'silver' },
      { rank: 3, name: 'Nguyễn Hằng', avatar: 'NH', score: 7.5, date: '1 tuần trước', badge: 'bronze' },
      { rank: 4, name: 'Phạm Minh', avatar: 'PM', score: 7.5, date: '1 tuần trước', badge: 'other' },
      { rank: 5, name: 'Vũ Thảo', avatar: 'VT', score: 7.0, date: '2 tuần trước', badge: 'other' }
    ],
    reviews: [
      {
        id: 1,
        name: 'Mai Hương',
        avatar: 'MH',
        rating: 5,
        date: '2 ngày trước',
        text: 'Bài test rất chất lượng, format giống 100% với bài thi thật. Phần listening audio rất rõ ràng, reading passages có độ khó vừa phải. Đặc biệt là phần chấm writing rất chi tiết, giúp mình biết được lỗi sai cụ thể. Rất recommend cho ai đang luyện thi IELTS!'
      },
      {
        id: 2,
        name: 'Quang Anh',
        avatar: 'QA',
        rating: 4,
        date: '5 ngày trước',
        text: 'Bài test hay, câu hỏi đa dạng. Tuy nhiên mình thấy phần speaking hơi khó so với level intermediate. Nhưng nhìn chung là bài test rất tốt để luyện tập, giao diện dễ sử dụng và có timer rất tiện.'
      },
      {
        id: 3,
        name: 'Thùy Linh',
        avatar: 'TL',
        rating: 5,
        date: '1 tuần trước',
        text: 'Excellent! Mình đã thi IELTS được 7.5 overall nhờ luyện với các bài test này. Phần feedback sau khi làm xong rất chi tiết, giúp mình cải thiện từng kỹ năng một cách hiệu quả. Đặc biệt phần reading với giao diện split screen rất tiện lợi!'
      }
    ],
    relatedTests: [
      { id: 2, title: 'IELTS General Training Test', icon: 'fa-book-open', time: '165 phút', rating: 4.7 },
      { id: 3, title: 'TOEFL iBT Practice Test', icon: 'fa-graduation-cap', time: '180 phút', rating: 4.6 },
      { id: 4, title: 'Business English Test', icon: 'fa-briefcase', time: '90 phút', rating: 4.5 },
      { id: 5, title: 'Academic Writing Practice', icon: 'fa-pen', time: '60 phút', rating: 4.8 }
    ],
    creator: {
      name: 'Dr. Thảo Nguyễn',
      avatar: 'DT',
      credentials: 'IELTS 8.5 • 10 năm kinh nghiệm'
    },
    importantNotes: [
      'Bài test không thể tạm dừng sau khi bắt đầu',
      'Bạn chỉ có thể làm bài test này 1 lần',
      'Kết quả sẽ được lưu lại và hiển thị sau khi hoàn thành',
      'Đảm bảo kết nối internet ổn định trong suốt quá trình làm bài',
      'Không được sử dụng từ điển hoặc công cụ hỗ trợ'
    ]
  };

  const sectionRoutes = {
    Listening: (testId) => `/test/${testId}/listening`,
    Reading: (testId) => `/test/${testId}/reading`,
    Writing: (testId) => `/test/${testId}/writing`,
    Speaking: (testId) => `/test/${testId}/speaking`
  };

  const toggleSkill = (skillId) => {
    if (expandedSkills.includes(skillId)) {
      setExpandedSkills(expandedSkills.filter(id => id !== skillId));
    } else {
      setExpandedSkills([...expandedSkills, skillId]);
    }
  };

  const handleStartTest = () => {
    if (window.confirm('Bạn có chắc chắn muốn bắt đầu bài test? Bài test không thể tạm dừng sau khi bắt đầu.')) {
      navigate(`/test/${id}/listening`);
    }
  };

  const handleOpenSection = (sectionName) => {
    const buildPath = sectionRoutes[sectionName];
    if (buildPath) {
      navigate(buildPath(id));
    }
  };

  const getSkillColor = (color) => {
    switch (color) {
      case 'listening': return 'bg-blue-100 text-blue-500';
      case 'reading': return 'bg-green-100 text-green-500';
      case 'speaking': return 'bg-purple-100 text-purple-500';
      case 'writing': return 'bg-orange-100 text-orange-500';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  const getRankBadgeColor = (badge) => {
    switch (badge) {
      case 'gold': return 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white';
      case 'silver': return 'bg-gradient-to-r from-gray-300 to-gray-400 text-white';
      case 'bronze': return 'bg-gradient-to-r from-amber-600 to-amber-700 text-white';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<i key={i} className="fas fa-star text-amber-400"></i>);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<i key={i} className="fas fa-star-half-alt text-amber-400"></i>);
      } else {
        stars.push(<i key={i} className="far fa-star text-gray-300"></i>);
      }
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <i className="fas fa-graduation-cap text-white text-lg"></i>
            </div>
            <div className="text-xl font-bold text-gray-900">EnglishTest <span className="text-blue-500">Pro</span></div>
          </a>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">NA</div>
            <div className="text-sm font-medium text-gray-700">Nguyen Van A</div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center gap-2 text-sm">
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }} className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
              <i className="fas fa-home"></i> Dashboard
            </a>
            <span className="text-gray-300"><i className="fas fa-chevron-right text-xs"></i></span>
            <span className="text-gray-900 font-medium">{testData.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Left Column */}
          <div className="flex-1 min-w-0 space-y-8">
            {/* Test Header */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="flex flex-col md:flex-row">
                <div className="relative md:w-80 h-52 md:h-auto shrink-0">
                  <img src={testData.thumbnail} alt={testData.title} className="w-full h-full object-cover" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">{testData.difficulty}</span>
                </div>
                <div className="p-6 flex-1">
                  <div className="flex items-start gap-3 mb-4">
                    <h1 className="text-2xl font-bold text-gray-900 flex-1">{testData.title}</h1>
                    {testData.verified && (
                      <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full whitespace-nowrap">
                        <i className="fas fa-check-circle"></i> Verified
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <i className="fas fa-signal text-blue-500"></i>
                      <span>Cấp độ: <strong className="text-gray-900">{testData.level}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="fas fa-clock text-blue-500"></i>
                      <span>Thời gian: <strong className="text-gray-900">{testData.duration}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="fas fa-users text-blue-500"></i>
                      <span><strong className="text-gray-900">{testData.attemptCount.toLocaleString()}</strong> người đã làm</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-0.5">{renderStars(testData.rating)}</div>
                    <span className="text-sm text-gray-500">{testData.rating} ({testData.reviewCount} đánh giá)</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{testData.description}</p>
                </div>
              </div>
            </div>

            {/* Skills Breakdown */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Bạn sẽ làm gì trong bài test này</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {testData.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className={`bg-white rounded-xl border border-gray-100 p-5 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ${expandedSkills.includes(skill.id) ? 'ring-2 ring-blue-500/20' : ''}`}
                    onClick={() => toggleSkill(skill.id)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getSkillColor(skill.color)}`}>
                          <i className={`fas ${skill.icon} text-xl`}></i>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{skill.name}</div>
                          <div className="text-sm text-gray-500">{skill.time}</div>
                        </div>
                      </div>
                      <i className={`fas fa-chevron-down text-gray-400 transition-transform duration-200 ${expandedSkills.includes(skill.id) ? 'rotate-180' : ''}`}></i>
                    </div>
                    <div className={`overflow-hidden transition-all duration-300 ${expandedSkills.includes(skill.id) ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="pt-3 border-t border-gray-100 space-y-2">
                        {Object.entries(skill.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="text-gray-500">
                              {key === 'questions' && 'Số câu hỏi:'}
                              {key === 'parts' && 'Số phần:'}
                              {key === 'types' && 'Dạng câu hỏi:'}
                              {key === 'scoring' && 'Chấm điểm:'}
                              {key === 'task1' && 'Task 1:'}
                              {key === 'task2' && 'Task 2:'}
                              {key === 'part1' && 'Part 1:'}
                              {key === 'part2' && 'Part 2:'}
                              {key === 'part3' && 'Part 3:'}
                            </span>
                            <span className="font-medium text-gray-900">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="mt-3 w-full py-2 text-sm text-blue-500 font-medium hover:text-blue-600 flex items-center justify-center gap-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenSection(skill.name);
                      }}
                    >
                      Mở phần {skill.name}
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Bạn cần chuẩn bị</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {testData.requirements.map((req, index) => (
                  <div key={index} className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-500">
                      <i className={`fas ${req.icon}`}></i>
                    </div>
                    <span className="text-sm text-gray-700">{req.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Leaderboard Preview */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Bảng xếp hạng</h2>
                <a href="#" className="text-sm text-blue-500 hover:text-blue-600 font-medium flex items-center gap-1">
                  Xem tất cả <i className="fas fa-arrow-right"></i>
                </a>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100">
                {testData.leaderboard.map((item) => (
                  <div key={item.rank} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${getRankBadgeColor(item.badge)}`}>{item.rank}</div>
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">{item.avatar}</div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.date}</div>
                    </div>
                    <div className="text-lg font-bold text-blue-500">{item.score}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Đánh giá từ học viên</h2>
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-bold text-gray-900">{testData.rating}</div>
                  <div>
                    <div className="flex gap-0.5">{renderStars(testData.rating)}</div>
                    <div className="text-sm text-gray-500">{testData.reviewCount} đánh giá</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {testData.reviews.map((review) => (
                  <div key={review.id} className="bg-white rounded-xl border border-gray-100 p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">{review.avatar}</div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{review.name}</div>
                        <div className="text-xs text-gray-500">{review.date}</div>
                      </div>
                      <div className="flex gap-0.5">{renderStars(review.rating)}</div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Tests */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Các bài test liên quan</h2>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {testData.relatedTests.map((test) => (
                  <div
                    key={test.id}
                    className="flex-shrink-0 w-48 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                    onClick={() => navigate(`/test/${test.id}`)}
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-500 mb-3">
                      <i className={`fas ${test.icon}`}></i>
                    </div>
                    <div className="font-medium text-gray-900 text-sm mb-2 line-clamp-2">{test.title}</div>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><i className="fas fa-clock"></i> {test.time}</span>
                      <span className="flex items-center gap-1"><i className="fas fa-star text-amber-400"></i> {test.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 shrink-0 hidden lg:block space-y-6">
            {/* Start Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Sẵn sàng bắt đầu?</h3>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <i className="fas fa-hourglass-half text-blue-500"></i>
                <span className="text-sm">Thời gian: {testData.duration}</span>
              </div>
              <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2" onClick={handleStartTest}>
                <i className="fas fa-play-circle"></i>
                <span>Bắt đầu bài test</span>
              </button>

              <div className="mt-6">
                <div className="flex items-center justify-between cursor-pointer py-2" onClick={() => setNotesExpanded(!notesExpanded)}>
                  <div className="flex items-center gap-2 text-amber-600 font-medium text-sm">
                    <i className="fas fa-exclamation-triangle"></i>
                    Lưu ý quan trọng
                  </div>
                  <i
                    className="fas fa-chevron-down text-gray-400 text-xs transition-transform duration-200"
                    style={{ transform: notesExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  ></i>
                </div>
                <div className={`overflow-hidden transition-all duration-300 ${notesExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <ul className="mt-3 space-y-2">
                    {testData.importantNotes.map((note, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <i className="fas fa-circle text-[4px] mt-2 text-gray-400"></i>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Creator Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">TEST ĐƯỢC TẠO BỞI</div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">{testData.creator.avatar}</div>
                <div>
                  <div className="font-semibold text-gray-900">{testData.creator.name}</div>
                  <div className="text-sm text-gray-500">{testData.creator.credentials}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default TestDetail;
