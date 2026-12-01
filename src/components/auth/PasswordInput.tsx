"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type Props = {
  id: string;
  name: string;
  placeholder: string;
  value?: string;
  onChange?: (value: string) => void;
};

export default function PasswordInput({ id, name, placeholder, value, onChange }: Props) {
  const [show, setShow] = useState(false);

  return (
    <div className="flex h-12 items-center rounded-md border border-input bg-surface pr-1.5 pl-3.5 focus-within:border-heading">
      <input
        id={id}
        name={name}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        required
        className="w-full min-w-0 bg-transparent text-[15px] text-heading outline-none"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
        className="flex h-10 w-10 shrink-0 items-center justify-center text-muted hover:text-heading"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
