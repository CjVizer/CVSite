import s from "./button.module.css";

interface ButtonProps {
  active?: boolean;
  label?: string;
}

const Button = ({ active, label }: ButtonProps) => {
  return (
    <a href="#" className={s.navButton + (active ? ` ${s.active}` : "")}>
      {label || "Button"}
    </a>
  );
};

export default Button;
