import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SectionNavigation from '../components/SectionNavigation';

function SpeakingTest() {
  const navigate = useNavigate();
  const { id } = useParams();

  // State management
  const [currentPart] = useState(2); // eslint-disable-line no-unused-vars
  const [phase, setPhase] = useState('preparation');
  const [prepTime, setPrepTime] = useState(58);
  const [mainTime, setMainTime] = useState(825);
  const [recordTime, setRecordTime] = useState(105);
  const [notesText, setNotesText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rerecordAttempts, setRerecordAttempts] = useState(1);
  const [volumeLevel, setVolumeLevel] = useState(3);
  const [waveformHeights, setWaveformHeights] = useState(
    Array(15).fill(0).map(() => Math.random() * 60 + 20)
  );

  const recordIntervalRef = useRef(null);
  const waveformIntervalRef = useRef(null);
  const volumeIntervalRef = useRef(null);

  // Test data
  const testData = {
    parts: [
      { id: 1, name: 'Part 1', status: 'completed' },
      { id: 2, name: 'Part 2', status: 'active' },
      { id: 3, name: 'Part 3', status: 'pending' }
    ],
    currentPrompt: {
      part: 2,
      title: 'Individual Long Turn',
      question: 'Describe a place you like to visit',
      points: [
        'Where it is',
        'How often you go there',
        'What you do there',
        'And explain why you like this place'
      ]
    },
    criteria: [
      {
        name: 'Fluency & Coherence',
        score: '0-9',
        description: 'Speak smoothly without long pauses. Connect ideas logically with appropriate linking words.'
      },
      {
        name: 'Lexical Resource',
        score: '0-9',
        description: 'Use a wide range of vocabulary accurately and appropriately for the context.'
      },
      {
        name: 'Grammatical Range & Accuracy',
        score: '0-9',
        description: 'Use varied sentence structures with good accuracy. Control of complex grammar.'
      },
      {
        name: 'Pronunciation',
        score: '0-9',
        description: 'Speak clearly with correct stress, rhythm, and intonation. Be easily understood.'
      }
    ],
    tips: [
      'Take the full minute to prepare',
      'Note key points, not full sentences',
      'Speak for the full 2 minutes'
    ],
    testDetails: [
      { label: 'Duration', value: '2 minutes speaking' },
      { label: 'Re-record attempts', value: '1 available' },
      { label: 'Auto-submit', value: 'After 2:00' }
    ]
  };

  // Preparation timer countdown
  useEffect(() => {
    if (phase === 'preparation' && prepTime > 0) {
      const timer = setTimeout(() => {
        setPrepTime(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [prepTime, phase]);

  // Main timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setMainTime(prev => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Recording timer countdown
  useEffect(() => {
    if (phase === 'recording' && isRecording && !isPaused) {
      recordIntervalRef.current = setInterval(() => {
        setRecordTime(prev => {
          if (prev <= 0) {
            stopRecording();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (recordIntervalRef.current) {
        clearInterval(recordIntervalRef.current);
      }
    }
    return () => {
      if (recordIntervalRef.current) {
        clearInterval(recordIntervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, isRecording, isPaused]);

  // Waveform animation
  useEffect(() => {
    if (phase === 'recording' && isRecording && !isPaused) {
      waveformIntervalRef.current = setInterval(() => {
        setWaveformHeights(
          Array(15).fill(0).map(() => Math.random() * 60 + 20)
        );
      }, 150);
    } else {
      if (waveformIntervalRef.current) {
        clearInterval(waveformIntervalRef.current);
      }
    }
    return () => {
      if (waveformIntervalRef.current) {
        clearInterval(waveformIntervalRef.current);
      }
    };
  }, [phase, isRecording, isPaused]);

  // Volume meter animation
  useEffect(() => {
    if (phase === 'recording' && isRecording && !isPaused) {
      volumeIntervalRef.current = setInterval(() => {
        setVolumeLevel(Math.floor(Math.random() * 3) + 2);
      }, 200);
    } else {
      if (volumeIntervalRef.current) {
        clearInterval(volumeIntervalRef.current);
      }
    }
    return () => {
      if (volumeIntervalRef.current) {
        clearInterval(volumeIntervalRef.current);
      }
    };
  }, [phase, isRecording, isPaused]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressOffset = () => {
    const circumference = 339.292;
    return circumference - (prepTime / 58) * circumference;
  };

  const startRecording = () => {
    setPhase('recording');
    setIsRecording(true);
  };

  const pauseRecording = () => {
    setIsPaused(!isPaused);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (recordIntervalRef.current) {
      clearInterval(recordIntervalRef.current);
    }
    alert('Recording stopped! Would show playback interface.');
    navigate(`/test/${id}/results`);
  };

  // eslint-disable-next-line no-unused-vars
  const handleRerecord = () => {
    if (rerecordAttempts > 0) {
      setRecordTime(120);
      setIsRecording(true);
      setIsPaused(false);
      setRerecordAttempts(prev => prev - 1);
    }
  };

  const getProgressCircles = () => {
    return testData.parts.map((part, index) => (
      <div
        key={part.id}
        className={`w-2.5 h-2.5 rounded-full ${part.status === 'completed' ? 'bg-green-500' : part.status === 'active' ? 'bg-blue-500' : 'bg-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <SectionNavigation currentSection="speaking" />

      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm px-3 md:px-6 py-2 md:py-3 flex flex-wrap items-center justify-between gap-2 md:gap-4">
        <div className="flex items-center gap-2 md:gap-6 flex-wrap">
          <div className="font-semibold text-gray-900 text-sm md:text-base">IELTS Speaking - Part {currentPart}</div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex gap-1">
              {getProgressCircles()}
            </div>
            <span className="text-sm text-gray-500">
              Part {currentPart} of 3
            </span>
          </div>
          <div className="hidden md:flex gap-2">
            {testData.parts.map((part) => (
              <div
                key={part.id}
                className={`flex-1 h-2 w-12 md:w-16 rounded-full ${part.status === 'completed' ? 'bg-emerald-500' : part.status === 'active' ? 'bg-blue-500' : 'bg-gray-200'}`}
              ></div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg font-mono text-sm md:text-lg font-bold ${mainTime < 300 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
            <i className="fas fa-clock"></i>
            <span>{formatTime(mainTime)}</span>
          </div>
          <button 
            className="px-3 md:px-5 py-2 md:py-2.5 bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-colors text-sm md:text-base" 
            onClick={stopRecording}
          >
            Nộp bài
          </button>
        </div>
      </div>

      {/* Main Content - Split Screen */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-auto">
        {/* Left Panel - Prompt & Notes */}
        <div className="w-full lg:w-1/2 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col">
          {/* Prompt Header */}
          <div className="p-4 md:p-6 border-b border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg md:text-xl font-bold text-gray-900">
                Part {testData.currentPrompt.part}: {testData.currentPrompt.title}
              </h2>
              <span className="px-2 md:px-4 py-1 md:py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm font-semibold">Cue Card</span>
            </div>
          </div>

          {/* Main Question */}
          <div className="p-4 md:p-6 border-b border-gray-100">
            <div className="text-lg md:text-xl font-medium text-gray-800 mb-4 md:mb-6">
              {testData.currentPrompt.question}
            </div>

            <ul className="space-y-2 md:space-y-3 pl-4 md:pl-6">
              {testData.currentPrompt.points.map((point, index) => (
                <li key={index} className="text-gray-600 list-disc text-sm md:text-base">{point}</li>
              ))}
            </ul>
          </div>

          {/* Notes Section */}
          <div className="flex-1 p-4 md:p-6 flex flex-col">
            <div className="flex items-center justify-between mb-2 md:mb-3">
              <div className="text-xs md:text-sm font-medium text-gray-700">Your Notes</div>
              <div className="text-xs text-gray-400">
                <span>{notesText.length}</span> / 200
              </div>
            </div>
            <textarea
              className="flex-1 w-full p-3 md:p-4 border border-gray-200 rounded-xl resize-none text-gray-700 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px] md:min-h-0"
              placeholder="Make brief notes here... (optional)"
              maxLength="200"
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
            />
            <div className="flex items-start gap-2 md:gap-3 mt-3 md:mt-4 p-3 md:p-4 bg-amber-50 rounded-xl">
              <i className="fas fa-lightbulb text-amber-500 mt-0.5 text-sm md:text-base"></i>
              <div className="text-xs md:text-sm text-amber-800">
                Tip: In the actual test, you'll receive a physical cue card with these prompts
              </div>
            </div>
          </div>

          {/* Assessment Criteria */}
          <div className="p-4 md:p-6 border-t border-gray-100 bg-slate-50">
            <div className="flex items-center gap-2 text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
              <i className="fas fa-clipboard-list text-blue-600"></i>
              Assessment Criteria
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              {testData.criteria.map((criterion, index) => (
                <div key={index} className="bg-white p-2 md:p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-xs md:text-sm">{criterion.name}</span>
                    <span className="px-1.5 md:px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-semibold">{criterion.score}</span>
                  </div>
                  <div className="text-xs text-gray-500 line-clamp-2">{criterion.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-1 bg-slate-200 cursor-col-resize hover:bg-blue-500 transition-colors"></div>

        {/* Right Panel - Recording */}
        <div className="w-full lg:w-1/2 bg-slate-50 flex flex-col">
          {/* Phase Content */}
          <div className="flex-1 p-4 md:p-6 flex flex-col items-center justify-center">
            {phase === 'preparation' ? (
              /* Preparation Phase */
              <div className="text-center w-full max-w-md">
                <div className="text-xs md:text-sm text-gray-500 mb-3 md:mb-4">Preparation Time</div>
                <div className="relative w-28 h-28 md:w-40 md:h-40 mx-auto mb-4 md:mb-6">
                  <svg className="w-full h-full" viewBox="0 0 120 120">
                    <circle className="fill-none stroke-gray-200" strokeWidth="8" cx="60" cy="60" r="54"></circle>
                    <circle
                      className="fill-none stroke-blue-600 transition-all duration-500"
                      strokeWidth="8"
                      strokeLinecap="round"
                      cx="60"
                      cy="60"
                      r="54"
                      strokeDasharray="339.292"
                      strokeDashoffset={getProgressOffset()}
                      style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                    ></circle>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-2xl md:text-4xl font-bold text-blue-600">{formatTime(prepTime)}</div>
                </div>
                <div className="text-xs md:text-sm text-gray-500 mb-6 md:mb-8">Use this time to organize your thoughts</div>

                <button
                  className={`w-full py-3 md:py-4 px-4 md:px-6 rounded-xl font-semibold text-base md:text-lg flex items-center justify-center gap-2 md:gap-3 transition-all ${prepTime <= 0 ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                  onClick={startRecording}
                  disabled={prepTime > 0}
                >
                  <i className="fas fa-microphone"></i>
                  I'm Ready to Speak
                  <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            ) : (
              /* Recording Phase */
              <div className="text-center w-full max-w-md">
                <div className="bg-white rounded-xl shadow-md p-3 md:p-4 mb-4 md:mb-6">
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Your Topic</div>
                  <div className="text-base md:text-lg font-medium text-gray-900 mt-1">{testData.currentPrompt.question}</div>
                </div>

                <button className={`w-20 h-20 md:w-28 md:h-28 rounded-full border-4 flex items-center justify-center text-3xl md:text-5xl transition-all mx-auto ${isRecording && !isPaused ? 'bg-red-500 border-red-300 text-white animate-pulse' : 'bg-gray-100 border-gray-200 text-gray-400'}`}>
                  <i className={`fas fa-${isPaused ? 'pause' : 'microphone'}`}></i>
                </button>

                <div className="mt-4 md:mt-6 text-2xl md:text-4xl font-bold">
                  <span className="text-blue-600">{formatTime(recordTime)}</span> <span className="text-gray-400">/ 2:00</span>
                </div>

                {isRecording && !isPaused && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-red-500">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    Recording...
                  </div>
                )}

                {isPaused && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-amber-500">
                    <i className="fas fa-pause-circle"></i>
                    Paused
                  </div>
                )}

                {/* Waveform */}
                <div className="flex items-center justify-center gap-1 h-20 mt-6">
                  {waveformHeights.map((height, index) => (
                    <div
                      key={index}
                      className="w-2 bg-blue-500 rounded-full transition-all duration-150"
                      style={{ height: `${height}px` }}
                    ></div>
                  ))}
                </div>

                {/* Volume Meter */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  <i className="fas fa-volume-up text-gray-400"></i>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <div
                        key={bar}
                        className={`w-2 h-4 rounded-sm transition-colors ${bar <= volumeLevel ? 'bg-emerald-500' : 'bg-gray-200'}`}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Recording Controls */}
                <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-6 md:mt-8">
                  <button className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm md:text-base hover:bg-gray-200 transition-colors" onClick={pauseRecording}>
                    <i className={`fas fa-${isPaused ? 'play' : 'pause'}`}></i>
                    {isPaused ? 'Resume' : 'Pause'}
                  </button>
                  <button className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-red-100 text-red-600 rounded-xl font-semibold text-sm md:text-base hover:bg-red-200 transition-colors" onClick={stopRecording}>
                    <i className="fas fa-stop"></i>
                    Stop Early
                  </button>
                </div>

                {/* Status Messages */}
                <div className="mt-8 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-600 text-sm">
                    <i className="fas fa-check-circle"></i>
                    Volume level is good
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <i className="fas fa-info-circle"></i>
                    Speak clearly and at a natural pace
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel Footer - Test Details & Tips */}
          <div className="p-4 md:p-6 border-t border-gray-200 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {/* Quick Tips */}
              <div>
                <div className="text-xs md:text-sm font-semibold text-gray-700 mb-2 md:mb-3">Quick Tips</div>
                {testData.tips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-2 text-xs md:text-sm text-gray-600 mb-1.5 md:mb-2">
                    <i className="fas fa-check text-emerald-500 mt-0.5"></i>
                    {tip}
                  </div>
                ))}
              </div>

              {/* Test Details */}
              <div>
                <div className="text-xs md:text-sm font-semibold text-gray-700 mb-2 md:mb-3">Test Details</div>
                {testData.testDetails.map((detail, index) => (
                  <div key={index} className="flex items-center justify-between py-1 md:py-1.5 border-b border-gray-100 last:border-0">
                    <span className="text-xs md:text-sm text-gray-500">{detail.label}</span>
                    <span className="text-xs md:text-sm font-medium text-gray-900">{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-3 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <button className="flex items-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-2.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm md:text-base" onClick={() => navigate('/dashboard')}>
          <i className="fas fa-chevron-left"></i>
          <span className="hidden sm:inline">Previous Part</span>
          <span className="sm:hidden">Back</span>
        </button>
        <button className="flex items-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm md:text-base" onClick={stopRecording}>
          <span className="hidden sm:inline">Next Part</span>
          <span className="sm:hidden">Next</span>
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}

export default SpeakingTest;
