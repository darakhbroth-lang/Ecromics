import React, { useState } from 'react';
import ForgotPassword from './ForgotPassword';
import { sendOrderToTelegram } from '../../utils/telegram';

export default function LoginRegister() {
  const [isForgot, setIsForgot] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleToggle = (state) => {
    setIsLogin(state);
    setError('');
    setFormData({ username: '', email: '', password: '', confirmPassword: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      if (!formData.email || !formData.password) {
        setError('សូមបំពេញព័ត៌មានដែលត្រូវការទាំងអស់!');
        return;
      }

      setLoading(true);
   
      const loginMessage = `
        🔑 <b>User Login Activity</b>
        <b>Email:</b> <code>${formData.email}</code>
        <b>Time:</b> ${new Date().toLocaleString('km-KH')}
      `;
      await sendOrderToTelegram(loginMessage);
      setLoading(false);
      alert('ចូលប្រព័ន្ធជោគជ័យ!');

    } else {
      if (!formData.username || !formData.email || !formData.password) {
        setError('សូមបំពេញព័ត៌មានទាំងអស់!');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('ពាក្យសម្ងាត់ទាំងពីរមិនត្រូវគ្នាទេ!');
        return;
      }
      setLoading(true);
      const registerMessage = `
          👤 <b>New User Registration</b>
          <b>Name:</b> ${formData.username}
          <b>Email:</b> <code>${formData.email}</code>
          <b>Time:</b> ${new Date().toLocaleString('km-KH')}
      `;

      
      await sendOrderToTelegram(registerMessage);
      setLoading(false);
      alert('ចុះឈ្មោះជោគជ័យ!');
    }
  };

  if (isForgot) {
    return <ForgotPassword onBackToLogin={() => setIsForgot(false)} />;
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-gray-100">
        <div className="mb-6 flex rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all duration-200 ${
              isLogin
                ? 'bg-white text-[#345897] shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => handleToggle(true)}
          >
            ចូលប្រព័ន្ធ
          </button>
          <button
            type="button"
            className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all duration-200 ${
              !isLogin
                ? 'bg-white text-[#345897] shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => handleToggle(false)}
          >
            ចុះឈ្មោះ
          </button>
        </div>

        <h2 className="mb-6 text-center text-2xl items-center  font-bold text-gray-900">
          {isLogin ? <span >សូមស្វាគមន៍មកកាន់ <p className='text-orange-800 font-bold' >ECROMIC STORE</p></span> : 'បង្កើតគណនីថ្មី'}
        </h2>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-600 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className="text-xs font-semibold text-gray-700">
                ឈ្មោះពេញ
              </label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="សុខ ចាន់"
                value={formData.username}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#345897] focus:outline-none focus:ring-1 focus:ring-[#345897]"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-gray-700">
              អាសយដ្ឋានអ៊ីមែល
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="example@mail.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#345897] focus:outline-none focus:ring-1 focus:ring-[#345897]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-xs font-semibold text-gray-700">
              ពាក្យសម្ងាត់
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#345897] focus:outline-none focus:ring-1 focus:ring-[#345897]"
            />
          </div>

          {!isLogin && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirmPassword" className="text-xs font-semibold text-gray-700">
                បញ្ជាក់ពាក្យសម្ងាត់
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#345897] focus:outline-none focus:ring-1 focus:ring-[#345897]"
              />
            </div>
          )}

          {isLogin && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => setIsForgot(true)}
                className="text-xs font-medium text-[#345897] hover:underline focus:outline-none"
              >
                ភ្លេចពាក្យសម្ងាត់?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-lg bg-[#345897] py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#274272] focus:outline-none focus:ring-2 focus:ring-[#345897] focus:ring-offset-2 disabled:opacity-50"
          >
            {loading ? 'កំពុងដំណើរការ...' : isLogin ? 'ចូលប្រព័ន្ធ' : 'បង្កើតគណនី'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          {isLogin ? (
            <p>
              មិនទាន់មានគណនីមែនទេ?{' '}
              <button
                type="button"
                onClick={() => handleToggle(false)}
                className="font-semibold text-[#345897] hover:underline focus:outline-none"
              >
                ចុះឈ្មោះ
              </button>
            </p>
          ) : (
            <p>
              មានគណនីរួចហើយមែនទេ?{' '}
              <button
                type="button"
                onClick={() => handleToggle(true)}
                className="font-semibold text-[#345897] hover:underline focus:outline-none"
              >
                ចូលប្រព័ន្ធ
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
}