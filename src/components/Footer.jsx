import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white py-16 px-8 pb-8 max-md:py-10 max-md:px-5 max-md:pb-5">
      <div className="section-container">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12 max-lg:grid-cols-2 max-lg:gap-8 max-md:grid-cols-1">
          <div className="max-w-[300px] max-md:max-w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-xl text-white">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="text-xl font-bold">
                English<span className="text-indigo-400">Test</span> Pro
              </div>
            </div>
            <p className="text-slate-400 mb-6">
              Nền tảng học tiếng Anh trực tuyến hàng đầu Việt Nam
            </p>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white no-underline transition-all duration-300 hover:bg-indigo-500 hover:-translate-y-[3px]" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white no-underline transition-all duration-300 hover:bg-indigo-500 hover:-translate-y-[3px]" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white no-underline transition-all duration-300 hover:bg-indigo-500 hover:-translate-y-[3px]" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white no-underline transition-all duration-300 hover:bg-indigo-500 hover:-translate-y-[3px]" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-base font-semibold mb-4">Sản phẩm</h4>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="#features" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Tính năng</a></li>
              <li><a href="#tests" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Đề thi</a></li>
              <li><a href="#practice" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Luyện tập</a></li>
              <li><a href="#pricing" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Bảng giá</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-base font-semibold mb-4">Công ty</h4>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="#about" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Về chúng tôi</a></li>
              <li><a href="#blog" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Blog</a></li>
              <li><a href="#careers" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Tuyển dụng</a></li>
              <li><a href="#contact" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Liên hệ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-base font-semibold mb-4">Hỗ trợ</h4>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="#help" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Trung tâm trợ giúp</a></li>
              <li><a href="#faq" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">FAQ</a></li>
              <li><a href="#terms" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Điều khoản</a></li>
              <li><a href="#privacy" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Chính sách</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex justify-between items-center text-slate-400 text-sm max-md:flex-col max-md:gap-4 max-md:text-center">
          <p>© 2025 EnglishTest Pro. All rights reserved.</p>
          <div className="flex gap-6 max-md:flex-col max-md:gap-3">
            <a href="#terms" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Điều khoản</a>
            <a href="#privacy" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Chính sách</a>
            <a href="#cookies" className="text-slate-400 no-underline transition-colors duration-300 hover:text-indigo-400">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
