import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import "./IconButton.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { icon: LucideIcon };

export default function IconButton({ icon: Icon, ...rest }: Props) {
  return (
    <button type="button" className="icon-btn" {...rest}>
      <Icon size={16} strokeWidth={1.5} />
    </button>
  );
}
