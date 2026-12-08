import type { ButtonHTMLAttributes, CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

import "./IconButton.css";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: LucideIcon;
};

type IconButtonStyle = CSSProperties & {
  "--icon-button-color"?: string;
};

export default function IconButton({
  icon: Icon,
  color = "var(--text-primary)",
  className,
  style,
  type = "button",
  ...rest
}: IconButtonProps) {
  const buttonStyle: IconButtonStyle = {
    "--icon-button-color": color,
    ...style,
  };

  return (
    <button
      {...rest}
      type={type}
      className={["icon-button", className].filter(Boolean).join(" ")}
      style={buttonStyle}
    >
      <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
