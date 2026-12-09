import { useRef } from "react";

export default function SearchBox({ value, onChange }) {
  const inputRef = useRef(null);

  return (
    <label className="search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="M15.5 15.5 21 21" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        inputMode="search"
        autoComplete="off"
        placeholder="Search a role, e.g. analyst"
        aria-label="Search roles"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          className="clear"
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
        >
          Clear
        </button>
      )}
    </label>
  );
}
