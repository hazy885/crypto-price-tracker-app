import React from "react";

interface Props {
  label: string;
  value: string;
}

export default function Status({ label, value }: Props) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-text-secondary">{label}</span>
      <span className="font-medium text-text-primary">{value}</span>
    </div>
  );
}
