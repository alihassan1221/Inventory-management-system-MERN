export default function FormInput({
  label,
  type = "text",
  error,
  disabled = false,
  textarea = false,
  ...rest
}) {
  const baseClasses =
    "w-full p-3 mb-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition";

  return (
    <div className="w-full">
      {label && <label className="block mb-1 font-medium">{label}</label>}
      {textarea ? (
        <textarea
          rows="2"
          className={baseClasses}
          disabled={disabled}
          {...rest}
        />
      ) : (
        <input
          type={type}
          className={baseClasses}
          disabled={disabled}
          {...rest}
        />
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
