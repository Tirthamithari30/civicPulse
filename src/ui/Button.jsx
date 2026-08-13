import React from "react";

export default function Button({ variant = "primary", type = "button", onClick, disabled, children }) {
  const cls = `btn btn-${variant}`;
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
