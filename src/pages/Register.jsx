import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [currentStep] = useState(1); // eslint-disable-line no-unused-vars
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false
  });

  const [validation, setValidation] = useState({
    fullname: false,
    email: false,
    password: false,
    confirmPassword: false
  });

  const [passwordStrength, setPasswordStrength] = useState('');

  // Validate fullname
  useEffect(() => {
    setValidation(prev => ({
      ...prev,
      fullname: formData.fullname.trim().length >= 3
    }));
  }, [formData.fullname]);

  // Validate email
  useEffect(() => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setValidation(prev => ({
      ...prev,
      email: emailPattern.test(formData.email)
    }));
  }, [formData.email]);

  // Check password strength
  useEffect(() => {
    const password = formData.password;
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;

    if (password.length === 0) {
      setPasswordStrength('');
    } else if (strength <= 1) {
      setPasswordStrength('weak');
    } else if (strength <= 2) {
      setPasswordStrength('medium');
    } else {
      setPasswordStrength('strong');
    }

    setValidation(prev => ({
      ...prev,
      password: password.length >= 8
    }));
  }, [formData.password]);

  // Check password match
  useEffect(() => {
    setValidation(prev => ({
      ...prev,
      confirmPassword: formData.password === formData.confirmPassword && formData.confirmPassword.length >= 8
    }));
  }, [formData.password, formData.confirmPassword]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const isFormValid = () => {
    return validation.fullname && 
           validation.email && 
           validation.password && 
           validation.confirmPassword && 
           formData.terms;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid()) return;
    
    setIsLoading(true);
    
    // Simulate registration process
    setTimeout(() => {
      setIsLoading(false);
      console.log('Registration data:', formData);
      // Move to next step or redirect
      navigate('/dashboard');
    }, 1500);
  };

  const handleSocialSignup = (provider) => {
    console.log(`Signing up with ${provider}`);
    // Handle social signup
  };

  const getPasswordStrengthText = () => {
    if (!passwordStrength) return 'Chưa nhập';
    if (passwordStrength === 'weak') return 'Yếu';
    if (passwordStrength === 'medium') return 'Trung bình';
    return 'Mạnh';
  };

  const getStrengthColor = () => {
    if (passwordStrength === 'weak') return 'bg-red-500';
    if (passwordStrength === 'medium') return 'bg-yellow-500';
    if (passwordStrength === 'strong') return 'bg-green-500';
    return 'bg-gray-200';
  };

  const getStrengthWidth = () => {
    if (passwordStrength === 'weak') return 'w-1/3';
    if (passwordStrength === 'medium') return 'w-2/3';
    if (passwordStrength === 'strong') return 'w-full';
    return 'w-0';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 rounded-full blur-3xl animate-float" style={{animationDelay: '-2s'}}></div>
        <div className="absolute -bottom-32 right-1/3 w-72 h-72 bg-gradient-to-br from-orange-400/20 to-pink-400/20 rounded-full blur-3xl animate-float" style={{animationDelay: '-4s'}}></div>
        <div className="absolute top-1/4 left-1/4 text-[200px] font-black text-blue-500/[0.03] select-none">ENGLISH</div>
        <div className="absolute bottom-1/4 right-1/4 text-[200px] font-black text-blue-500/[0.03] select-none">TEST</div>
      </div>

      {/* Header */}
      <header className="relative z-20 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <i className="fas fa-graduation-cap text-white text-lg"></i>
            </div>
            <div className="text-xl font-bold text-gray-900">EnglishTest <span className="text-blue-500">Pro</span></div>
          </a>
          <div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
              <span>🇻🇳</span>
              <span>Tiếng Việt</span>
              <i className="fas fa-chevron-down text-xs"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex items-center justify-center min-h-[calc(100vh-80px)] py-12 px-4">
        <div className="w-full max-w-lg">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-500/10 border border-white/50 p-8 md:p-10">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Tạo tài khoản mới</h1>
              <p className="text-gray-500">Bắt đầu hành trình chinh phục tiếng Anh của bạn</p>
            </div>

            {/* Progress Steps */}
            <div className="relative flex justify-between mb-10">
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200">
                <div 
                  className="h-full bg-blue-500 transition-all duration-500" 
                  style={{width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%'}}
                ></div>
              </div>
              <div className={`relative flex flex-col items-center ${currentStep >= 1 ? 'text-blue-500' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${currentStep > 1 ? 'bg-blue-500 text-white' : currentStep >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {currentStep > 1 ? <i className="fas fa-check"></i> : <span>1</span>}
                </div>
                <div className="mt-2 text-xs font-medium whitespace-nowrap">Thông tin cơ bản</div>
              </div>
              <div className={`relative flex flex-col items-center ${currentStep >= 2 ? 'text-blue-500' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${currentStep > 2 ? 'bg-blue-500 text-white' : currentStep >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {currentStep > 2 ? <i className="fas fa-check"></i> : <span>2</span>}
                </div>
                <div className="mt-2 text-xs font-medium whitespace-nowrap">Mục tiêu học tập</div>
              </div>
              <div className={`relative flex flex-col items-center ${currentStep >= 3 ? 'text-blue-500' : 'text-gray-400'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${currentStep >= 3 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  <span>3</span>
                </div>
                <div className="mt-2 text-xs font-medium whitespace-nowrap">Hoàn thành</div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label htmlFor="fullname" className="block text-sm font-semibold text-gray-700 mb-2">Họ và tên</label>
                <div className="relative">
                  <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    id="fullname"
                    name="fullname"
                    placeholder="Nhập họ và tên đầy đủ"
                    value={formData.fullname}
                    onChange={handleChange}
                    className={`w-full pl-11 pr-11 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-4 ${
                      formData.fullname 
                        ? validation.fullname 
                          ? 'border-green-500 focus:border-green-500 focus:ring-green-500/20' 
                          : 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                    required
                  />
                  <i className={`fas fa-check-circle absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-200 ${validation.fullname ? 'text-green-500 opacity-100' : 'opacity-0'}`}></i>
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full pl-11 pr-11 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-4 ${
                      formData.email 
                        ? validation.email 
                          ? 'border-green-500 focus:border-green-500 focus:ring-green-500/20' 
                          : 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                    required
                  />
                  <i className={`fas fa-check-circle absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-200 ${validation.email ? 'text-green-500 opacity-100' : 'opacity-0'}`}></i>
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">Mật khẩu</label>
                <div className="relative">
                  <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder="Tối thiểu 8 ký tự"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-11 pr-12 py-3.5 border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
                {formData.password && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-500">Độ mạnh mật khẩu:</span>
                      <span className={`font-medium ${passwordStrength === 'weak' ? 'text-red-500' : passwordStrength === 'medium' ? 'text-yellow-500' : 'text-green-500'}`}>
                        {getPasswordStrengthText()}
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-300 ${getStrengthColor()} ${getStrengthWidth()}`}></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">Xác nhận mật khẩu</label>
                <div className="relative">
                  <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Nhập lại mật khẩu"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full pl-11 pr-12 py-3.5 border-2 rounded-xl text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-4 ${
                      formData.confirmPassword 
                        ? validation.confirmPassword 
                          ? 'border-green-500 focus:border-green-500 focus:ring-green-500/20' 
                          : 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
                {formData.confirmPassword && (
                  <div className={`flex items-center gap-2 mt-2 text-sm ${validation.confirmPassword ? 'text-green-500' : 'text-red-500'}`}>
                    <i className={`fas ${validation.confirmPassword ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                    <span>{validation.confirmPassword ? 'Mật khẩu khớp' : 'Mật khẩu không khớp'}</span>
                  </div>
                )}
              </div>

              {/* Terms & Conditions */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    className="w-5 h-5 mt-0.5 rounded border-2 border-gray-300 text-blue-500 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer"
                    required
                  />
                  <span className="text-sm text-gray-600 leading-relaxed">
                    Tôi đồng ý với <a href="/terms" className="text-blue-500 hover:text-blue-600 font-medium hover:underline">Điều khoản sử dụng</a> và <a href="/privacy" className="text-blue-500 hover:text-blue-600 font-medium hover:underline">Chính sách bảo mật</a>
                  </span>
                </label>
              </div>

              <button 
                type="submit" 
                className={`w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg ${isLoading ? 'pointer-events-none' : ''}`}
                disabled={!isFormValid()}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Tiếp tục</span>
                    <i className="fas fa-arrow-right"></i>
                  </>
                )}
              </button>
            </form>

            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-sm text-gray-400">hoặc đăng ký nhanh với</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button 
                className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 group"
                onClick={() => handleSocialSignup('google')}
              >
                <i className="fab fa-google text-red-500"></i>
                <span className="text-sm font-medium text-gray-700 hidden sm:inline">Google</span>
              </button>
              <button 
                className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
                onClick={() => handleSocialSignup('facebook')}
              >
                <i className="fab fa-facebook text-blue-600"></i>
                <span className="text-sm font-medium text-gray-700 hidden sm:inline">Facebook</span>
              </button>
              <button 
                className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-gray-400 hover:bg-gray-100 transition-all duration-200 group"
                onClick={() => handleSocialSignup('apple')}
              >
                <i className="fab fa-apple text-gray-900"></i>
                <span className="text-sm font-medium text-gray-700 hidden sm:inline">Apple</span>
              </button>
            </div>

            <div className="text-center mt-8 text-gray-600">
              Đã có tài khoản? <a href="/login" className="text-blue-500 hover:text-blue-600 font-semibold hover:underline">Đăng nhập</a>
            </div>

            {/* Security Badges */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <i className="fas fa-shield-alt text-green-500"></i>
                <span>Bảo mật SSL</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <i className="fas fa-lock text-green-500"></i>
                <span>Dữ liệu được mã hóa</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;
