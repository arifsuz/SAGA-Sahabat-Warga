import { useState } from 'react';
import { loginWarga } from '../utils/api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await loginWarga(formData.email, formData.password);
      console.log('Response:', response);
      if (response.token) {
        localStorage.setItem('token', response.token);
        // Fetch user profile to get name
        const profileResponse = await fetch(`${import.meta.env.VITE_BACKEND_PORT ? `http://localhost:${import.meta.env.VITE_BACKEND_PORT}` : 'http://localhost:3000'}/auth/profile`, {
          headers: {
            'Authorization': `Bearer ${response.token}`,
          },
        });
        const profile = await profileResponse.json();
        if (profile.namaLengkap) {
          localStorage.setItem('userName', profile.namaLengkap);
        }
        setMessage('Login berhasil');
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        setMessage(response.message || 'Login gagal');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Terjadi kesalahan saat login');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login Warga</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Login
          </button>
        </form>
        {message && (
            <p
                className={`mt-4 text-center ${
                    message.toLowerCase().includes('berhasil') ? 'text-green-500' : 'text-red-500'
                }`}
            >
                {message}
                {message.toLowerCase().includes('berhasil') &&
                    (() => {
                        // redirect to /home after a short delay so user can see the success message
                        setTimeout(() => {
                            window.location.href = '/';
                        }, 1000);
                        return null;
                    })()}
            </p>
        )}
      </div>
    </div>
  );
};

export default Login;