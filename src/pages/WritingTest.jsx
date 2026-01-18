import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SectionNavigation from '../components/SectionNavigation';

function WritingTest() {
  const navigate = useNavigate();
  const { id } = useParams();

  // State management
  const [activeTask, setActiveTask] = useState(1);
  const [essayText, setEssayText] = useState(`The bar chart illustrates the proportion of renewable energy consumption across five nations over a decade from 2010 to 2020.

Overall, it is evident that all countries experienced an upward trend in their renewable energy usage during this period. Sweden consistently maintained the highest percentage throughout, while the United States showed the most significant growth.

In 2010, Sweden led with approximately 45% renewable energy consumption, followed by Germany at 20%. By 2020, Sweden had increased to nearly 60%, representing the highest figure among all nations. Germany also demonstrated steady growth, reaching about 38% by the end of the period.

The United States started at a relatively low 8% in 2010 but showed remarkable progress, increasing to 22% by 2020. This represents the largest percentage increase among the five countries. Similarly, China and Japan both experienced moderate growth from 10% and 12% to 25% and 20% respectively.`);
  const [timeRemaining, setTimeRemaining] = useState(2295);
  const [showPrompt, setShowPrompt] = useState(true);
  const [expandedTips, setExpandedTips] = useState([0]);
  const [expandedCategories, setExpandedCategories] = useState([0]);
  const [lastSaved, setLastSaved] = useState(5);
  const [showSettings, setShowSettings] = useState(false);

  // Test data
  const testData = {
    task1: {
      title: 'Task 1: Academic Writing',
      imageUrl: 'https://storage.googleapis.com/forge-sites/c7bb40b1ee7b6dd30640c2bd7dcaa939b3307710972c34dde225d40e711d7df1.webp',
      question: 'The chart below shows the percentage of renewable energy consumption in five countries between 2010 and 2020.',
      instructions: 'Summarize the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      minWords: 150
    },
    structure: [
      { id: 0, name: 'Introduction', words: 28, status: 'complete' },
      { id: 1, name: 'Overview', words: 42, status: 'complete' },
      { id: 2, name: 'Body Paragraph 1', words: 51, status: 'active' },
      { id: 3, name: 'Body Paragraph 2', words: 26, status: 'incomplete' },
      { id: 4, name: 'Conclusion', words: 0, status: 'incomplete' }
    ],
    tips: [
      {
        title: 'Task 1 Overview',
        content: 'Start with a clear overview statement. Identify the main trends without including specific data in the overview.'
      },
      {
        title: 'Data Description',
        content: 'Use comparative language and include specific figures from the graph to support your points.'
      },
      {
        title: 'Language Variety',
        content: 'Vary your vocabulary and sentence structures. Avoid repeating the same words and phrases.'
      }
    ],
    checklist: [
      { text: 'Describe overall trend', status: 'complete' },
      { text: 'Include key features (min 2)', status: 'complete' },
      { text: 'Provide data support - needs more examples', status: 'warning' },
      { text: 'Write conclusion', status: 'incomplete' },
      { text: 'Check word count - 3 more words needed', status: 'warning' }
    ],
    vocabularyAlerts: [
      {
        word: 'increase',
        count: 4,
        synonyms: ['rise', 'grow', 'surge', 'expand', 'climb']
      },
      {
        word: 'show',
        count: 3,
        synonyms: ['demonstrate', 'illustrate', 'reveal', 'indicate']
      }
    ],
    grammarPatterns: [
      {
        category: 'Introducing Data',
        patterns: ['The chart illustrates that...', 'According to the data...', 'It is evident that...']
      },
      {
        category: 'Comparing',
        patterns: ['In comparison to...', 'Similarly...', 'Likewise...']
      },
      {
        category: 'Contrasting',
        patterns: ['On the other hand...', 'In contrast...', 'However...']
      },
      {
        category: 'Concluding',
        patterns: ['In conclusion...', 'To summarize...', 'Overall...']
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
    const saveInterval = setInterval(() => {
      setLastSaved(0);
      const countdown = setInterval(() => {
        setLastSaved(prev => prev + 1);
      }, 1000);
      
      setTimeout(() => clearInterval(countdown), 60000);
    }, 60000);

    return () => clearInterval(saveInterval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getWordCount = () => {
    const text = essayText.trim();
    return text ? text.split(/\s+/).length : 0;
  };

  const getCharacterCount = () => {
    return essayText.length;
  };

  const getSentenceCount = () => {
    const sentences = essayText.match(/[^.!?]+[.!?]+/g);
    return sentences ? sentences.length : 0;
  };

  const getReadingTime = () => {
    const words = getWordCount();
    const minutes = Math.ceil(words / 200);
    return `~${minutes} min`;
  };

  const getProgressPercentage = () => {
    const completedSections = testData.structure.filter(s => s.status === 'complete').length;
    return Math.round((completedSections / testData.structure.length) * 100);
  };

  const handleSubmit = () => {
    const wordCount = getWordCount();
    const minWords = testData.task1.minWords;
    
    if (wordCount < minWords) {
      if (!window.confirm(`You only have ${wordCount} words. Minimum is ${minWords}. Submit anyway?`)) {
        return;
      }
    }
    
    alert('Writing test submitted! Redirecting to results...');
    navigate(`/test/${id}/results`);
  };

  const toggleTip = (index) => {
    setExpandedTips(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const toggleCategory = (index) => {
    setExpandedCategories(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert(`Copied: ${text}`);
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'complete':
        return <i className="fas fa-check-circle"></i>;
      case 'active':
        return <i className="fas fa-arrow-right"></i>;
      default:
        return <i className="fas fa-circle"></i>;
    }
  };

  const getChecklistIcon = (status) => {
    switch(status) {
      case 'complete':
        return <i className="fas fa-check"></i>;
      case 'warning':
        return <i className="fas fa-exclamation"></i>;
      case 'incomplete':
        return <i className="fas fa-times"></i>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <SectionNavigation currentSection="writing" />

      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm px-3 md:px-6 py-2 md:py-3 flex flex-wrap items-center justify-between gap-2 md:gap-4">
        <div className="flex items-center gap-2 md:gap-6 flex-wrap">
          <div className="font-semibold text-gray-900 text-sm md:text-base hidden sm:block">{testData.task1.title}</div>
          <div className="flex gap-2">
            <button 
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-medium text-xs md:text-sm transition-all ${activeTask === 1 ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              onClick={() => setActiveTask(1)}
            >
              Task 1
            </button>
            <button 
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-medium text-xs md:text-sm transition-all ${activeTask === 2 ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              onClick={() => setActiveTask(2)}
            >
              Task 2
            </button>
          </div>
          <div className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-gray-500">
            <span className="text-xl md:text-2xl font-bold text-blue-600">{getWordCount()}</span>
            <span>/ {testData.task1.minWords}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden sm:flex items-center gap-2 text-emerald-500 text-xs md:text-sm font-medium">
            <i className="fas fa-cloud-check"></i>
            Saved {lastSaved}s ago
          </div>
          <div className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg font-mono text-sm md:text-lg font-bold ${timeRemaining < 300 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
            <i className="fas fa-clock"></i>
            <span>{formatTime(timeRemaining)}</span>
          </div>
          <button 
            className="px-3 md:px-5 py-2 md:py-2.5 bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-colors text-sm md:text-base" 
            onClick={handleSubmit}
          >
            Nộp bài
          </button>
          <button 
            className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center text-gray-500"
            onClick={() => setShowSettings(!showSettings)}
          >
            <i className="fas fa-cog"></i>
          </button>
        </div>
      </div>

      {/* Main Content - Split Screen */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-auto">
        {/* Left Panel - Task Prompt & Image */}
        <div className="w-full lg:w-1/2 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col">
          {/* Task Header */}
          <div className="p-4 md:p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="text-lg md:text-xl font-bold text-gray-900">{testData.task1.title}</div>
            <button 
              className="flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm text-gray-500 hover:text-blue-500 transition-colors"
              onClick={() => setShowPrompt(!showPrompt)}
            >
              <i className={`fas ${showPrompt ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              <span className="hidden sm:inline">{showPrompt ? 'Hide prompt' : 'Show prompt'}</span>
            </button>
          </div>

          {/* Task Content */}
          <div className={`flex-1 overflow-y-auto ${showPrompt ? '' : 'hidden'}`}>
            {/* Image */}
            <div className="p-4 md:p-6 border-b border-gray-100">
              <div className="rounded-xl overflow-hidden border border-gray-200">
                <img src={testData.task1.imageUrl} alt="Task chart" className="w-full h-auto object-contain" />
              </div>
            </div>

            {/* Question & Instructions */}
            <div className="p-4 md:p-6">
              <div className="text-gray-900 font-medium mb-3 md:mb-4 text-sm md:text-base">{testData.task1.question}</div>
              <div className="text-xs md:text-sm text-gray-600 bg-blue-50 p-3 md:p-4 rounded-lg border-l-4 border-blue-500">
                {testData.task1.instructions}
              </div>
            </div>

            {/* Essay Structure */}
            <div className="p-4 md:p-6 border-t border-gray-100">
              <h3 className="flex items-center gap-2 text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
                <i className="fas fa-list-ol text-blue-500"></i>
                Essay Structure
              </h3>
              
              <div className="space-y-2">
                {testData.structure.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-2 md:p-3 rounded-lg transition-all duration-200 ${item.status === 'complete' ? 'bg-emerald-50 border-l-4 border-emerald-500' : item.status === 'active' ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-gray-50 border-l-4 border-gray-300'}`}
                  >
                    <div className="flex items-center gap-2 font-medium text-gray-900 text-xs md:text-sm">
                      <span className={item.status === 'complete' ? 'text-emerald-500' : item.status === 'active' ? 'text-blue-500' : 'text-gray-400'}>{getStatusIcon(item.status)}</span>
                      {item.name}
                    </div>
                    <div className="text-xs md:text-sm text-gray-500">{item.words} words</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-3 md:gap-4 mt-4 md:mt-6">
                <svg className="w-12 h-12 md:w-16 md:h-16" viewBox="0 0 60 60">
                  <circle className="fill-none stroke-gray-200" strokeWidth="4" cx="30" cy="30" r="26"></circle>
                  <circle 
                    className="fill-none stroke-blue-500 transition-all duration-500" 
                    strokeWidth="4"
                    strokeLinecap="round"
                    cx="30" 
                    cy="30" 
                    r="26" 
                    strokeDasharray="163.36" 
                    strokeDashoffset={163.36 * (1 - getProgressPercentage() / 100)}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                  />
                </svg>
                <div className="text-sm font-semibold text-gray-700">{getProgressPercentage()}% Complete</div>
              </div>
            </div>

            {/* Writing Tips */}
            <div className="p-4 md:p-6 border-t border-gray-100">
              <h3 className="flex items-center gap-2 text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
                <i className="fas fa-lightbulb text-amber-500"></i>
                Writing Tips
              </h3>

              <div className="space-y-2">
                {testData.tips.map((tip, index) => (
                  <div 
                    key={index}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <div className="flex items-center justify-between p-2 md:p-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => toggleTip(index)}>
                      <span className="font-medium text-gray-900 text-xs md:text-sm">{tip.title}</span>
                      <i className={`fas fa-chevron-down transition-transform duration-300 ${expandedTips.includes(index) ? 'rotate-180' : ''}`}></i>
                    </div>
                    <div className={`px-2 md:px-3 text-xs md:text-sm text-gray-600 transition-all duration-300 ${expandedTips.includes(index) ? 'py-2 md:py-3 max-h-40' : 'max-h-0 py-0 overflow-hidden'}`}>{tip.content}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-1 bg-slate-200 cursor-col-resize hover:bg-blue-500 transition-colors"></div>

        {/* Right Panel - Editor */}
        <div className="w-full lg:w-1/2 bg-slate-50 flex flex-col">
          {/* Toolbar */}
          <div className="bg-white border-b border-gray-200 p-2 md:p-3 flex flex-wrap items-center gap-2 md:gap-4">
            <div className="flex gap-1">
              <button className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Bold">
                <i className="fas fa-bold"></i>
              </button>
              <button className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Italic">
                <i className="fas fa-italic"></i>
              </button>
              <button className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Underline">
                <i className="fas fa-underline"></i>
              </button>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-200"></div>
            <div className="hidden sm:flex gap-1">
              <button className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Bullet List">
                <i className="fas fa-list-ul"></i>
              </button>
              <button className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Numbered List">
                <i className="fas fa-list-ol"></i>
              </button>
            </div>
            <div className="hidden md:block w-px h-6 bg-gray-200"></div>
            <div className="hidden md:flex gap-1">
              <button className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Indent">
                <i className="fas fa-indent"></i>
              </button>
              <button className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Outdent">
                <i className="fas fa-outdent"></i>
              </button>
            </div>
            <div className="hidden md:block w-px h-6 bg-gray-200"></div>
            <button className="hidden md:flex w-7 h-7 md:w-9 md:h-9 items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 hover:text-blue-500 transition-colors text-xs md:text-base" title="Clear Formatting">
              <i className="fas fa-remove-format"></i>
            </button>
          </div>

          {/* Editor Area */}
          <div className="flex-1 p-3 md:p-6">
            <div className="bg-white rounded-xl shadow-sm h-full">
              <textarea
                className="w-full h-full min-h-[250px] md:min-h-[400px] p-3 md:p-6 border-none rounded-xl resize-none text-gray-900 text-sm md:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Start writing your answer here..."
                value={essayText}
                onChange={(e) => setEssayText(e.target.value)}
              />
            </div>
          </div>

          {/* Editor Stats */}
          <div className="bg-white border-t border-gray-200 p-3 md:p-4 flex flex-wrap items-center justify-center gap-3 md:gap-8">
            <div className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-gray-600">
              <i className="fas fa-book-open text-blue-500"></i>
              <span className="hidden sm:inline">Reading:</span> <span className="font-semibold text-gray-900">{getReadingTime()}</span>
            </div>
            <div className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-gray-600">
              <i className="fas fa-keyboard text-blue-500"></i>
              <span className="hidden sm:inline">Chars:</span> <span className="font-semibold text-gray-900">{getCharacterCount()}</span>
            </div>
            <div className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-gray-600">
              <i className="fas fa-align-left text-blue-500"></i>
              <span className="hidden sm:inline">Sentences:</span> <span className="font-semibold text-gray-900">{getSentenceCount()}</span>
            </div>
          </div>

          {/* Helper Panels */}
          <div className="bg-slate-100 border-t border-gray-200 p-3 md:p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {/* Task Requirements Checklist */}
              <div className="bg-white rounded-xl p-3 md:p-4">
                <h4 className="flex items-center gap-2 font-bold text-gray-900 mb-2 md:mb-3 text-sm md:text-base">
                  <i className="fas fa-clipboard-check text-blue-500"></i>
                  Task Requirements
                </h4>
                <div className="space-y-1 md:space-y-2">
                  {testData.checklist.map((item, index) => (
                    <div key={index} className={`flex items-start gap-2 p-1.5 md:p-2 rounded-lg text-xs md:text-sm ${item.status === 'complete' ? 'bg-emerald-50' : item.status === 'warning' ? 'bg-amber-50' : 'bg-gray-50'}`}>
                      <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-xs ${item.status === 'complete' ? 'bg-emerald-500 text-white' : item.status === 'warning' ? 'bg-amber-500 text-white' : 'bg-gray-300 text-white'}`}>
                        {getChecklistIcon(item.status)}
                      </div>
                      <span className="text-gray-700">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grammar Patterns */}
              <div className="bg-white rounded-xl p-3 md:p-4">
                <h4 className="flex items-center gap-2 font-bold text-gray-900 mb-2 md:mb-3 text-sm md:text-base">
                  <i className="fas fa-language text-emerald-500"></i>
                  Grammar Patterns
                </h4>
                <div className="space-y-2 max-h-36 md:max-h-48 overflow-y-auto">
                  {testData.grammarPatterns.map((category, catIndex) => (
                    <div 
                      key={catIndex}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      <div 
                        className="flex items-center justify-between p-2 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors text-sm font-medium text-gray-900"
                        onClick={() => toggleCategory(catIndex)}
                      >
                        {category.category}
                        <i className={`fas fa-chevron-down transition-transform duration-300 text-xs ${expandedCategories.includes(catIndex) ? 'rotate-180' : ''}`}></i>
                      </div>
                      <div className={`transition-all duration-300 ${expandedCategories.includes(catIndex) ? 'max-h-40' : 'max-h-0 overflow-hidden'}`}>
                        {category.patterns.map((pattern, pIndex) => (
                          <div 
                            key={pIndex}
                            className="flex items-center justify-between px-3 py-2 text-xs text-gray-600 hover:bg-emerald-50 cursor-pointer border-t border-gray-100"
                            onClick={() => copyToClipboard(pattern)}
                          >
                            {pattern} <i className="fas fa-copy text-emerald-500"></i>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-3 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <button className="flex items-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-2.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm md:text-base" onClick={() => navigate('/dashboard')}>
          <i className="fas fa-chevron-left"></i>
          <span className="hidden sm:inline">Previous Section</span>
          <span className="sm:hidden">Back</span>
        </button>
        <div className="flex items-center gap-2 md:gap-4">
          <button className="hidden sm:flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm md:text-base">
            <i className="fas fa-save"></i>
            <span className="hidden md:inline">Save Draft</span>
          </button>
          <button className="flex items-center gap-1 md:gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors text-sm md:text-base" onClick={handleSubmit}>
            <span className="hidden sm:inline">Submit Writing</span>
            <span className="sm:hidden">Submit</span>
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default WritingTest;
