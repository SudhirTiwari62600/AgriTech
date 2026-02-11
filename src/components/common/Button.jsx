const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
}) => {
  const base =
    "px-6 py-2 rounded-xl font-semibold transition-all duration-300 shadow-sm";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-green-700 active:scale-95",
    secondary:
      "bg-secondary text-white hover:bg-teal-700 active:scale-95",
    outline:
      "border border-primary text-primary hover:bg-primary hover:text-white",
    danger:
      "bg-danger text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${
        disabled && "opacity-50 cursor-not-allowed"
      }`}
    >
      {children}
    </button>
  );
};

export default Button;
