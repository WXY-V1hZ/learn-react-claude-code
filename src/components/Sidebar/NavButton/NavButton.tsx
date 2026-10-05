import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import "./NavButton.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { icon: LucideIcon };

export default function NavButton({ icon: Icon, ...rest }: Props) {
  return (
    <button type="button" className="nav-btn" {...rest}>
      <Icon size={16} strokeWidth={1.5} />
    </button>
  );
}
