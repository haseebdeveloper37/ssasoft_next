"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  name: string;
  /** Pass both to control visibility from outside; otherwise the field manages it. */
  shown?: boolean;
  onShownChange?: (shown: boolean) => void;
};

/** A password input with an eye button that shows or hides what was typed. */
export default function PasswordField({ className, shown: shownProp, onShownChange, ...input }: Props) {
  const [shownState, setShownState] = useState(false);
  const shown = shownProp ?? shownState;
  const toggle = () => (onShownChange ? onShownChange(!shown) : setShownState(!shown));
  return (
    <span className="adm-pw">
      <input {...input} type={shown ? "text" : "password"} className={className} />
      <button
        type="button"
        className="adm-pw-toggle"
        onClick={toggle}
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        title={shown ? "Hide password" : "Show password"}
      >
        {shown ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
      </button>
    </span>
  );
}
