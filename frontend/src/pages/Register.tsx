import { useState } from 'react';
import { registerWarga } from '../utils/api';

const Register = () => {
  const [formData, setFormData] = useState({
    namaLengkap: '',
    nik: '',
    umur: '',
    nomorHP: '',
    alamat: '',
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
      const data = {
        ...formData,
        umur: parseInt(formData.umur),
      };
      const response = await registerWarga(data);
      console.log('Response:', response);
      if (response.message && response.message.includes('berhasil')) {
        setMessage('Registrasi berhasil');
        setTimeout(() => {
          window.location.href = '/login';
        }, 1000);
      } else {
        setMessage(response.message || 'Registrasi gagal');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Terjadi kesalahan saat registrasi');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Register Warga</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700">Nama Lengkap</label>
            <input
              type="text"
              name="namaLengkap"
              value={formData.namaLengkap}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">NIK</label>
            <input
              type="text"
              name="nik"
              value={formData.nik}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Umur</label>
            <input
              type="number"
              name="umur"
              value={formData.umur}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Nomor HP</label>
            <input
              type="text"
              name="nomorHP"
              value={formData.nomorHP}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Alamat</label>
            <input
              type="text"
              name="alamat"
              value={formData.alamat}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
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
            Register
          </button>
        </form>
        {message && (
          message.toLowerCase().includes('berhasil') ? (
            <p className="mt-4 text-center text-green-600">
              {message} — <a href="/login" className="font-semibold text-blue-600 underline">Lanjut ke Login</a>
            </p>        
          ) : (
            <p className="mt-4 text-center text-red-500">{message}</p>
          )
        )}
      </div>
    </div>
  );
};

export default Register;