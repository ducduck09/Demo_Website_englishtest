import React, { useState } from 'react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      console.log('Login data:', formData);
    }, 1500);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Logging in with ${provider}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-50 relative overflow-x-hidden">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute w-[400px] h-[400px] bg-blue-600 opacity-10 blur-[60px] -top-[100px] -left-[100px] rounded-full animate-float"></div>
        <div className="absolute w-[300px] h-[300px] bg-emerald-500 opacity-10 blur-[60px] -bottom-[50px] -right-[50px] rounded-full animate-float" style={{animationDelay: '-5s'}}></div>
        <div className="absolute w-[250px] h-[250px] bg-amber-500 opacity-10 blur-[60px] top-1/2 right-[10%] rounded-full animate-float" style={{animationDelay: '-10s'}}></div>
        <div className="absolute text-[120px] font-bold text-blue-600 opacity-[0.03] select-none top-[10%] left-[5%] -rotate-[15deg]">ENGLISH</div>
        <div className="absolute text-[120px] font-bold text-blue-600 opacity-[0.03] select-none bottom-[15%] right-[10%] rotate-[10deg]">TEST</div>
      </div>

      {/* Header */}
      <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 relative z-10">
        <div className="max-w-[1400px] mx-auto px-8 h-full flex justify-between items-center">
          <a href="/" className="flex items-center gap-3 no-underline transition-transform duration-200 hover:scale-[1.02]">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-[10px] flex items-center justify-center text-white text-xl">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="text-xl font-bold text-slate-800">EnglishTest <span className="text-blue-600">Pro</span></div>
          </a>
          <div className="relative">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg cursor-pointer transition-all duration-200 text-sm font-medium text-slate-600 font-sans hover:border-blue-600 hover:shadow-md hover:shadow-blue-600/10">
              <span className="w-5 h-5 rounded-full flex items-center justify-center bg-blue-50 text-xs">🇻🇳</span>
              <span>Tiếng Việt</span>
              <i className="fas fa-chevron-down text-xs"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-[1] min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-8">
        <div className="w-full max-w-[480px]">
          <div className="bg-white rounded-2xl p-12 shadow-lg shadow-blue-600/[0.08] transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/[0.12] hover:-translate-y-0.5">
            <div className="text-center mb-8">
              <h1 className="text-[28px] font-bold text-slate-800 mb-2">Đăng nhập</h1>
              <p className="text-[15px] text-slate-500">Chào mừng bạn trở lại! Hãy đăng nhập để tiếp tục học tập</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email hoặc tên đăng nhập</label>
                <div className="relative transition-transform duration-200">
                  <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base"></i>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    placeholder="Nhập email hoặc tên đăng nhập"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full h-[52px] pl-12 pr-4 border border-slate-200 rounded-lg text-[15px] font-sans transition-all duration-200 bg-white focus:outline-none focus:border-blue-600 focus:ring-[3px] focus:ring-blue-600/10 placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">Mật khẩu</label>
                <div className="relative transition-transform duration-200">
                  <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base"></i>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder="Nhập mật khẩu"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full h-[52px] pl-12 pr-12 border border-slate-200 rounded-lg text-[15px] font-sans transition-all duration-200 bg-white focus:outline-none focus:border-blue-600 focus:ring-[3px] focus:ring-blue-600/10 placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-transparent border-none text-slate-400 cursor-pointer text-base p-1 transition-colors duration-200 hover:text-blue-600"
                    onClick={togglePassword}
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">Ghi nhớ đăng nhập</label>
                </div>
                <a href="/forgot-password" className="text-sm text-blue-600 no-underline font-medium transition-colors duration-200 hover:text-blue-700">Quên mật khẩu?</a>
              </div>

              <button 
                type="submit" 
                className={`w-full h-[52px] bg-gradient-to-br from-blue-600 to-blue-700 text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 font-sans hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-600/30 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={isLoading}
              >
                <span>{isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}</span>
              </button>
            </form>

            <div className="flex items-center my-8">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="px-4 text-sm text-slate-400">hoặc đăng nhập với</span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            <div className="flex gap-3">
              <button 
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 bg-white rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 font-sans hover:border-slate-300 hover:bg-slate-50"
                onClick={() => handleSocialLogin('google')}
              >
                <i className="fab fa-google text-red-500"></i>
                <span className="text-slate-700">Google</span>
              </button>
              <button 
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 bg-white rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 font-sans hover:border-slate-300 hover:bg-slate-50"
                onClick={() => handleSocialLogin('facebook')}
              >
                <i className="fab fa-facebook text-blue-600"></i>
                <span className="text-slate-700">Facebook</span>
              </button>
              <button 
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 bg-white rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 font-sans hover:border-slate-300 hover:bg-slate-50"
                onClick={() => handleSocialLogin('apple')}
              >
                <i className="fab fa-apple text-slate-800"></i>
                <span className="text-slate-700">Apple</span>
              </button>
            </div>

            <div className="text-center mt-8 text-sm text-slate-500">
              Chưa có tài khoản? <a href="/register" className="text-blue-600 no-underline font-semibold transition-colors duration-200 hover:text-blue-700">Đăng ký ngay</a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
