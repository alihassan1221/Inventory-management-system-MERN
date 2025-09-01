export default function FullPageLoader() {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="border-4 border-t-blue-600 border-gray-200 rounded-full w-16 h-16 animate-spin"></div>
    </div>
  );
}
