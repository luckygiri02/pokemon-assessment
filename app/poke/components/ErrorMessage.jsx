export default function ErrorMessage({ message }) {
  return (
    <div className="text-sm text-red-500">
      {message}
    </div>
  );
}