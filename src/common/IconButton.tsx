import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: LucideIcon;
};

export default function IconButton({
  icon: Icon,
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={["icon-button", className].filter(Boolean).join(" ")}
    >
      <Icon size={16} strokeWidth={1.5} />
    </button>
  );
}
