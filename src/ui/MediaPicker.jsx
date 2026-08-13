import React, { useEffect, useMemo, useRef, useState } from "react";
import Button from "./Button";

export default function MediaPicker({
  label,
  accept = "image/*,video/*",
  multiple = true,
  capture,
  onFilesSelected
}) {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);

  const previews = useMemo(() => {
    return files.map((f) => ({
      name: f.name,
      type: f.type,
      url: URL.createObjectURL(f)
    }));
  }, [files]);

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);

  return (
    <div className="grid" style={{ gap: 10 }}>
      <div className="muted">{label}</div>
      <div className="kv">
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          capture={capture}
          style={{ display: "none" }}
          onChange={(e) => {
            const next = Array.from(e.target.files || []);
            setFiles(next);
            if (next.length) onFilesSelected(next);
          }}
        />
        <Button
          variant="secondary"
          onClick={() => {
            if (inputRef.current) inputRef.current.click();
          }}
        >
          Choose files
        </Button>
        <span className="muted">{files.length ? `${files.length} selected` : "No files selected"}</span>
        {files.length ? (
          <Button
            variant="secondary"
            onClick={() => {
              setFiles([]);
              if (inputRef.current) inputRef.current.value = "";
              onFilesSelected([]);
            }}
          >
            Clear
          </Button>
        ) : null}
      </div>

      {previews.length ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: 10
          }}
        >
          {previews.map((p) => (
            <div key={p.url} className="card" style={{ padding: 10 }}>
              <div className="muted" style={{ fontSize: 12, marginBottom: 8, wordBreak: "break-word" }}>
                {p.name}
              </div>
              {p.type.startsWith("video/") ? (
                <video src={p.url} controls style={{ width: "100%", borderRadius: 10 }} />
              ) : (
                <img src={p.url} alt={p.name} style={{ width: "100%", borderRadius: 10 }} />
              )}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
