export default function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-gray-300">
        {label}
      </label>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="
          px-4
          py-3
          rounded-xl
          bg-[#1A2332]
          border
          border-gray-700
          text-white
          outline-none
          focus:border-blue-500
          transition
        "
      />
    </div>
  );
}