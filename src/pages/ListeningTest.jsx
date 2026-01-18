import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SectionNavigation from '../components/SectionNavigation';

function ListeningTest() {
  const navigate = useNavigate();
  const { id } = useParams();

  // State management
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(84);
  const [duration] = useState(225);
  const [volume, setVolume] = useState(75);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [replaysRemaining, setReplaysRemaining] = useState(2);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showTranscript, setShowTranscript] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(1530);
  const [answers, setAnswers] = useState({});
  const [notes, setNotes] = useState('');
  const [highlightedInput, setHighlightedInput] = useState(null);
  const [highlightedQuestion, setHighlightedQuestion] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  // eslint-disable-next-line no-unused-vars
  const audioRef = useRef(null);

  // Test data
  const testData = {
    section: 'Section 1 of 4',
    title: 'Campus Conversation - Library Hours',
    accent: 'British English',
    context: 'You will hear a conversation between a student and a librarian about library opening hours and facilities. The student is asking about access times and special collections.',
    instructions: [
      'You will hear the audio ONCE with 2 replay opportunities',
      'Write your answers as you listen',
      'You can make notes during the recording',
      'All answers must be spelled correctly'
    ],
    formQuestions: [
      { id: 1, label: 'Library Main Desk Hours (Monday to Friday):' },
      { id: 2, label: 'Saturday Opening Hours:' },
      { id: 3, label: 'Special Collections Room Opens At:' },
      { id: 4, label: 'Student ID Required After:' },
      { id: 5, label: 'Latest Book Return Time:' }
    ],
    mcqQuestions: [
      {
        id: 6,
        text: 'What service is available 24 hours?',
        options: [
          { value: 'A', label: 'Computer labs' },
          { value: 'B', label: 'Online catalog access' },
          { value: 'C', label: 'Study rooms booking' }
        ]
      },
      {
        id: 7,
        text: 'How many books can students borrow at once?',
        options: [
          { value: 'A', label: 'Up to 5 books' },
          { value: 'B', label: 'Up to 10 books' },
          { value: 'C', label: 'Up to 15 books' }
        ]
      },
      {
        id: 8,
        text: 'What is the fine for late returns?',
        options: [
          { value: 'A', label: '$0.50 per day' },
          { value: 'B', label: '$1.00 per day' },
          { value: 'C', label: '$2.00 per day' }
        ]
      },
      {
        id: 9,
        text: 'Where can students find journal articles?',
        options: [
          { value: 'A', label: 'Ground floor reference section' },
          { value: 'B', label: 'Second floor periodicals room' },
          { value: 'C', label: 'Online database only' }
        ]
      },
      {
        id: 10,
        text: 'What does the librarian recommend for exam preparation?',
        options: [
          { value: 'A', label: 'Booking a private study room' },
          { value: 'B', label: 'Joining a study group' },
          { value: 'C', label: 'Using the quiet reading room' }
        ]
      }
    ],
    transcript: [
      { speaker: 'Student', text: "Hello, I'd like to know about the library opening hours." },
      { speaker: 'Librarian', text: "Of course! The main desk is open from 8 AM to 10 PM, Monday to Friday." },
      { speaker: 'Student', text: "What about weekends?" },
      { speaker: 'Librarian', text: "On Saturdays, we open from 10 AM to 6 PM. We're closed on Sundays." },
      { speaker: 'Student', text: "And the special collections room?" },
      { speaker: 'Librarian', text: "That opens at 9 AM. You'll need your student ID after 6 PM for building access." }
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

  // Audio playback simulation
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return duration;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration, playbackSpeed]);

  // Simulated audio-question synchronization
  useEffect(() => {
    if (isPlaying) {
      const timers = [
        setTimeout(() => highlightInput(1), 3000),
        setTimeout(() => highlightInput(2), 8000),
        setTimeout(() => highlightQuestion(6), 15000),
        setTimeout(() => highlightQuestion(7), 22000)
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [isPlaying]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const skipBackward = () => {
    setCurrentTime(prev => Math.max(0, prev - 10));
  };

  const skipForward = () => {
    setCurrentTime(prev => Math.min(duration, prev + 10));
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const highlightInput = (questionId) => {
    setHighlightedInput(questionId);
    setTimeout(() => setHighlightedInput(null), 1000);
  };

  const highlightQuestion = (questionId) => {
    setHighlightedQuestion(questionId);
    setTimeout(() => setHighlightedQuestion(null), 2000);
  };

  const handleReplay = () => {
    if (replaysRemaining > 0) {
      setCurrentTime(0);
      setIsPlaying(true);
      setReplaysRemaining(prev => prev - 1);
    } else {
      alert('No replays remaining!');
    }
  };

  const handleSubmit = () => {
    const answeredCount = Object.keys(answers).length;
    const totalQuestions = testData.formQuestions.length + testData.mcqQuestions.length;
    
    if (answeredCount < totalQuestions) {
      if (!window.confirm(`You answered ${answeredCount}/${totalQuestions} questions. Are you sure you want to submit?`)) {
        return;
      }
    }
    
    alert('Test submitted! Redirecting to results...');
    navigate(`/test/${id}/results`);
  };

  const getAnsweredQuestions = () => {
    return Object.keys(answers).map(Number);
  };

  const getAnsweredCount = () => {
    return Object.keys(answers).length;
  };

  const generateWaveformBars = () => {
    const heights = [24, 42, 56, 38, 62, 48, 72, 45, 58, 35, 68, 52, 44, 60, 38, 54, 46, 64, 40, 58];
    const progress = (currentTime / duration) * 100;
    
    return heights.map((height, index) => {
      const barProgress = (index / heights.length) * 100;
      return (
        <div
          key={index}
          className={`w-1 rounded-full transition-all duration-300 ${barProgress < progress ? 'bg-blue-500' : 'bg-gray-300'}`}
          style={{ height: `${height}px` }}
        />
      );
    });
  };

  const getProgressCircles = () => {
    return [...Array(10)].map((_, index) => (
      <div
        key={index}
        className={`w-2.5 h-2.5 rounded-full ${answers[index + 1] ? 'bg-green-500' : 'bg-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <SectionNavigation currentSection="listening" />
      
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm px-3 md:px-6 py-2 md:py-3 flex flex-wrap items-center justify-between gap-2 md:gap-4">
        <div className="flex items-center gap-2 md:gap-6 flex-wrap">
          <div className="font-semibold text-gray-900 text-sm md:text-base">IELTS Listening - {testData.section}</div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex gap-1">
              {getProgressCircles()}
            </div>
            <span className="text-sm text-gray-500">
              {getAnsweredCount()}/10 answered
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
        </div>
      </div>

      {/* Main Content - Split Screen */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-auto">
        {/* Left Panel - Audio Player & Context */}
        <div className="w-full lg:w-1/2 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col">
          {/* Audio Title */}
          <div className="p-4 md:p-6 border-b border-gray-100">
            <div className="text-lg md:text-xl font-bold text-gray-900 mb-1">{testData.title}</div>
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <span className="flex items-center gap-1.5 px-2 md:px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-xs font-medium">
                <i className="fas fa-globe"></i>
                {testData.accent}
              </span>
              <span className="flex items-center gap-1.5 px-2 md:px-3 py-1 bg-amber-100 text-amber-600 rounded-full text-xs font-medium">
                <i className="fas fa-redo"></i>
                {replaysRemaining} replays
              </span>
            </div>
          </div>

          {/* Audio Player */}
          <div className="p-4 md:p-6 border-b border-gray-100">
            {/* Waveform */}
            <div className="relative h-16 md:h-20 bg-slate-100 rounded-lg overflow-hidden mb-3 md:mb-4">
              <div 
                className="absolute inset-y-0 left-0 bg-blue-100"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center gap-0.5">
                {generateWaveformBars()}
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex flex-wrap items-center gap-2 md:gap-4">
              <button 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 hover:shadow-xl hover:scale-105 transition-all"
                onClick={togglePlay}
              >
                <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-base md:text-lg`}></i>
              </button>

              <div className="text-xs md:text-sm font-mono">
                <span className="text-blue-600 font-bold">{formatTime(currentTime)}</span>
                <span className="text-gray-400"> / {formatTime(duration)}</span>
              </div>

              <div className="flex flex-wrap items-center gap-1 md:gap-2">
                <button className="px-2 md:px-3 py-1 md:py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs md:text-sm text-gray-600 transition-colors" onClick={skipBackward}>
                  <i className="fas fa-backward mr-1"></i> 10s
                </button>
                
                <select 
                  className="px-2 md:px-3 py-1 md:py-1.5 bg-slate-100 rounded-lg text-xs md:text-sm text-gray-600 border-none focus:ring-2 focus:ring-blue-500"
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
                >
                  <option value="0.75">0.75x</option>
                  <option value="1">1x</option>
                  <option value="1.25">1.25x</option>
                </select>

                <button className="px-2 md:px-3 py-1 md:py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs md:text-sm text-gray-600 transition-colors" onClick={skipForward}>
                  10s <i className="fas fa-forward ml-1"></i>
                </button>

                <button className="px-2 md:px-3 py-1 md:py-1.5 bg-amber-100 hover:bg-amber-200 rounded-lg text-xs md:text-sm text-amber-600 transition-colors" onClick={handleReplay}>
                  <i className="fas fa-redo"></i>
                </button>
              </div>

              <div className="hidden md:flex items-center gap-2 ml-auto">
                <i className="fas fa-volume-up text-gray-400"></i>
                <input 
                  type="range" 
                  className="w-20 h-1 bg-gray-200 rounded-full appearance-none cursor-pointer"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Context & Instructions */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            {/* Context Card */}
            <div className="flex items-start gap-3 md:gap-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 md:p-5 border border-blue-100 mb-4 md:mb-6">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white shrink-0">
                <i className="fas fa-book-open text-sm md:text-base"></i>
              </div>
              <div className="text-gray-700 text-xs md:text-sm leading-relaxed">{testData.context}</div>
            </div>

            {/* Instructions */}
            <div className="mb-6">
              <button 
                className={`w-full flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-colors ${showInstructions ? 'border-blue-300' : ''}`}
                onClick={() => setShowInstructions(!showInstructions)}
              >
                <span className="flex items-center gap-2 text-gray-700 font-medium">
                  <i className="fas fa-info-circle text-blue-500"></i> 
                  Instructions
                </span>
                <i className={`fas fa-chevron-down text-gray-400 transition-transform ${showInstructions ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${showInstructions ? 'max-h-60 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                  <ul className="space-y-2">
                    {testData.instructions.map((instruction, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-600 text-sm">
                        <i className="fas fa-check text-blue-500 mt-0.5"></i>
                        {instruction}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Transcript */}
            <div className="mb-6">
              <button 
                className={`w-full flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-colors ${showTranscript ? 'border-blue-300' : ''}`}
                onClick={() => setShowTranscript(!showTranscript)}
              >
                <span className="flex items-center gap-2 text-gray-700 font-medium">
                  <i className="fas fa-file-alt text-blue-500"></i> 
                  Transcript
                </span>
                <i className={`fas fa-chevron-down text-gray-400 transition-transform ${showTranscript ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${showTranscript ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                <div className="bg-slate-50 rounded-xl p-5 border border-gray-200 space-y-3">
                  {testData.transcript.map((line, index) => (
                    <p key={index} className="text-gray-600 text-sm">
                      <strong className="text-gray-900">{line.speaker}:</strong> {line.text}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes Section */}
            <div>
              <div className="flex items-center gap-2 text-gray-900 font-medium mb-3">
                <i className="fas fa-sticky-note text-amber-500"></i>
                Quick Notes
              </div>
              <textarea 
                className="w-full h-32 p-4 bg-slate-50 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Take notes while listening..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-1 bg-slate-200 cursor-col-resize hover:bg-blue-500 transition-colors"></div>

        {/* Right Panel - Questions */}
        <div className="w-full lg:w-1/2 bg-slate-50 flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-gray-200 bg-white">
            <div 
              className={`flex-1 px-4 py-3 text-center text-sm font-medium cursor-pointer transition-colors ${activeTab === 0 ? 'text-blue-600 border-b-2 border-blue-500 bg-blue-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setActiveTab(0)}
            >
              Questions 1-5 (Fill in)
            </div>
            <div 
              className={`flex-1 px-4 py-3 text-center text-sm font-medium cursor-pointer transition-colors ${activeTab === 1 ? 'text-blue-600 border-b-2 border-blue-500 bg-blue-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
              onClick={() => setActiveTab(1)}
            >
              Questions 6-10 (MCQ)
            </div>
          </div>

          {/* Questions Content */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            {activeTab === 0 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
                <div className="font-semibold text-gray-900 mb-2 text-sm md:text-base">Questions 1-5: Complete the form below</div>
                <div className="text-xs md:text-sm text-gray-500 mb-4 md:mb-6">Write NO MORE THAN TWO WORDS for each answer.</div>

                <div className="bg-slate-50 rounded-xl p-3 md:p-5">
                  <div className="font-semibold text-center text-gray-900 mb-3 md:mb-4 pb-2 md:pb-3 border-b border-gray-200 text-sm md:text-base">University Library Information</div>

                  <div className="space-y-3 md:space-y-4">
                    {testData.formQuestions.map((question) => (
                      <div key={question.id} className="flex flex-col sm:flex-row sm:items-center gap-2 md:gap-4">
                        <div className="flex-1 text-xs md:text-sm text-gray-700">
                          <span className="font-bold text-blue-500 mr-1">{question.id}.</span> {question.label}
                        </div>
                        <input 
                          type="text"
                          className={`w-full sm:w-40 md:w-48 px-2 md:px-3 py-1.5 md:py-2 border-2 rounded-lg text-xs md:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${highlightedInput === question.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 focus:border-blue-500'}`}
                          placeholder="Your answer"
                          value={answers[question.id] || ''}
                          onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="font-semibold text-gray-900 mb-4">Questions 6-10: Choose the correct answer</div>

                {testData.mcqQuestions.map((question) => (
                  <div 
                    key={question.id}
                    className={`p-4 rounded-xl border-2 transition-all bg-white ${highlightedQuestion === question.id ? 'border-blue-500 bg-blue-50' : 'border-gray-100'}`}
                  >
                    <div className="text-gray-900 mb-3">
                      <span className="font-bold text-blue-500 mr-1">{question.id}.</span> {question.text}
                    </div>
                    <div className="space-y-2">
                      {question.options.map((option) => (
                        <label key={option.value} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${answers[question.id] === option.value ? 'bg-blue-100 border-blue-300' : 'bg-slate-50 border-gray-200 hover:bg-gray-100'} border`}>
                          <input 
                            type="radio"
                            name={`q${question.id}`}
                            value={option.value}
                            checked={answers[question.id] === option.value}
                            onChange={() => handleAnswerChange(question.id, option.value)}
                            className="w-4 h-4 text-blue-500"
                          />
                          <span className="text-sm text-gray-700">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Question Navigator */}
          <div className="p-3 md:p-4 bg-white border-t border-gray-200">
            <div className="flex items-center gap-2 text-gray-900 font-medium mb-2 md:mb-3 text-sm md:text-base">
              <i className="fas fa-list-ol text-blue-500"></i>
              Question Navigator
            </div>
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
              {[...Array(10)].map((_, index) => {
                const questionId = index + 1;
                const isAnswered = getAnsweredQuestions().includes(questionId);
                
                return (
                  <div
                    key={questionId}
                    onClick={() => setActiveTab(questionId <= 5 ? 0 : 1)}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-all cursor-pointer
                      ${isAnswered ? 'bg-green-500 text-white' : 'bg-slate-100 text-gray-600 hover:bg-slate-200'}`}
                  >
                    {questionId}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-3 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <button className="flex items-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-2.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm md:text-base" onClick={() => navigate('/dashboard')}>
          <i className="fas fa-chevron-left"></i>
          <span className="hidden sm:inline">Previous Section</span>
          <span className="sm:hidden">Back</span>
        </button>
        <button className="flex items-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm md:text-base" onClick={handleSubmit}>
          <span className="hidden sm:inline">Next Section</span>
          <span className="sm:hidden">Next</span>
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}

export default ListeningTest;
