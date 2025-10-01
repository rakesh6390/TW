// src/components/Input.jsx
export const Input = ({
  onClick,
  type = "text",
  placeholder,
  value,
  onChange
}) => {
  return (
    <span
      onClick={onClick}
      className="p-8 text-4xl px-2 py-2 text-white cursor-pointer bg-blue-500 rounded-2xl"
    >
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="bg-blue-500 outline-none"
      />
    </span>
  );
};
