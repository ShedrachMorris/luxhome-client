interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  onClick?: () => void;
  className?: string;   // also add this (important)
}

export default function Button({ 
  children, 
  variant = "primary",
  onClick,
  className=""
}: ButtonProps) {

  const base = "px-6 py-3 rounded-lg transition";

  const styles = {
    primary: "bg-[#1E3A8A] text-white hover:bg-[#1E3A8A]/90",
    outline: "border border-white text-white",
    ghost: "text-gray-500 hover:text-black bg-transparent"
  };

  return (
    <button 
      onClick={onClick}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}