import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Kartu Nama Mahasiswa Telkom University
      </h1>

      <div className="flex flex-wrap justify-center">
        <StudentCard
          name="Nadine"
          nim="101012400343"
          dob="10 Januari 2006"
          hobby="mendengarkan musik"
        />
        <StudentCard
          name="Givani"
          nim="101012400124"
          dob="15 Maret 2006"
          hobby="Membaca Novel dan Melukis"
        />
        <StudentCard
          name="Aji"
          nim="101012400242"
          dob="22 September 2005"
          hobby="Coding dan Main Game"
        />
      </div>

      <h2 className="text-3xl font-semibold mb-4 text-pink-800">
        Kalkulator
      </h2>
    </div>
  );
}
export default App;