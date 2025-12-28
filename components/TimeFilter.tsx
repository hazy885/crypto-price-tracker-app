import React from "react";

interface Props {
  selected: string;
  onChange: (period: string) => void;
}

const periods = [
  { id: "1h", label: "1H" },
  { id: "24h", label: "24H" },
  { id: "7d", label: "7D" },
];

export default function TimeFilter({ selected, onChange }: Props) {
  return (
    <div className="inline-flex bg-dark-card border border-dark-border rounded-lg p-1">
      {periods.map((period) => (
        <button
          key={period.id}
          onClick={() => onChange(period.id)}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
            selected === period.id
              ? "bg-white/10 text-text-primary"
              : "text-text-muted hover:text-text-secondary"
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}
