import React, { useState } from 'react';
import { sectors } from './Toolsector';
import './Dials.css';

const ToolDial = ({ onHoverSkill }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const numSectors = sectors.length;

  // Adjust size dynamically based on number of skills
  const baseSize = 250; // SVG base viewbox size
  const center = baseSize / 2;

  // Spread sectors wider if fewer, shrink if more
  const outerRadius = 100 + Math.max(0, 12 - numSectors) * 3;
  const innerRadius = outerRadius / 2;

  // Angle per sector
  const anglePerSector = 360 / numSectors;
  const gapAngle = Math.min(4, 360 / numSectors / 3); // small gap, shrinks with many sectors

  // Icon size shrink as sectors increase
  const iconSize = Math.max(16, 36 - numSectors); // between 16–36 px

  return (
    <div className="chart-wrapper d-flex justify-content-center align-items-center">
      <svg
        viewBox={`0 0 ${baseSize} ${baseSize}`}
        className="circular-chart"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="sector-elevated" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="1"
              stdDeviation="1.5"
              floodColor="#aee1ff"
              floodOpacity="0.8"
            />
          </filter>
          <filter id="sector-hover" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="rgba(0,0,0,0.5)" />
          </filter>
        </defs>

        {sectors.map((sector, i) => {
          const Icon = sector.icon;
          const startAngle = i * anglePerSector + gapAngle / 2;
          const endAngle = (i + 1) * anglePerSector - gapAngle / 2;

          // Outer arc points
          const x1 = center + outerRadius * Math.cos((startAngle * Math.PI) / 180);
          const y1 = center + outerRadius * Math.sin((startAngle * Math.PI) / 180);
          const x2 = center + outerRadius * Math.cos((endAngle * Math.PI) / 180);
          const y2 = center + outerRadius * Math.sin((endAngle * Math.PI) / 180);

          // Inner arc points
          const x3 = center + innerRadius * Math.cos((endAngle * Math.PI) / 180);
          const y3 = center + innerRadius * Math.sin((endAngle * Math.PI) / 180);
          const x4 = center + innerRadius * Math.cos((startAngle * Math.PI) / 180);
          const y4 = center + innerRadius * Math.sin((startAngle * Math.PI) / 180);

          const largeArc = endAngle - startAngle > 180 ? 1 : 0;

          const pathData = `
            M${x1},${y1}
            A${outerRadius},${outerRadius} 0 ${largeArc} 1 ${x2},${y2}
            L${x3},${y3}
            A${innerRadius},${innerRadius} 0 ${largeArc} 0 ${x4},${y4}
            Z
          `;

          // Icon position
          const midAngle = (startAngle + endAngle) / 2;
          const iconRadius = (innerRadius + outerRadius) / 2;
          const iconX = center + iconRadius * Math.cos((midAngle * Math.PI) / 180);
          const iconY = center + iconRadius * Math.sin((midAngle * Math.PI) / 180);

          const isActive = hoveredIndex === null || hoveredIndex === i;
          const opacity = isActive ? 1 : 0.3;
          const filterId = hoveredIndex === i ? 'url(#sector-hover)' : 'url(#sector-elevated)';

          return (
            <g
              key={i}
              onMouseEnter={() => {
                setHoveredIndex(i);
                onHoverSkill && onHoverSkill(sector);
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                onHoverSkill && onHoverSkill(null);
              }}
              style={{ opacity }}
            >
              <path
                d={pathData}
                fill="transparent"
                stroke="#aee1ff"
                strokeWidth="1.5"
                filter={filterId}
              />
              <foreignObject
                x={iconX - iconSize / 2}
                y={iconY - iconSize / 2}
                width={iconSize}
                height={iconSize}
              >
                <div className="icon-wrapper">
                  {React.createElement(Icon, {
                    size: iconSize * 0.8,
                    color: sector.color,
                    style: { fill: 'none', stroke: sector.color, strokeWidth: 1 },
                  })}
                </div>
              </foreignObject>
            </g>
          );
        })}

        {/* Inner circle */}
        <circle className="inner-circle" cx={center} cy={center} r={innerRadius - 5} />

        {/* Center text or hovered icon */}
        {hoveredIndex === null ? (
          <text
            x={center}
            y={center + 5}
            textAnchor="middle"
            fontSize="16"
            fill="white"
            fontFamily="monospace"
          >
            {'Tools ⚙️'}
          </text>
        ) : (
          <foreignObject x={center - iconSize / 2} y={center - iconSize / 2} width={iconSize} height={iconSize}>
            <div className="icon-wrapper">
              {React.createElement(sectors[hoveredIndex].icon, {
                size: iconSize * 0.8,
                color: sectors[hoveredIndex].color,
                style: { fill: 'none', stroke: sectors[hoveredIndex].color, strokeWidth: 1 },
              })}
            </div>
          </foreignObject>
        )}
      </svg>
    </div>
  );
};

export default ToolDial;