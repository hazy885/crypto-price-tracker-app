import React, { memo, useMemo } from "react";

interface Props {
  data: number[];
  width?: number;
  height?: number;
}

function SparklineChart({ data, width = 100, height = 32 }: Props) {
  const { linePath, areaPath, isUp } = useMemo(() => {
    if (!data || data.length < 2) {
      return { linePath: "", areaPath: "", isUp: true };
    }

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const padding = 2;

    // Sample data to reduce points for smoother rendering
    const sampleRate = Math.max(1, Math.floor(data.length / 50));
    const sampledData = data.filter((_, i) => i % sampleRate === 0);

    const points = sampledData.map((value, index) => {
      const x = (index / (sampledData.length - 1)) * width;
      const y = padding + (height - padding * 2) - ((value - min) / range) * (height - padding * 2);
      return { x, y };
    });

    // Create line path
    const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

    // Create area path (for gradient fill)
    const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

    return {
      linePath,
      areaPath,
      isUp: data[data.length - 1] >= data[0]
    };
  }, [data, width, height]);

  if (!data || data.length < 2) {
    return (
      <div
        className="bg-dark-border/20 rounded animate-pulse"
        style={{ width, height }}
      />
    );
  }

  const gradientId = `gradient-${isUp ? "up" : "down"}-${Math.random().toString(36).substr(2, 9)}`;
  const lineColor = isUp ? "#22c55e" : "#ef4444";
  const gradientColor = isUp ? "34, 197, 94" : "239, 68, 68";

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={`rgba(${gradientColor}, 0.3)`} />
          <stop offset="100%" stopColor={`rgba(${gradientColor}, 0)`} />
        </linearGradient>
      </defs>
      {/* Area fill */}
      <path
        d={areaPath}
        fill={`url(#${gradientId})`}
      />
      {/* Line */}
      <path
        d={linePath}
        fill="none"
        stroke={lineColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default memo(SparklineChart);
