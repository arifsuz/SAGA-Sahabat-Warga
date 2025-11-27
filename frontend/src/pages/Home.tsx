import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold">Selamat Datang di Saga CRM</h1>
        <p>Ini adalah halaman utama aplikasi.</p>
      </div>
    </div>
  );
};

export default Home;