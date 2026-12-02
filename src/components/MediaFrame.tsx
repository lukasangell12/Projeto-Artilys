import React, { useState } from 'react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  illustrationKey?: string;
  aspectClass?: string;
  className?: string;
}

function EditorialIllustration({ kind }: { kind?: string }) {
  switch (kind) {
    case 'xilo':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F4F0EA" />
          <rect x="44" y="28" width="312" height="244" fill="#FFFFFF" stroke="#D8D0C5" strokeWidth="1.5" />
          <rect x="68" y="50" width="264" height="170" fill="#1E1B18" />
          <circle cx="268" cy="96" r="24" fill="#FAF9F7" />
          <path d="M68 188 Q140 132 210 170 T332 154 L332 220 L68 220 Z" fill="#E05A2B" opacity="0.88" />
          <path d="M98 188 L118 112 L138 188 M118 112 L118 198" stroke="#FAF9F7" strokeWidth="3" fill="none" />
          <path d="M180 185 Q200 135 220 185" stroke="#FAF9F7" strokeWidth="2.5" fill="none" />
          <line x1="68" y1="238" x2="210" y2="238" stroke="#7D746B" strokeWidth="1.5" />
          <text x="332" y="242" textAnchor="end" fontSize="11" fill="#5C554E" fontFamily="monospace">
            1/15
          </text>
        </svg>
      );
    case 'cestaria':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F3EFE8" />
          <ellipse cx="200" cy="212" rx="118" ry="26" fill="#E2D9CB" />
          <path d="M84 140 C84 218, 316 218, 316 140 Z" fill="#D4A36A" stroke="#9B6B36" strokeWidth="2" />
          <ellipse cx="200" cy="140" rx="116" ry="30" fill="#EAD4B4" stroke="#9B6B36" strokeWidth="2" />
          <ellipse cx="200" cy="140" rx="94" ry="21" fill="#C48F52" opacity="0.45" />
          <path d="M102 162 Q200 194 298 162" stroke="#8C5D2D" strokeWidth="2" fill="none" strokeDasharray="8 6" />
          <path d="M118 182 Q200 208 282 182" stroke="#E05A2B" strokeWidth="2.5" fill="none" strokeDasharray="6 6" />
        </svg>
      );
    case 'renda':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F2EFEA" />
          <rect x="75" y="42" width="250" height="216" rx="2" fill="#FFFFFF" stroke="#DCD5CA" strokeWidth="1.5" />
          <g stroke="#B85B36" strokeWidth="1.4" fill="none" opacity="0.85">
            <circle cx="200" cy="150" r="66" />
            <circle cx="200" cy="150" r="44" />
            <circle cx="200" cy="150" r="20" />
            <path d="M200 84 L200 216 M134 150 L266 150 M153 103 L247 197 M247 103 L153 197" />
          </g>
          <circle cx="200" cy="150" r="6" fill="#E05A2B" />
        </svg>
      );
    case 'linho':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F2EFE9" />
          <rect x="92" y="70" width="76" height="160" rx="10" fill="#E5DEC9" stroke="#B7AC96" strokeWidth="1.5" />
          <rect x="172" y="58" width="76" height="172" rx="10" fill="#EDE7D9" stroke="#B7AC96" strokeWidth="1.5" />
          <rect x="252" y="82" width="66" height="148" rx="10" fill="#DFC3AC" stroke="#B85B36" strokeWidth="1.5" />
          <g stroke="#9E927D" strokeWidth="1.2">
            <line x1="92" y1="100" x2="168" y2="106" />
            <line x1="92" y1="124" x2="168" y2="130" />
            <line x1="92" y1="148" x2="168" y2="154" />
            <line x1="172" y1="90" x2="248" y2="96" />
            <line x1="172" y1="114" x2="248" y2="120" />
            <line x1="172" y1="138" x2="248" y2="144" />
          </g>
        </svg>
      );
    case 'pigmentos':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F5F2EC" />
          <circle cx="130" cy="112" r="46" fill="#FFFFFF" stroke="#D9D2C7" strokeWidth="2" />
          <circle cx="130" cy="112" r="34" fill="#D94F24" />
          <circle cx="268" cy="112" r="46" fill="#FFFFFF" stroke="#D9D2C7" strokeWidth="2" />
          <circle cx="268" cy="112" r="34" fill="#D99B26" />
          <circle cx="130" cy="204" r="46" fill="#FFFFFF" stroke="#D9D2C7" strokeWidth="2" />
          <circle cx="130" cy="204" r="34" fill="#6F384A" />
          <circle cx="268" cy="204" r="46" fill="#FFFFFF" stroke="#D9D2C7" strokeWidth="2" />
          <circle cx="268" cy="204" r="34" fill="#3B5B6D" />
        </svg>
      );
    case 'ferramentas':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F3EFE8" />
          <rect x="64" y="64" width="272" height="172" rx="8" fill="#E8E1D5" stroke="#CFC6B7" strokeWidth="1.5" />
          <g strokeLinecap="round">
            <line x1="120" y1="196" x2="120" y2="112" stroke="#8E5B37" strokeWidth="12" />
            <path d="M120 112 L114 86 L126 86 Z" fill="#4B4640" />
            <line x1="175" y1="196" x2="175" y2="118" stroke="#A66D45" strokeWidth="12" />
            <circle cx="175" cy="96" r="10" fill="none" stroke="#4B4640" strokeWidth="3" />
            <line x1="230" y1="196" x2="230" y2="114" stroke="#8E5B37" strokeWidth="12" />
            <path d="M222 104 Q230 82 238 104" fill="none" stroke="#4B4640" strokeWidth="3" />
            <line x1="285" y1="196" x2="285" y2="120" stroke="#A66D45" strokeWidth="12" />
            <rect x="281" y="88" width="8" height="24" rx="2" fill="#4B4640" />
          </g>
        </svg>
      );
    case 'macrame_guide':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F4F1EA" />
          <line x1="80" y1="68" x2="320" y2="68" stroke="#8C6239" strokeWidth="8" strokeLinecap="round" />
          <g stroke="#3A342E" strokeWidth="2.5" fill="none">
            <path d="M120 72 L120 220 M150 72 L150 235 M180 72 L180 245 M220 72 L220 245 M250 72 L250 235 M280 72 L280 220" />
            <path d="M120 105 L200 175 L280 105" stroke="#E05A2B" strokeWidth="3" />
            <path d="M150 135 L200 185 L250 135" stroke="#B85B36" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'precificacao_guide':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F3F0EA" />
          <rect x="76" y="48" width="248" height="204" rx="6" fill="#FFFFFF" stroke="#D8D1C5" strokeWidth="1.5" />
          <line x1="104" y1="92" x2="296" y2="92" stroke="#E5DFD5" strokeWidth="1.5" />
          <rect x="104" y="114" width="110" height="14" rx="2" fill="#E9E4DB" />
          <rect x="242" y="114" width="54" height="14" rx="2" fill="#E05A2B" opacity="0.85" />
          <rect x="104" y="144" width="128" height="14" rx="2" fill="#E9E4DB" />
          <rect x="242" y="144" width="54" height="14" rx="2" fill="#B85B36" opacity="0.7" />
          <rect x="104" y="174" width="90" height="14" rx="2" fill="#E9E4DB" />
          <rect x="242" y="174" width="54" height="14" rx="2" fill="#3A342E" opacity="0.75" />
          <line x1="104" y1="208" x2="296" y2="208" stroke="#1B1815" strokeWidth="1.5" />
          <rect x="220" y="220" width="76" height="16" rx="2" fill="#E05A2B" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F4F0E9" />
          <path
            d="M200 72 C226 112 240 156 200 218 C160 156 174 112 200 72 Z"
            fill="#E05A2B"
            opacity="0.2"
            stroke="#B85B36"
            strokeWidth="2"
          />
          <path
            d="M200 218 C176 170 144 148 118 144 C138 176 164 202 200 218 Z"
            fill="#B85B36"
            opacity="0.25"
            stroke="#B85B36"
            strokeWidth="1.5"
          />
          <path
            d="M200 218 C224 170 256 148 282 144 C262 176 236 202 200 218 Z"
            fill="#B85B36"
            opacity="0.25"
            stroke="#B85B36"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  illustrationKey,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F1EDE6] ${aspectClass} ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="h-full w-full flex items-center justify-center">
          <EditorialIllustration kind={illustrationKey} />
        </div>
      )}
    </div>
  );
};
