import { useEffect, useRef, useState } from "react";
import { CaretDown, Check } from "@phosphor-icons/react";

function normalizeOption(opt) {
  if (typeof opt === "string" || typeof opt === "number") {
    return { value: String(opt), label: String(opt) };
  }
  return {
    value: opt.value ?? "",
    label: opt.label ?? String(opt.value ?? ""),
  };
}

export default function Select({
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  ariaLabel,
  size = "md",
  className = "",
  style,
  disabled = false,
}) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const rootRef = useRef(null);

  const items = options.map(normalizeOption);
  const selectedIndex = items.findIndex((item) => item.value === String(value ?? ""));
  const selectedItem = selectedIndex >= 0 ? items[selectedIndex] : null;

  useEffect(() => {
    if (!open) return;
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);

    const handleClickOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, selectedIndex]);

  const handleSelect = (item) => {
    onChange?.(item.value);
    setOpen(false);
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % Math.max(items.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (highlightedIndex >= 0 && items[highlightedIndex]) {
        handleSelect(items[highlightedIndex]);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={`cf-select${size === "sm" ? " cf-select--sm" : ""}${open ? " is-open" : ""}${className ? ` ${className}` : ""}`}
      style={style}
    >
      <button
        type="button"
        className="cf-select-trigger"
        onClick={() => !disabled && setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        disabled={disabled}
      >
        <span className={`cf-select-value${!selectedItem ? " is-placeholder" : ""}`}>
          {selectedItem ? selectedItem.label : placeholder}
        </span>
        <CaretDown size={size === "sm" ? 13 : 15} weight="bold" className="cf-select-caret" />
      </button>

      {open && (
        <ul className="cf-select-menu" role="listbox" aria-label={ariaLabel}>
          {items.map((item, idx) => {
            const isSelected = item.value === String(value ?? "");
            const isHighlighted = idx === highlightedIndex;
            return (
              <li
                key={item.value || `opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                className={`cf-select-option${isSelected ? " is-selected" : ""}${isHighlighted ? " is-highlighted" : ""}`}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => handleSelect(item)}
              >
                <span className="cf-select-option-label">{item.label}</span>
                {isSelected && <Check size={14} weight="bold" className="cf-select-check" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
