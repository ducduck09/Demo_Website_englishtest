import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const TestResults = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('overview');

    // Sample results data
    const resultsData = {
        overallBand: 7.5,
        testDate: 'January 18, 2026',
        testType: 'IELTS Academic',
        duration: '2h 45m',
        skills: [
            {
                name: 'Listening',
                icon: 'fa-headphones',
                band: 8.0,
                color: 'blue',
                correct: 35,
                total: 40,
                details: [
                    { section: 'Section 1', score: '10/10', type: 'Conversation' },
                    { section: 'Section 2', score: '9/10', type: 'Monologue' },
                    { section: 'Section 3', score: '8/10', type: 'Discussion' },
                    { section: 'Section 4', score: '8/10', type: 'Lecture' }
                ]
            },
            {
                name: 'Reading',
                icon: 'fa-book-open',
                band: 7.5,
                color: 'emerald',
                correct: 32,
                total: 40,
                details: [
                    { section: 'Passage 1', score: '12/13', type: 'Social Science' },
                    { section: 'Passage 2', score: '11/13', type: 'Natural Science' },
                    { section: 'Passage 3', score: '9/14', type: 'Academic' }
                ]
            },
            {
                name: 'Writing',
                icon: 'fa-pen',
                band: 7.0,
                color: 'purple',
                criteria: [
                    { name: 'Task Achievement', score: 7 },
                    { name: 'Coherence & Cohesion', score: 7 },
                    { name: 'Lexical Resource', score: 7 },
                    { name: 'Grammar Range', score: 7 }
                ]
            },
            {
                name: 'Speaking',
                icon: 'fa-microphone',
                band: 7.5,
                color: 'pink',
                criteria: [
                    { name: 'Fluency & Coherence', score: 8 },
                    { name: 'Lexical Resource', score: 7 },
                    { name: 'Grammar Range', score: 7 },
                    { name: 'Pronunciation', score: 8 }
                ]
            }
        ],
        strengths: [
            'Strong listening comprehension with various accents',
            'Good vocabulary range for academic topics',
            'Clear pronunciation and natural intonation',
            'Effective use of cohesive devices'
        ],
        improvements: [
            'Practice complex grammatical structures in writing',
            'Improve reading speed for academic passages',
            'Expand idiomatic expressions in speaking',
            'Work on paraphrasing skills'
        ]
    };

    const getColorClasses = (color) => {
        const colors = {
            blue: { bg: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-500' },
            emerald: { bg: 'bg-emerald-500', light: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-500' },
            purple: { bg: 'bg-purple-500', light: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-500' },
            pink: { bg: 'bg-pink-500', light: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-500' }
        };
        return colors[color] || colors.blue;
    };

    const getBandDescription = (band) => {
        if (band >= 8) return 'Very Good';
        if (band >= 7) return 'Good';
        if (band >= 6) return 'Competent';
        if (band >= 5) return 'Modest';
        return 'Limited';
    };

    return (
        <div className="min-h-screen bg-slate-100">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-3 md:px-6 py-3 md:py-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 md:gap-4">
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-gray-600 transition-colors"
                        >
                            <i className="fas fa-arrow-left"></i>
                        </button>
                        <div>
                            <h1 className="text-lg md:text-xl font-bold text-gray-900">Test Results</h1>
                            <p className="text-xs md:text-sm text-gray-500">{resultsData.testType} • {resultsData.testDate}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                        <button className="hidden sm:flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-slate-100 text-gray-700 rounded-lg hover:bg-slate-200 transition-colors text-xs md:text-sm font-medium">
                            <i className="fas fa-download"></i>
                            <span className="hidden md:inline">Download PDF</span>
                        </button>
                        <button className="hidden sm:flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-slate-100 text-gray-700 rounded-lg hover:bg-slate-200 transition-colors text-xs md:text-sm font-medium">
                            <i className="fas fa-share-alt"></i>
                            <span className="hidden md:inline">Share</span>
                        </button>
                        <button 
                            onClick={() => navigate(`/test/${id}`)}
                            className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xs md:text-sm font-medium"
                        >
                            <i className="fas fa-redo"></i>
                            <span className="hidden sm:inline">Retake Test</span>
                            <span className="sm:hidden">Retake</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-3 md:px-6 py-4 md:py-8">
                {/* Overall Score Card */}
                <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-xl md:rounded-2xl p-4 md:p-8 mb-4 md:mb-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 md:w-64 h-32 md:h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-24 md:w-48 h-24 md:h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                    
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 md:gap-6">
                        <div>
                            <div className="flex items-center gap-2 md:gap-3 mb-2">
                                <span className="text-2xl md:text-4xl">🎉</span>
                                <h2 className="text-lg md:text-2xl font-bold">Congratulations!</h2>
                            </div>
                            <p className="text-white/80 mb-4 md:mb-6 text-sm md:text-base">You've successfully completed your {resultsData.testType} test.</p>
                            
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8">
                                <div>
                                    <div className="text-xs md:text-sm text-white/70 mb-1">Overall Band Score</div>
                                    <div className="text-3xl md:text-5xl font-bold">{resultsData.overallBand}</div>
                                    <div className="text-xs md:text-sm text-white/70 mt-1">{getBandDescription(resultsData.overallBand)} User</div>
                                </div>
                                <div className="hidden sm:block h-16 md:h-20 w-px bg-white/20"></div>
                                <div className="grid grid-cols-4 gap-3 md:gap-6">
                                    {resultsData.skills.map((skill, index) => (
                                        <div key={index} className="text-center">
                                            <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-white/20 flex items-center justify-center mx-auto mb-1 md:mb-2">
                                                <i className={`fas ${skill.icon} text-xs md:text-lg`}></i>
                                            </div>
                                            <div className="text-lg md:text-2xl font-bold">{skill.band}</div>
                                            <div className="text-[10px] md:text-xs text-white/70">{skill.name}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        <div className="text-left lg:text-right mt-2 lg:mt-0">
                            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white/20 rounded-full text-xs md:text-sm mb-2 md:mb-4">
                                <i className="fas fa-clock"></i>
                                Duration: {resultsData.duration}
                            </div>
                            <div className="text-xs md:text-sm text-white/70">
                                You scored better than <span className="font-bold text-white">72%</span> of test takers
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-4 md:mb-6 overflow-x-auto pb-1">
                    {['overview', 'details', 'feedback'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-3 md:px-5 py-2 md:py-2.5 rounded-lg font-medium text-xs md:text-sm transition-colors whitespace-nowrap ${
                                activeTab === tab 
                                    ? 'bg-blue-500 text-white' 
                                    : 'bg-white text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {/* Skill Cards */}
                        {resultsData.skills.map((skill, index) => {
                            const colors = getColorClasses(skill.color);
                            return (
                                <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                                    <div className={`${colors.light} px-4 md:px-6 py-3 md:py-4 border-b border-gray-100`}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 md:gap-3">
                                                <div className={`w-8 h-8 md:w-10 md:h-10 ${colors.bg} rounded-lg flex items-center justify-center text-white`}>
                                                    <i className={`fas ${skill.icon} text-sm md:text-base`}></i>
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-900 text-sm md:text-base">{skill.name}</h3>
                                                    <p className="text-xs md:text-sm text-gray-500">
                                                        {skill.correct ? `${skill.correct}/${skill.total} correct` : 'Band score breakdown'}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className={`text-2xl md:text-3xl font-bold ${colors.text}`}>{skill.band}</div>
                                                <div className="text-[10px] md:text-xs text-gray-500">Band Score</div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="p-4 md:p-6">
                                        {skill.details ? (
                                            <div className="space-y-2 md:space-y-3">
                                                {skill.details.map((detail, idx) => (
                                                    <div key={idx} className="flex items-center justify-between py-1.5 md:py-2 border-b border-gray-100 last:border-0">
                                                        <div>
                                                            <div className="font-medium text-gray-900 text-sm md:text-base">{detail.section}</div>
                                                            <div className="text-[10px] md:text-xs text-gray-500">{detail.type}</div>
                                                        </div>
                                                        <div className={`font-bold ${colors.text} text-sm md:text-base`}>{detail.score}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="space-y-3 md:space-y-4">
                                                {skill.criteria.map((criterion, idx) => (
                                                    <div key={idx}>
                                                        <div className="flex items-center justify-between mb-1">
                                                            <span className="text-xs md:text-sm text-gray-700">{criterion.name}</span>
                                                            <span className={`font-bold ${colors.text} text-sm md:text-base`}>{criterion.score}</span>
                                                        </div>
                                                        <div className="h-1.5 md:h-2 bg-gray-100 rounded-full overflow-hidden">
                                                            <div 
                                                                className={`h-full ${colors.bg} rounded-full transition-all duration-500`}
                                                                style={{ width: `${(criterion.score / 9) * 100}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {activeTab === 'details' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
                        {/* Performance Chart */}
                        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-4 md:p-6">
                            <h3 className="font-bold text-gray-900 mb-4 md:mb-6 flex items-center gap-2 text-sm md:text-base">
                                <i className="fas fa-chart-bar text-blue-500"></i>
                                Performance Comparison
                            </h3>
                            
                            <div className="space-y-4 md:space-y-6">
                                {resultsData.skills.map((skill, index) => {
                                    const colors = getColorClasses(skill.color);
                                    const percentage = (skill.band / 9) * 100;
                                    return (
                                        <div key={index}>
                                            <div className="flex items-center justify-between mb-1.5 md:mb-2">
                                                <div className="flex items-center gap-2">
                                                    <i className={`fas ${skill.icon} ${colors.text} text-sm md:text-base`}></i>
                                                    <span className="font-medium text-gray-900 text-sm md:text-base">{skill.name}</span>
                                                </div>
                                                <span className="font-bold text-gray-900 text-sm md:text-base">{skill.band}</span>
                                            </div>
                                            <div className="h-3 md:h-4 bg-gray-100 rounded-full overflow-hidden relative">
                                                <div 
                                                    className={`h-full ${colors.bg} rounded-full transition-all duration-700`}
                                                    style={{ width: `${percentage}%` }}
                                                ></div>
                                                <div 
                                                    className="absolute top-0 h-full w-0.5 bg-gray-400"
                                                    style={{ left: `${(7 / 9) * 100}%` }}
                                                    title="Average: 7.0"
                                                ></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            
                            <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-100 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded bg-gray-400"></div>
                                    <span>Average Score (7.0)</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="space-y-4 md:space-y-6">
                            <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
                                <h3 className="font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-2 text-sm md:text-base">
                                    <i className="fas fa-info-circle text-blue-500"></i>
                                    Test Summary
                                </h3>
                                <div className="space-y-2 md:space-y-3">
                                    <div className="flex justify-between py-1.5 md:py-2 border-b border-gray-100">
                                        <span className="text-gray-500 text-xs md:text-sm">Test Type</span>
                                        <span className="font-medium text-gray-900 text-xs md:text-sm">{resultsData.testType}</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 md:py-2 border-b border-gray-100">
                                        <span className="text-gray-500 text-xs md:text-sm">Date Taken</span>
                                        <span className="font-medium text-gray-900 text-xs md:text-sm">{resultsData.testDate}</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 md:py-2 border-b border-gray-100">
                                        <span className="text-gray-500 text-xs md:text-sm">Duration</span>
                                        <span className="font-medium text-gray-900 text-xs md:text-sm">{resultsData.duration}</span>
                                    </div>
                                    <div className="flex justify-between py-1.5 md:py-2">
                                        <span className="text-gray-500 text-xs md:text-sm">Percentile</span>
                                        <span className="font-medium text-blue-600 text-xs md:text-sm">Top 28%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-4 md:p-6">
                                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                    <div className="w-8 h-8 md:w-10 md:h-10 bg-amber-500 rounded-lg flex items-center justify-center text-white">
                                        <i className="fas fa-trophy text-sm md:text-base"></i>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-sm md:text-base">Great Progress!</h3>
                                        <p className="text-xs md:text-sm text-gray-600">+0.5 from last test</p>
                                    </div>
                                </div>
                                <p className="text-xs md:text-sm text-gray-600">
                                    Your listening and speaking skills have improved significantly since your last attempt.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'feedback' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {/* Strengths */}
                        <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
                            <h3 className="font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-2 text-sm md:text-base">
                                <div className="w-6 h-6 md:w-8 md:h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                                    <i className="fas fa-check text-emerald-600 text-xs md:text-sm"></i>
                                </div>
                                Your Strengths
                            </h3>
                            <div className="space-y-2 md:space-y-3">
                                {resultsData.strengths.map((strength, index) => (
                                    <div key={index} className="flex items-start gap-2 md:gap-3 p-2 md:p-3 bg-emerald-50 rounded-lg">
                                        <i className="fas fa-star text-amber-400 mt-0.5 text-xs md:text-sm"></i>
                                        <span className="text-xs md:text-sm text-gray-700">{strength}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Improvements */}
                        <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6">
                            <h3 className="font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-2 text-sm md:text-base">
                                <div className="w-6 h-6 md:w-8 md:h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                                    <i className="fas fa-arrow-up text-amber-600 text-xs md:text-sm"></i>
                                </div>
                                Areas for Improvement
                            </h3>
                            <div className="space-y-2 md:space-y-3">
                                {resultsData.improvements.map((improvement, index) => (
                                    <div key={index} className="flex items-start gap-2 md:gap-3 p-2 md:p-3 bg-amber-50 rounded-lg">
                                        <i className="fas fa-lightbulb text-amber-500 mt-0.5 text-xs md:text-sm"></i>
                                        <span className="text-xs md:text-sm text-gray-700">{improvement}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Next Steps */}
                        <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 p-4 md:p-6">
                            <h3 className="font-bold text-gray-900 mb-3 md:mb-4 flex items-center gap-2 text-sm md:text-base">
                                <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <i className="fas fa-route text-blue-600 text-xs md:text-sm"></i>
                                </div>
                                Recommended Next Steps
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                                <button className="p-3 md:p-4 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors text-left group">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-2 md:mb-3 group-hover:scale-110 transition-transform">
                                        <i className="fas fa-search text-base md:text-xl"></i>
                                    </div>
                                    <h4 className="font-semibold text-gray-900 mb-0.5 md:mb-1 text-xs md:text-sm">Review Mistakes</h4>
                                    <p className="text-[10px] md:text-xs text-gray-500 hidden sm:block">Go through detailed explanations</p>
                                </button>
                                <button className="p-3 md:p-4 bg-slate-50 rounded-xl hover:bg-emerald-50 transition-colors text-left group">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-2 md:mb-3 group-hover:scale-110 transition-transform">
                                        <i className="fas fa-dumbbell text-base md:text-xl"></i>
                                    </div>
                                    <h4 className="font-semibold text-gray-900 mb-0.5 md:mb-1 text-xs md:text-sm">Practice More</h4>
                                    <p className="text-[10px] md:text-xs text-gray-500 hidden sm:block">Take topic-specific tests</p>
                                </button>
                                <button className="p-3 md:p-4 bg-slate-50 rounded-xl hover:bg-purple-50 transition-colors text-left group">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-2 md:mb-3 group-hover:scale-110 transition-transform">
                                        <i className="fas fa-chart-line text-base md:text-xl"></i>
                                    </div>
                                    <h4 className="font-semibold text-gray-900 mb-0.5 md:mb-1 text-xs md:text-sm">Track Progress</h4>
                                    <p className="text-[10px] md:text-xs text-gray-500 hidden sm:block">View your improvement</p>
                                </button>
                                <button className="p-3 md:p-4 bg-slate-50 rounded-xl hover:bg-pink-50 transition-colors text-left group">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-pink-100 rounded-xl flex items-center justify-center text-pink-600 mb-2 md:mb-3 group-hover:scale-110 transition-transform">
                                        <i className="fas fa-user-graduate text-base md:text-xl"></i>
                                    </div>
                                    <h4 className="font-semibold text-gray-900 mb-0.5 md:mb-1 text-xs md:text-sm">Get Coaching</h4>
                                    <p className="text-[10px] md:text-xs text-gray-500 hidden sm:block">Book a session with expert</p>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TestResults;
