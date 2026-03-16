interface ButtonProps {
    children: React.ReactNode;
    variant?: "primary" | "outline";
    onClick?: () => void;
}

export default function Button({ 
    children, 
    variant = "primary",
    onClick 
}: ButtonProps) {

    const base = "px-6 py-3 rounded-lg  transition";

    const styles = {
        primary: "bg-[#1E3A8A] text-white hover:bg-[#1E3A8A]/90",
        outline: "border border-white text-white"
    };

    return (
        <button 
            onClick={onClick}
            className={`${base} ${styles[variant]}`}
        >
            {children}
        </button>
    );
}