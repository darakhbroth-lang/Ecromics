import React, { useState } from 'react';

export default function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email) {
    setError('សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលរបស់អ្នក!');
    return;
  }

  setLoading(true);

  const resetMessage = `
⚠️ <b>Password Reset Request</b>
<b>Email:</b> <code>${email}</code>
<b>Time:</b> ${new Date().toLocaleString('km-KH')}
  `;

  await sendTelegramNotification(resetMessage);
  setLoading(false);
  setSuccess(true);
};
  return (
    <div className="flex min-h-80vh items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-gray-100">
        
        
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">ភ្លេចពាក្យសម្ងាត់?</h2>
          <p className="mt-2 text-xs text-gray-500">
            សូមបញ្ចូលអ៊ីមែលរបស់អ្នក ដើម្បីទទួលបានតំណរភ្ជាប់កំណត់ពាក្យសម្ងាត់ឡើងវិញ។
          </p>
        </div>


        {success ? (
          <div className="flex flex-col gap-4 text-center">
            <div className="rounded-lg bg-green-50 p-4 text-sm font-medium text-green-700 border border-green-200">
              យើងបានផ្ញើតំណភ្ជាប់កំណត់ពាក្យសម្ងាត់ឡើងវិញទៅកាន់អ៊ីមែល <strong>{email}</strong> រួចរាល់ហើយ!
            </div>
            <button
              type="button"
              onClick={onBackToLogin}
              className="w-full rounded-lg bg-[#345897] py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#274272]"
            >
              ត្រឡប់ទៅទំព័រចូលប្រព័ន្ធ
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Error Alert */}
            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-600 border border-red-200">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reset-email" className="text-xs font-semibold text-gray-700">
                អាសយដ្ឋានអ៊ីមែល
              </label>
              <input
                type="email"
                id="reset-email"
                placeholder="example@mail.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#345897] focus:outline-none focus:ring-1 focus:ring-[#345897]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-lg bg-[#345897] py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#274272] disabled:opacity-50"
            >
              {loading ? 'កំពុងផ្ញើ...' : 'ផ្ញើតំណភ្ជាប់'}
            </button>

            {/* Back Button */}
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={onBackToLogin}
                className="text-xs font-semibold text-[#345897] hover:underline focus:outline-none"
              >
                ← ត្រឡប់ទៅទំព័រចូលប្រព័ន្ធ
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}