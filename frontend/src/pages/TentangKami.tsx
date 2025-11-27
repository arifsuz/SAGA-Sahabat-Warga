import Navbar from '../components/Navbar';

const TentangKami = () => {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Tentang Kami</h1>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg mb-4">
            Selamat datang di Saga CRM, platform terdepan untuk manajemen hubungan pelanggan yang dirancang khusus untuk komunitas warga, admin RT/RW, dan super admin.
          </p>
          <p className="text-lg mb-4">
            Kami berkomitmen untuk menyediakan solusi yang efisien dan user-friendly untuk mengelola data warga, fasilitas, dan forum UMKM. Dengan fitur-fitur canggih seperti registrasi dan login terpisah untuk setiap role, serta sistem autentikasi yang aman, Saga CRM membantu membangun komunitas yang lebih terorganisir dan produktif.
          </p>
          <h2 className="text-2xl font-semibold mb-4">Fitur Utama</h2>
          <ul className="list-disc list-inside mb-4">
            <li>Registrasi dan login untuk warga, admin, dan super admin</li>
            <li>Manajemen profil pengguna</li>
            <li>Fasilitas untuk mengelola sumber daya komunitas</li>
            <li>Forum UMKM untuk interaksi bisnis</li>
            <li>Dashboard yang intuitif</li>
          </ul>
          <p className="text-lg">
            Bergabunglah dengan kami untuk membangun masa depan komunitas yang lebih baik!
          </p>
        </div>
      </div>
    </div>
  );
};

export default TentangKami;