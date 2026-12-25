"use client";

import React from "react";
import { LazyMotion, domAnimation, m } from "motion/react";

export interface Step {
  title: string;
  description: string;
  colorTheme?: "orange" | "blue" | "purple";
  colors?: { bg: string; text: string; border: string };
}

export interface StepPosition {
  className?: string;
  rotate?: string;
}

export interface HowItWorksProps {
  features?: Step[];
  className?: string;
  stepPositions?: StepPosition[];
}

const Card = ({
  number,
  title,
  description,
  colorTheme = "orange",
  className,
  rotate,
  colors: customColors,
}: {
  number: string;
  title: string;
  description: string;
  colorTheme?: "orange" | "blue" | "purple";
  className?: string;
  rotate?: string;
  colors?: { bg: string; text: string; border: string };
}) => {
  const themes = {
    orange: { bg: "studio-how-card-gold", text: "text-[#c4a34a]", border: "border-[#d4af37]/30" },
    blue: { bg: "studio-how-card-beige", text: "text-[#6f6a5d]", border: "border-[#8a8068]/30" },
    purple: { bg: "studio-how-card-light", text: "text-[#2f2d28]", border: "border-[#2f2d28]/20" },
  };
  const theme = themes[colorTheme];

  return (
    <div className={`studio-how-card-wrap ${rotate ?? ""} ${className ?? ""}`}>
      <div className="studio-how-card-shell">
        <svg className={`studio-how-pin ${theme.text}`} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 3a1 1 0 0 1 .117 1.993l-.117.007v4.764l1.894 3.789a1 1 0 0 1 .1.331l.006.116v2a1 1 0 0 1-.883.993l-.117.007h-4v4a1 1 0 0 1-1.993.117L11 21v-4H7a1 1 0 0 1-.993-.883L6 16v-2a1 1 0 0 1 .06-.34l.046-.107 1.894-3.791V4.993A1 1 0 0 1 7.883 3L8 2.993h8z" />
        </svg>
        <div className={`studio-how-card-inner ${customColors?.bg ?? theme.bg} ${customColors?.border ?? theme.border}`}>
          <span className={`studio-how-card-number ${customColors?.text ?? theme.text}`}>{number}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

const DEFAULT_POSITIONS: StepPosition[] = [
  { className: "md:absolute md:top-[10%] md:right-[0]", rotate: "rotate-8" },
  { className: "md:absolute md:top-[36%] md:left-[0]", rotate: "-rotate-8" },
  { className: "md:absolute md:top-[62%] md:right-[0]", rotate: "rotate-8" },
  { className: "md:absolute md:top-[86%] md:left-[0]", rotate: "-rotate-8" },
];

export default function HowItWorks({ features, className, stepPositions }: HowItWorksProps) {
  const defaultFeatures: Step[] = [
    { title: "تصميم معماري", description: "تصاميم ومخططات ومساقط وواجهات متكاملة.", colorTheme: "orange" },
    { title: "تصميم داخلي", description: "هوية مساحية وتشطيبات وأثاث وإضاءة.", colorTheme: "blue" },
    { title: "نمذجة ورسم", description: "نماذج ثلاثية الأبعاد ومقاطع ومناظير واقعية.", colorTheme: "purple" },
    { title: "التخطيط العمراني", description: "دراسات موقعية وتنظيمات ومخططات استخدامات.", colorTheme: "orange" },
  ];
  const data = features && features.length > 0 ? features : defaultFeatures;
  const positions = stepPositions ?? DEFAULT_POSITIONS;
  const height = data.length <= 2 ? 620 : data.length === 3 ? 920 : 1040;

  return (
    <LazyMotion features={domAnimation}>
      <div className={`studio-how-work-bg ${className ?? ""}`}>
        <div
          className="studio-how-grid-lines"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto relative z-10">
          <div
            className="studio-how-stage"
            style={{ "--md-height": `${height}px` } as React.CSSProperties}
          >
            {data.length > 1 && (
              <svg className="studio-how-dashed-path" viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none" aria-hidden="true">
                <m.path
                  d={`M 760 ${height * 0.10} C 620 ${height * 0.10}, 480 ${height * 0.24}, 240 ${height * 0.36} C 430 ${height * 0.44}, 650 ${height * 0.58}, 760 ${height * 0.62} C 620 ${height * 0.72}, 430 ${height * 0.82}, 240 ${height * 0.86} C 390 ${height * 0.94}, 520 ${height * 0.98}, 240 ${height * 0.94}`}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="8 6"
                  fill="none"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -140 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                {data.slice(0, 3).map((_, index) => {
                  const points = [
                    [760, height * 0.10],
                    [240, height * 0.36],
                    [760, height * 0.62],
                  ];
                  const point = points[index % points.length];
                  return (
                    <g key={index} transform={`translate(${point[0]} ${point[1]})`}>
                      <circle r="12" fill="#d4af37" stroke="#1a1a1a" strokeWidth="3" />
                      <text y="4" textAnchor="middle" fill="#1a1a1a" fontSize="10" fontWeight="800">
                        {index + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}

            {data.map((step, index) => {
              const position = positions[index % positions.length];
              return (
                <Card
                  key={step.title}
                  number={
                    data.length >= 4 && index === 2
                      ? "04"
                      : data.length >= 4 && index === 3
                        ? "03"
                        : `0${index + 1}`
                  }
                  title={step.title}
                  description={step.description}
                  colorTheme={step.colorTheme ?? "orange"}
                  colors={step.colors}
                  rotate={position.rotate}
                  className={`${position.className} ${index === 0 ? "studio-how-card-first" : ""} ${index === 3 ? "studio-how-card-fourth" : ""}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
