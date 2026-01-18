import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SectionNavigation from '../components/SectionNavigation';

function TestUI() {
  const navigate = useNavigate();
  const { id } = useParams();

  // State management
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [fontSize, setFontSize] = useState(17);
  const [showSettings, setShowSettings] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(45 * 60 + 30); // 45:30
  const [showToast, setShowToast] = useState(false);
  const [currentHighlightColor, setCurrentHighlightColor] = useState('yellow');
  const [settings, setSettings] = useState({
    darkMode: false,
    syncScroll: false,
    lineNumbers: false,
    fontFamily: 'Lato, sans-serif'
  });

  // Mock test data
  const testData = {
    title: 'IELTS Reading Test - Passage 1 of 3',
    passage: {
      title: 'The Evolution of Renewable Energy',
      readingTime: '~6 minutes',
      wordCount: 847,
      difficulty: 'Band 7-8 level',
      content: `The global energy landscape has undergone a remarkable transformation over the past two decades, with renewable energy sources emerging as viable alternatives to traditional fossil fuels. Solar, wind, and hydroelectric power have transitioned from niche technologies to mainstream energy solutions, driven by technological advancements, decreasing costs, and growing environmental concerns. This shift represents not merely a change in energy production methods, but a fundamental reimagining of how societies generate and consume power.

Solar photovoltaic technology exemplifies this evolution most dramatically. In the early 2000s, solar panels were prohibitively expensive, costing approximately $5 per watt of generating capacity. Today, that figure has plummeted to less than $0.50 per watt in many markets, making solar energy cost-competitive with conventional power sources. This dramatic price reduction stems from improved manufacturing processes, economies of scale, and innovations in materials science. Modern solar cells achieve conversion efficiencies exceeding 22%, compared to just 15% a decade ago. Furthermore, advances in energy storage technology, particularly lithium-ion batteries, have addressed the intermittency challenges that previously limited solar energy's reliability. These batteries now enable households and businesses to store excess solar energy generated during peak sunlight hours for use during evening periods, effectively creating self-sufficient energy systems.

Wind energy has experienced a parallel trajectory of rapid development and deployment. Offshore wind farms, once considered impractical due to engineering challenges and high costs, now represent some of the world's largest renewable energy installations. The Hornsea Project in the United Kingdom, for instance, generates sufficient electricity to power over one million homes. Turbine technology has advanced significantly, with modern units featuring blade spans exceeding 220 meters and generating capacities of 12 megawatts or more per turbine. These improvements have made wind energy economically viable in regions previously deemed unsuitable. Moreover, sophisticated forecasting systems utilizing artificial intelligence can now predict wind patterns with remarkable accuracy, enabling grid operators to integrate wind power more effectively into national electricity networks. The combination of technological progress and supportive government policies has positioned wind energy as a cornerstone of many nations' decarbonization strategies, with some countries already generating more than 40% of their electricity from wind sources.`
    },
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        text: 'According to the passage, what was the approximate cost per watt of solar panel capacity in the early 2000s?',
        options: [
          '$0.50 per watt',
          '$5 per watt',
          '$22 per watt',
          'The passage does not specify'
        ]
      },
      {
        id: 2,
        type: 'multiple-choice',
        text: 'What is the main advantage of lithium-ion batteries mentioned in the passage?',
        options: [
          'They are cheaper than other battery types',
          'They can store excess solar energy for later use',
          'They improve solar panel efficiency',
          'They reduce manufacturing costs'
        ]
      },
      {
        id: 3,
        type: 'true-false',
        text: 'The Hornsea Project generates enough electricity to power over one million homes.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN']
      },
      {
        id: 4,
        type: 'dropdown',
        text: 'Modern solar cells achieve conversion efficiencies exceeding __________.',
        options: ['Select an answer', '15%', '22%', '40%', '50%']
      },
      {
        id: 5,
        type: 'multiple-choice',
        text: 'Which of the following is NOT mentioned as a factor in the development of renewable energy?',
        options: [
          'Technological advancements',
          'Decreasing costs',
          'Environmental concerns',
          'Government subsidies for consumers'
        ]
      },
      {
        id: 6,
        type: 'multiple-choice',
        text: 'What role does artificial intelligence play in wind energy according to the passage?',
        options: [
          'It designs more efficient turbines',
          'It predicts wind patterns for grid integration',
          'It reduces the cost of wind farms',
          'It increases turbine blade spans'
        ]
      },
      {
        id: 7,
        type: 'true-false',
        text: 'Some countries now generate more than 40% of their electricity from wind sources.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN']
      },
      {
        id: 8,
        type: 'multiple-choice',
        text: 'The passage suggests that offshore wind farms were once considered:',
        options: [
          'The most efficient form of renewable energy',
          'Impractical due to engineering challenges',
          'Too expensive for any country to afford',
          'Less effective than solar energy'
        ]
      },
      {
        id: 9,
        type: 'dropdown',
        text: 'Modern wind turbine units can generate __________ or more per turbine.',
        options: ['Select an answer', '5 megawatts', '12 megawatts', '22 megawatts', '40 megawatts']
      },
      {
        id: 10,
        type: 'multiple-choice',
        text: 'What does the passage identify as the primary shift in renewable energy?',
        options: [
          'A change from expensive to affordable technology',
          'A transition from niche to mainstream energy solutions',
          'A move from government to private sector control',
          'A shift from research to commercial production'
        ]
      }
    ]
  };

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-save simulation
  useEffect(() => {
    const autoSave = setInterval(() => {
      if (Object.keys(answers).length > 0) {
        showToastNotification();
      }
    }, 30000); // Every 30 seconds

    return () => clearInterval(autoSave);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
    showToastNotification();
  };

  const toggleMarkForReview = (questionId) => {
    setMarkedForReview(prev => 
      prev.includes(questionId)
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const changeFontSize = (delta) => {
    if (delta === 0) {
      setFontSize(17);
    } else if (delta === -1 && fontSize > 14) {
      setFontSize(prev => prev - 1);
    } else if (delta === 1 && fontSize < 20) {
      setFontSize(prev => prev + 1);
    }
  };

  const toggleSetting = (settingName) => {
    setSettings(prev => ({
      ...prev,
      [settingName]: !prev[settingName]
    }));
  };

  const showToastNotification = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleSubmit = () => {
    const answeredCount = Object.keys(answers).length;
    const totalQuestions = testData.questions.length;
    
    if (answeredCount < totalQuestions) {
      if (!window.confirm(`Bạn mới trả lời ${answeredCount}/${totalQuestions} câu hỏi. Bạn có chắc muốn nộp bài?`)) {
        return;
      }
    }
    
    alert('Bài test đã được nộp! Đang chuyển đến trang kết quả...');
    navigate(`/test/${id}/results`);
  };

  const getAnsweredCount = () => {
    return Object.keys(answers).length;
  };

  const getProgressCircles = () => {
    return testData.questions.map((q, index) => (
      <div
        key={q.id}
        className={`w-2.5 h-2.5 rounded-full ${answers[q.id] ? 'bg-green-500' : 'bg-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <SectionNavigation currentSection="reading" />
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm px-3 md:px-6 py-2 md:py-3 flex flex-wrap items-center justify-between gap-2 md:gap-4">
        <div className="flex items-center gap-2 md:gap-6 flex-wrap">
          <div className="font-semibold text-gray-900 text-sm md:text-base hidden sm:block">{testData.title}</div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex gap-1">
              {getProgressCircles()}
            </div>
            <span className="text-sm text-gray-500">
              {getAnsweredCount()}/{testData.questions.length} answered
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg font-mono text-sm md:text-lg font-bold ${timeRemaining < 300 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
            <i className="fas fa-clock"></i>
            <span>{formatTime(timeRemaining)}</span>
          </div>
          <button 
            className="px-3 md:px-5 py-2 md:py-2.5 bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base" 
            onClick={handleSubmit}
            disabled={getAnsweredCount() === 0}
          >
            Nộp bài
          </button>
          <button 
            className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center text-gray-500"
            onClick={() => setShowSettings(true)}
          >
            <i className="fas fa-cog"></i>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-auto">
        {/* Left Panel - Reading Passage */}
        <div className="w-full lg:w-1/2 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col">
          <div className="p-4 md:p-6 border-b border-gray-100">
            <div className="text-lg md:text-xl font-bold text-gray-900 mb-1">{testData.passage.title}</div>
            <div className="flex items-center gap-1 text-xs md:text-sm text-gray-500">
              <i className="far fa-clock"></i>
              {testData.passage.readingTime}
            </div>
          </div>

          <div className="px-3 md:px-6 py-2 md:py-3 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2 md:gap-4 bg-slate-50">
            <div className="flex items-center gap-2 md:gap-3">
              <span className="text-xs font-medium text-gray-500 hidden sm:inline">Font size:</span>
              <button className="w-7 h-7 md:w-8 md:h-8 rounded bg-white border border-gray-200 hover:bg-gray-50 text-xs md:text-sm font-medium" onClick={() => changeFontSize(-1)}>A-</button>
              <button className="w-7 h-7 md:w-8 md:h-8 rounded bg-white border border-gray-200 hover:bg-gray-50 text-xs md:text-sm font-medium" onClick={() => changeFontSize(0)}>A</button>
              <button className="w-7 h-7 md:w-8 md:h-8 rounded bg-white border border-gray-200 hover:bg-gray-50 text-xs md:text-sm font-medium" onClick={() => changeFontSize(1)}>A+</button>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <span className="text-xs font-medium text-gray-500">Highlight:</span>
              <div 
                className={`w-5 h-5 md:w-6 md:h-6 rounded-full bg-yellow-300 cursor-pointer border-2 ${currentHighlightColor === 'yellow' ? 'border-gray-800' : 'border-transparent'}`}
                onClick={() => setCurrentHighlightColor('yellow')}
              />
              <div 
                className={`w-5 h-5 md:w-6 md:h-6 rounded-full bg-green-300 cursor-pointer border-2 ${currentHighlightColor === 'green' ? 'border-gray-800' : 'border-transparent'}`}
                onClick={() => setCurrentHighlightColor('green')}
              />
              <div 
                className={`w-5 h-5 md:w-6 md:h-6 rounded-full bg-blue-300 cursor-pointer border-2 ${currentHighlightColor === 'blue' ? 'border-gray-800' : 'border-transparent'}`}
                onClick={() => setCurrentHighlightColor('blue')}
              />
              <div 
                className={`w-5 h-5 md:w-6 md:h-6 rounded-full bg-pink-300 cursor-pointer border-2 ${currentHighlightColor === 'pink' ? 'border-gray-800' : 'border-transparent'}`}
                onClick={() => setCurrentHighlightColor('pink')}
              />
            </div>
            <div className="hidden md:flex gap-1">
              <button className="w-7 h-7 md:w-8 md:h-8 rounded bg-white border border-gray-200 hover:bg-gray-50 text-gray-500" title="Add note">
                <i className="fas fa-sticky-note"></i>
              </button>
              <button className="w-7 h-7 md:w-8 md:h-8 rounded bg-white border border-gray-200 hover:bg-gray-50 text-gray-500" title="Print">
                <i className="fas fa-print"></i>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            <div 
              className="prose prose-slate max-w-none" 
              style={{ 
                fontSize: `${fontSize}px`,
                fontFamily: settings.fontFamily
              }}
            >
              <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">{testData.passage.title}</h2>
              {testData.passage.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-3 md:mb-4 leading-relaxed text-gray-700 text-sm md:text-base">{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="px-3 md:px-6 py-2 md:py-3 border-t border-gray-100 flex items-center justify-between bg-slate-50">
            <div className="text-xs md:text-sm text-gray-500">{testData.passage.wordCount} words</div>
            <div className="px-2 md:px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">{testData.passage.difficulty}</div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-1 bg-slate-200 cursor-col-resize hover:bg-blue-500 transition-colors"></div>

        {/* Right Panel - Questions */}
        <div className="w-full lg:w-1/2 bg-slate-50 flex flex-col">
          <div className="flex border-b border-gray-200 bg-white overflow-x-auto">
            <div 
              className={`flex-1 min-w-0 px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${activeTab === 0 ? 'text-blue-600 border-b-2 border-blue-500 bg-blue-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setActiveTab(0)}
            >
              Q 1-4
            </div>
            <div 
              className={`flex-1 min-w-0 px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${activeTab === 1 ? 'text-blue-600 border-b-2 border-blue-500 bg-blue-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setActiveTab(1)}
            >
              Q 5-7
            </div>
            <div 
              className={`flex-1 min-w-0 px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${activeTab === 2 ? 'text-blue-600 border-b-2 border-blue-500 bg-blue-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setActiveTab(2)}
            >
              Q 8-10
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3 md:space-y-4">
            {testData.questions.map((question, index) => (
              <div 
                key={question.id}
                className={`bg-white rounded-xl border p-3 md:p-5 transition-all ${answers[question.id] ? 'border-green-300 shadow-md' : 'border-gray-200'}`}
              >
                <div className="flex items-center justify-between mb-2 md:mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-bold ${answers[question.id] ? 'bg-green-500 text-white' : 'bg-slate-100 text-gray-600'}`}>
                      {question.id}
                    </span>
                    <span className="text-xs md:text-sm font-medium text-gray-500">Question {question.id}</span>
                  </div>
                  <label className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-gray-500 cursor-pointer hover:text-amber-600">
                    <input 
                      type="checkbox"
                      className="w-3 h-3 md:w-4 md:h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                      checked={markedForReview.includes(question.id)}
                      onChange={() => toggleMarkForReview(question.id)}
                    />
                    <span className="hidden sm:inline">Mark for review</span>
                    <i className="fas fa-flag sm:hidden"></i>
                  </label>
                </div>
                <div className="text-gray-900 mb-3 md:mb-4 leading-relaxed text-sm md:text-base">
                  {question.text}
                </div>

                {question.type === 'multiple-choice' && (
                  <div className="space-y-2">
                    {question.options.map((option, optIndex) => (
                      <div 
                        key={optIndex}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${answers[question.id] === option ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
                        onClick={() => handleAnswerChange(question.id, option)}
                      >
                        <input 
                          type="radio"
                          name={`question-${question.id}`}
                          value={option}
                          checked={answers[question.id] === option}
                          onChange={() => handleAnswerChange(question.id, option)}
                          className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                        />
                        <label className="flex-1 text-gray-700 cursor-pointer">{option}</label>
                      </div>
                    ))}
                  </div>
                )}

                {question.type === 'true-false' && (
                  <div className="flex gap-3">
                    {question.options.map((option, optIndex) => (
                      <button 
                        key={optIndex}
                        className={`flex-1 py-3 rounded-lg border font-medium transition-all ${answers[question.id] === option ? 'border-blue-500 bg-blue-500 text-white' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
                        onClick={() => handleAnswerChange(question.id, option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {question.type === 'dropdown' && (
                  <select
                    className="w-full p-3 border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    value={answers[question.id] || ''}
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  >
                    {question.options.map((option, optIndex) => (
                      <option key={optIndex} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Navigation */}
          <div className="p-3 md:p-4 bg-white border-t border-gray-200 flex items-center justify-between">
            <div className="flex gap-2">
              <button className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-xs md:text-sm">
                <i className="fas fa-chevron-left"></i>
                <span className="hidden sm:inline">Previous</span>
              </button>
              <button className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xs md:text-sm">
                <span className="hidden sm:inline">Next</span>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
            <button className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-xs md:text-sm">
              <i className="fas fa-list"></i>
              <span className="hidden sm:inline">All Questions</span>
            </button>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowSettings(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 md:p-5 border-b border-gray-100">
              <div className="text-base md:text-lg font-semibold text-gray-900">Reading Settings</div>
              <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600" onClick={() => setShowSettings(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-4 md:p-5 space-y-3 md:space-y-4">
              <div className="flex items-center justify-between py-2">
                <div className="font-medium text-gray-700">Dark Mode</div>
                <div 
                  className={`w-12 h-6 rounded-full cursor-pointer transition-colors ${settings.darkMode ? 'bg-blue-500' : 'bg-gray-200'}`}
                  onClick={() => toggleSetting('darkMode')}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform mt-0.5 ${settings.darkMode ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <div className="font-medium text-gray-700">Sync Scroll</div>
                <div 
                  className={`w-12 h-6 rounded-full cursor-pointer transition-colors ${settings.syncScroll ? 'bg-blue-500' : 'bg-gray-200'}`}
                  onClick={() => toggleSetting('syncScroll')}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform mt-0.5 ${settings.syncScroll ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <div className="font-medium text-gray-700">Line Numbers</div>
                <div 
                  className={`w-12 h-6 rounded-full cursor-pointer transition-colors ${settings.lineNumbers ? 'bg-blue-500' : 'bg-gray-200'}`}
                  onClick={() => toggleSetting('lineNumbers')}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform mt-0.5 ${settings.lineNumbers ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <div className="font-medium text-gray-700">Font Family</div>
                <select 
                  className="p-2 border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-blue-500"
                  value={settings.fontFamily}
                  onChange={(e) => setSettings(prev => ({ ...prev, fontFamily: e.target.value }))}
                >
                  <option value="Lato, sans-serif">Lato</option>
                  <option value="Georgia, serif">Georgia</option>
                  <option value="Arial, sans-serif">Arial</option>
                  <option value="'Times New Roman', serif">Times New Roman</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      <div className={`fixed bottom-6 right-6 flex items-center gap-2 px-4 py-3 bg-gray-800 text-white rounded-lg shadow-lg transition-all duration-300 ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <i className="fas fa-check-circle text-green-400"></i>
        <span>Your progress has been saved</span>
      </div>
    </div>
  );
}

export default TestUI;
