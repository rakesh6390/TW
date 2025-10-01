// src/components/buttons.jsx
export const Button = ({ disabled, children, onClick }) => {
  return (
    <span
      onClick={!disabled ? onClick : undefined}
      className={`px-32 py-8 text-white pointer  ${
        disabled ? "bg-blue-300 cursor-not-allowed" : "bg-green-400"
      }`}
    >
      {children}
    </span>
  );
};
