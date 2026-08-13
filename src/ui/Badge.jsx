import React from "react";

export default function Badge({ tone = "blue", children }) {
  const cls = tone ? `badge badge-${tone}` : "badge";
  return <span className={cls}>{children}</span>;
}
