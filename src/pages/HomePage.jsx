import StudentCard from "../components/StudentCard";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6">Daftar Mahasiswa</h1>

      <div className="flex gap-4 flex-wrap">
        <StudentCard
          name="Asep J"
          nim="12345678"
          birth="24-04-2005"
          hobby="Gaming"
        />

        <StudentCard
          name="Budi Setiawan"
          nim="87654321"
          birth="02-02-2003"
          hobby="Membaca & Musik"
        />
      </div>

      <button
        className="mt-8 px-5 py-2 bg-green-600 text-white rounded"
        onClick={() => navigate("/calculator")}
      >
        Buka Kalkulator
      </button>
    </div>
  );
}