import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SectionNavigation from '../components/SectionNavigation';

function SpeakingRecording() {
  const navigate = useNavigate();
  const { id } = useParams();

  // State management
  const [recordTime, setRecordTime] = useState(105); // 1:45
  const [isRecording, setIsRecording] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(4);
  const [wordCount, setWordCount] = useState(145);
  const [pauseCount] = useState(3); // eslint-disable-line no-unused-vars
  const [waveformHeights, setWaveformHeights] = useState(
    Array(20).fill(0).map(() => Math.random() * 60 + 20)
  );
  const [showFullPrompt, setShowFullPrompt] = useState(false);

  const recordIntervalRef = useRef(null);
  const waveformIntervalRef = useRef(null);
  const volumeIntervalRef = useRef(null);
  const wordCountIntervalRef = useRef(null);

  // Test data
  const testData = {
    currentPart: 2,
    totalParts: 3,
    topic: 'Describe a place you like to visit',
    fullPrompt: {
      question: 'Describe a place you like to visit',
      points: [
        'Where it is',
        'How often you go there',
        'What you do there',
        'And explain why you like this place'
      ]
    },
    criteria: [
      { icon: 'comments', name: 'Fluency & Coherence' },
      { icon: 'book', name: 'Lexical Resource' },
      { icon: 'spell-check', name: 'Grammatical Range' },
      { icon: 'volume-high', name: 'Pronunciation' }
    ],
    tips: [
      'Remember to elaborate on each point',
      'Use linking words to connect ideas',
      'Don\'t worry about perfect grammar'
    ]
  };

  // Recording timer countdown
  useEffect(() => {
    if (isRecording && !isPaused) {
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
  }, [isRecording, isPaused]);

  // Waveform animation
  useEffect(() => {
    if (isRecording && !isPaused) {
      waveformIntervalRef.current = setInterval(() => {
        setWaveformHeights(
          Array(20).fill(0).map(() => Math.random() * 60 + 20)
        );
      }, 120);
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
  }, [isRecording, isPaused]);

  // Volume meter animation
  useEffect(() => {
    if (isRecording && !isPaused) {
      volumeIntervalRef.current = setInterval(() => {
        setVolumeLevel(Math.floor(Math.random() * 3) + 2);
      }, 180);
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
  }, [isRecording, isPaused]);

  // Word count simulation
  useEffect(() => {
    if (isRecording && !isPaused) {
      wordCountIntervalRef.current = setInterval(() => {
        setWordCount(prev => prev + Math.floor(Math.random() * 3));
      }, 2000);
    } else {
      if (wordCountIntervalRef.current) {
        clearInterval(wordCountIntervalRef.current);
      }
    }
    return () => {
      if (wordCountIntervalRef.current) {
        clearInterval(wordCountIntervalRef.current);
      }
    };
  }, [isRecording, isPaused]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressOffset = () => {
    const circumference = 616;
    const progress = 1 - (recordTime / 120);
    return circumference * progress;
  };

  const getAveragePace = () => {
    const minutesSpoken = (120 - recordTime) / 60;
    if (minutesSpoken === 0) return 0;
    return Math.round(wordCount / minutesSpoken);
  };

  const getVolumeLabel = () => {
    if (volumeLevel >= 4) return 'Good';
    if (volumeLevel >= 3) return 'Moderate';
    return 'Low';
  };

  const pauseRecording = () => {
    setIsPaused(!isPaused);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (recordIntervalRef.current) clearInterval(recordIntervalRef.current);
    if (waveformIntervalRef.current) clearInterval(waveformIntervalRef.current);
    if (volumeIntervalRef.current) clearInterval(volumeIntervalRef.current);
    if (wordCountIntervalRef.current) clearInterval(wordCountIntervalRef.current);
    
    alert('Recording stopped! Would show playback interface.');
    navigate(`/test/${id}/results`);
  };

  const toggleFullPrompt = () => {
    if (!showFullPrompt) {
      const promptText = `${testData.fullPrompt.question}\n\n${testData.fullPrompt.points.map(p => `• ${p}`).join('\n')}`;
      alert(promptText);
    }
    setShowFullPrompt(!showFullPrompt);
  };

  return (
    <div className="font-sans bg-gray-50 text-gray-900 min-h-screen">
      {/* Top Navigation */}
      <div className="h-16 bg-white border-b-2 border-gray-100 flex items-center justify-between px-8 fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-2 text-xl font-bold text-blue-600">
          <i className="fas fa-graduation-cap text-2xl"></i>
          EnglishTest Pro
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">Dashboard</div>
          <i className="fas fa-chevron-right"></i>
          <div className="flex items-center gap-2">Speaking Test</div>
          <i className="fas fa-chevron-right"></i>
          <div className="flex items-center gap-2 text-gray-900 font-semibold">Recording</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gray-50 text-gray-500 cursor-pointer hover:bg-gray-100 hover:text-blue-600 transition-all">
            <i className="fas fa-bell"></i>
          </div>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gray-50 text-gray-500 cursor-pointer hover:bg-gray-100 hover:text-blue-600 transition-all">
            <i className="fas fa-cog"></i>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-white flex items-center justify-center font-semibold cursor-pointer">NA</div>
        </div>
      </div>

      {/* Progress Header */}
      <div className="fixed top-16 left-0 right-0 h-20 bg-white shadow-sm flex items-center justify-between px-8 z-40">
        <div className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-5 py-2 rounded-full text-sm font-semibold">
          <i className="fas fa-microphone"></i>
          Speaking Test
        </div>
        <div className="flex-1 max-w-lg mx-12">
          <div className="text-xs text-gray-500 mb-2 text-center">Part {testData.currentPart} of {testData.totalParts} - Recording</div>
          <div className="flex gap-2 items-center">
            <div className="flex-1 h-2 rounded-full bg-emerald-500"></div>
            <div className="flex-1 h-2 rounded-full bg-blue-600"></div>
            <div className="flex-1 h-2 rounded-full bg-gray-200"></div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <i className="fas fa-clock text-xl"></i>
            <span>{formatTime(recordTime)}</span>
          </div>
          <div className="text-xs text-gray-500">speaking time</div>
        </div>
      </div>

      <div className="fixed top-36 left-1/2 -translate-x-1/2 z-30">
        <SectionNavigation currentSection="speaking" />
      </div>

      {/* Main Container */}
      <div className="pt-48 px-8 pb-8 max-w-7xl mx-auto grid grid-cols-[1fr_350px] gap-8">
        {/* Recording Phase */}
        <div>
          {/* Compact Prompt */}
          <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <i className="fas fa-comment-dots text-xl"></i>
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-500 uppercase tracking-wider">Your Topic</div>
              <div className="text-lg font-medium text-gray-900">{testData.topic}</div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" onClick={toggleFullPrompt}>
              View full prompt
              <i className="fas fa-chevron-down"></i>
            </button>
          </div>

          {/* Recording Interface */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            {/* Microphone Button */}
            <div className="relative w-48 h-48 mx-auto mb-6">
              <svg className="w-full h-full" viewBox="0 0 196 196">
                <circle className="fill-none stroke-gray-200" strokeWidth="8" cx="98" cy="98" r="94"></circle>
                <circle
                  className="fill-none stroke-blue-600 transition-all duration-500"
                  strokeWidth="8"
                  strokeLinecap="round"
                  cx="98"
                  cy="98"
                  r="94"
                  strokeDasharray="616"
                  strokeDashoffset={getProgressOffset()}
                  style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                ></circle>
              </svg>
              <button className={`absolute inset-6 rounded-full border-4 flex items-center justify-center text-5xl transition-all ${isRecording && !isPaused ? 'bg-red-500 border-red-300 text-white animate-pulse' : 'bg-gray-100 border-gray-200 text-gray-400'}`}>
                <i className={`fas fa-${isPaused ? 'pause' : 'microphone'}`}></i>
              </button>
            </div>

            {/* Timer Display */}
            <div className="text-4xl font-bold mb-4">
              <span className="text-blue-600">{formatTime(recordTime)}</span>
              <span className="text-gray-400 text-2xl"> / 2:00</span>
            </div>

            {/* Recording Status */}
            {isRecording && !isPaused && (
              <div className="flex items-center justify-center gap-2 text-red-500 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                Recording...
              </div>
            )}

            {isPaused && (
              <div className="flex items-center justify-center gap-2 text-amber-500 mb-4">
                <i className="fas fa-pause-circle"></i>
                Paused
              </div>
            )}

            {/* Waveform Visualization */}
            <div className="flex items-center justify-center gap-1 h-20 mb-6">
              {waveformHeights.map((height, index) => (
                <div
                  key={index}
                  className="w-1.5 bg-blue-500 rounded-full transition-all duration-150"
                  style={{ height: `${height}px` }}
                ></div>
              ))}
            </div>

            {/* Volume Meter */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <i className="fas fa-volume-up text-gray-400"></i>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((bar) => (
                  <div
                    key={bar}
                    className={`w-2 h-4 rounded-sm transition-colors ${bar <= volumeLevel ? 'bg-emerald-500' : 'bg-gray-200'}`}
                  ></div>
                ))}
              </div>
              <span className="text-sm text-gray-500">{getVolumeLabel()}</span>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors" onClick={pauseRecording}>
                <i className={`fas fa-${isPaused ? 'play' : 'pause'}`}></i>
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-red-100 text-red-600 rounded-xl font-semibold hover:bg-red-200 transition-colors" onClick={stopRecording}>
                <i className="fas fa-stop"></i>
                Stop Early
              </button>
            </div>

            {/* Feedback Hints */}
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="flex items-center gap-2 text-emerald-600 text-sm">
                <i className="fas fa-check-circle"></i>
                Volume detected
              </div>
              <div className="flex items-center gap-2 text-blue-600 text-sm">
                <i className="fas fa-waveform-lines"></i>
                Speech detected
              </div>
              <div className="flex items-center gap-2 text-emerald-600 text-sm">
                <i className="fas fa-check"></i>
                Clear audio quality
              </div>
            </div>

            {/* Ambient Hints */}
            <div className="text-sm text-gray-400 space-y-1">
              <div>Speak naturally at your own pace</div>
              <div>You can stop early if you finish before 2:00</div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Simplified Criteria */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
              <i className="fas fa-bullseye text-blue-600"></i>
              Assessment Focus
            </div>
            <div className="h-px bg-gray-200 mb-4"></div>

            {testData.criteria.map((criterion, index) => (
              <div key={index} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                  <i className={`fas fa-${criterion.icon}`}></i>
                </div>
                <div className="font-medium text-gray-900">{criterion.name}</div>
              </div>
            ))}
          </div>

          {/* Recording Stats */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-4">
              <i className="fas fa-chart-line text-blue-600"></i>
              Live Stats
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Words spoken</span>
              <span className="text-sm font-semibold text-gray-900">~{wordCount}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Speaking time</span>
              <span className="text-sm font-semibold text-gray-900">{formatTime(120 - recordTime)}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Pause count</span>
              <span className="text-sm font-semibold text-gray-900">{pauseCount}</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-gray-500">Average pace</span>
              <span className="text-sm font-semibold text-emerald-600">{getAveragePace()} wpm</span>
            </div>
          </div>

          {/* Tips During Recording */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-sm font-semibold text-gray-700 mb-4">Tips</div>
            {testData.tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-gray-600 mb-2">
                <i className="fas fa-check text-emerald-500 mt-0.5"></i>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpeakingRecording;
