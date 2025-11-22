export default function Button({ label, onClick }) {
  return (
    <button
      onClick={() => onClick(label)}
      className="p-4 bg-gray-200 text-xl rounded hover:bg-gray-300"
    >
      {label}
    </button>
  );
}