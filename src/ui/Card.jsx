import React from "react";

export default function Card({ title, subtitle, right, children }) {
  return (
    <div className="card">
      {title ? (
        <div className="card-header">
          <div>
            <h3 className="card-title">{title}</h3>
            {subtitle ? <p className="card-subtitle">{subtitle}</p> : null}
          </div>
          {right ? <div>{right}</div> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}
