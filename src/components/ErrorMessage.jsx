export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="text-center py-4 animate-pulse">
      <p className="text-red-600 text-2xl font-semibold">{message}</p>
    </div>
  );
}
