import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-[1000] transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-3 md:py-5 flex items-center justify-between gap-4 md:gap-12">
        <a href="/" className="flex items-center gap-2 md:gap-3 no-underline text-slate-800 transition-transform duration-300 hover:scale-105">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg md:rounded-xl flex items-center justify-center text-base md:text-xl text-white shadow-lg shadow-indigo-500/30">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <div className="text-base md:text-xl font-bold tracking-tight">
            English<span className="text-indigo-500">Test</span> <span className="hidden sm:inline">Pro</span>
          </div>
        </a>
        
        <nav className="hidden lg:flex items-center gap-12">
          <ul className="flex gap-8 list-none">
            <li><a href="#features" className="text-slate-500 no-underline font-medium transition-colors duration-300 hover:text-indigo-500">Tính năng</a></li>
            <li><a href="#tests" className="text-slate-500 no-underline font-medium transition-colors duration-300 hover:text-indigo-500">Đề thi</a></li>
            <li><a href="#practice" className="text-slate-500 no-underline font-medium transition-colors duration-300 hover:text-indigo-500">Luyện tập</a></li>
            <li><a href="#achievements" className="text-slate-500 no-underline font-medium transition-colors duration-300 hover:text-indigo-500">Thành tích</a></li>
            <li><a href="#about" className="text-slate-500 no-underline font-medium transition-colors duration-300 hover:text-indigo-500">Về chúng tôi</a></li>
          </ul>
          
          <div className="flex gap-3">
            <button className="btn-secondary" onClick={() => navigate('/login')}>Đăng nhập</button>
            <button className="btn-primary" onClick={() => navigate('/register')}>Đăng ký</button>
          </div>
        </nav>

        {/* Mobile menu button */}
        <button 
          className="lg:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className={`w-[25px] h-[3px] bg-slate-800 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-[25px] h-[3px] bg-slate-800 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-[25px] h-[3px] bg-slate-800 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-96 border-t border-gray-100' : 'max-h-0'}`}>
        <div className="px-4 py-4 bg-white space-y-4">
          <ul className="space-y-3 list-none">
            <li><a href="#features" className="block text-slate-500 no-underline font-medium py-2 hover:text-indigo-500">Tính năng</a></li>
            <li><a href="#tests" className="block text-slate-500 no-underline font-medium py-2 hover:text-indigo-500">Đề thi</a></li>
            <li><a href="#practice" className="block text-slate-500 no-underline font-medium py-2 hover:text-indigo-500">Luyện tập</a></li>
            <li><a href="#achievements" className="block text-slate-500 no-underline font-medium py-2 hover:text-indigo-500">Thành tích</a></li>
            <li><a href="#about" className="block text-slate-500 no-underline font-medium py-2 hover:text-indigo-500">Về chúng tôi</a></li>
          </ul>
          <div className="flex gap-3 pt-2 border-t border-gray-100">
            <button className="btn-secondary flex-1" onClick={() => navigate('/login')}>Đăng nhập</button>
            <button className="btn-primary flex-1" onClick={() => navigate('/register')}>Đăng ký</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
