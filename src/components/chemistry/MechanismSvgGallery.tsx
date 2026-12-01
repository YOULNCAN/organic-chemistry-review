import React from 'react';

export interface MechanismSvgGalleryProps {
  readonly componentId: string;
  readonly label?: string;
}

const STROKE_INK = '#1E2421';
const ACCENT_FOREST = '#1B4D3E';
const ACCENT_PRUSSIAN = '#1E4E79';
const ACCENT_TERRACOTTA = '#B84A39';

/**
 * 规范化教学级内联矢量图库：覆盖 smiles-drawer 难以精准呈现的
 * Newman 投影、环己烷椅式构象、Fischer 投影、Haworth 糖环、SN2/C-X 极性进攻、
 * 苯环亲电取代 σ-络合物与肽键平面。
 */
export const MechanismSvgGallery: React.FC<Readonly<MechanismSvgGalleryProps>> = ({
  componentId,
  label,
}) => {
  switch (componentId) {
    case 'ethane-newman':
      return (
        <svg viewBox="0 0 420 200" className="w-full max-w-[420px] h-auto" role="img" aria-label={label ?? '乙烷交叉式与重叠式 Newman 投影'}>
          {/* 交叉式 */}
          <g transform="translate(105,95)">
            <circle cx="0" cy="0" r="34" fill="none" stroke={STROKE_INK} strokeWidth="2" />
            {/* 后碳键 */}
            <line x1="0" y1="-34" x2="0" y2="-62" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
            <line x1="29" y1="17" x2="54" y2="31" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
            <line x1="-29" y1="17" x2="-54" y2="31" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
            {/* 前碳键 */}
            <line x1="0" y1="0" x2="0" y2="62" stroke={STROKE_INK} strokeWidth="2.2" />
            <line x1="0" y1="0" x2="54" y2="-31" stroke={STROKE_INK} strokeWidth="2.2" />
            <line x1="0" y1="0" x2="-54" y2="-31" stroke={STROKE_INK} strokeWidth="2.2" />
            <circle cx="0" cy="0" r="3.5" fill={STROKE_INK} />
            <text x="-5" y="-68" fontSize="12" fill={ACCENT_PRUSSIAN} fontWeight="600">H</text>
            <text x="56" y="37" fontSize="12" fill={ACCENT_PRUSSIAN} fontWeight="600">H</text>
            <text x="-66" y="37" fontSize="12" fill={ACCENT_PRUSSIAN} fontWeight="600">H</text>
            <text x="-5" y="76" fontSize="12" fill={STROKE_INK} fontWeight="600">H</text>
            <text x="57" y="-31" fontSize="12" fill={STROKE_INK} fontWeight="600">H</text>
            <text x="-66" y="-31" fontSize="12" fill={STROKE_INK} fontWeight="600">H</text>
            <text x="0" y="96" textAnchor="middle" fontSize="12" fill={ACCENT_FOREST} fontWeight="600">交叉式（能量最低）</text>
          </g>
          {/* 重叠式 */}
          <g transform="translate(310,95)">
            <circle cx="0" cy="0" r="34" fill="none" stroke={STROKE_INK} strokeWidth="2" />
            {/* 后碳键微偏 */}
            <line x1="8" y1="-33" x2="14" y2="-61" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
            <line x1="25" y1="23" x2="47" y2="41" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
            <line x1="-32" y1="10" x2="-58" y2="19" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
            {/* 前碳键 */}
            <line x1="0" y1="0" x2="0" y2="-62" stroke={STROKE_INK} strokeWidth="2.2" />
            <line x1="0" y1="0" x2="54" y2="31" stroke={STROKE_INK} strokeWidth="2.2" />
            <line x1="0" y1="0" x2="-54" y2="31" stroke={STROKE_INK} strokeWidth="2.2" />
            <circle cx="0" cy="0" r="3.5" fill={STROKE_INK} />
            <text x="-6" y="-68" fontSize="12" fill={STROKE_INK} fontWeight="600">H</text>
            <text x="12" y="-67" fontSize="12" fill={ACCENT_TERRACOTTA} fontWeight="600">H</text>
            <text x="56" y="34" fontSize="12" fill={STROKE_INK} fontWeight="600">H</text>
            <text x="45" y="54" fontSize="12" fill={ACCENT_TERRACOTTA} fontWeight="600">H</text>
            <text x="-67" y="38" fontSize="12" fill={STROKE_INK} fontWeight="600">H</text>
            <text x="-71" y="21" fontSize="12" fill={ACCENT_TERRACOTTA} fontWeight="600">H</text>
            <text x="0" y="96" textAnchor="middle" fontSize="12" fill={ACCENT_TERRACOTTA} fontWeight="600">重叠式（能量最高 +12.1 kJ/mol）</text>
          </g>
        </svg>
      );

    case 'cyclohexane-chair':
      return (
        <svg viewBox="-22 0 416 200" className="w-full max-w-[400px] h-auto" role="img" aria-label={label ?? '环己烷椅式构象直立键与平伏键'}>
          {/* 环己烷椅式骨架 */}
          <polygon
            points="100,112 155,82 225,95 275,78 220,108 150,95"
            fill="none"
            stroke="none"
          />
          <polyline
            points="95,112 155,78 230,96 285,72 225,112 150,94 95,112"
            fill="rgba(27,77,62,0.04)"
            stroke={STROKE_INK}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* 直立键 a (axial) */}
          <line x1="155" y1="78" x2="155" y2="38" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          <line x1="230" y1="96" x2="230" y2="54" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          <line x1="285" y1="72" x2="285" y2="32" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          <line x1="95" y1="112" x2="95" y2="152" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          <line x1="150" y1="94" x2="150" y2="138" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          <line x1="225" y1="112" x2="225" y2="152" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          {/* 平伏键 e (equatorial) */}
          <line x1="95" y1="112" x2="58" y2="104" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
          <line x1="285" y1="72" x2="324" y2="80" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
          <line x1="155" y1="78" x2="122" y2="62" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
          <line x1="225" y1="112" x2="258" y2="126" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
          {/* 标注 */}
          <text x="155" y="30" textAnchor="middle" fontSize="11" fill={ACCENT_TERRACOTTA} fontWeight="700">a 键（直立）</text>
          <text x="285" y="25" textAnchor="middle" fontSize="11" fill={ACCENT_TERRACOTTA} fontWeight="700">a</text>
          <text x="225" y="166" textAnchor="middle" fontSize="11" fill={ACCENT_TERRACOTTA} fontWeight="700">a</text>
          <text x="48" y="102" textAnchor="end" fontSize="11" fill={ACCENT_PRUSSIAN} fontWeight="700">e 键（平伏）</text>
          <text x="330" y="83" fontSize="11" fill={ACCENT_PRUSSIAN} fontWeight="700">e</text>
          <text x="263" y="132" fontSize="11" fill={ACCENT_PRUSSIAN} fontWeight="700">e</text>
          <text x="190" y="188" textAnchor="middle" fontSize="12" fill={ACCENT_FOREST} fontWeight="600">大取代基优先占据 e 键（平伏键），减小 1,3-直立键斥力</text>
        </svg>
      );

    case 'fischer-dl-glucose':
      return (
        <svg viewBox="0 0 400 220" className="w-full max-w-[400px] h-auto" role="img" aria-label={label ?? 'D-葡萄糖与 L-葡萄糖 Fischer 投影式'}>
          {/* D-葡萄糖 */}
          <g transform="translate(95,24)">
            <text x="0" y="0" textAnchor="middle" fontSize="13" fontWeight="700" fill={STROKE_INK}>CHO</text>
            <line x1="0" y1="8" x2="0" y2="148" stroke={STROKE_INK} strokeWidth="2" />
            {[36, 66, 96, 126].map((y, idx) => (
              <line key={y} x1="-32" y1={y} x2="32" y2={y} stroke={idx === 3 ? ACCENT_FOREST : STROKE_INK} strokeWidth={idx === 3 ? '2.5' : '1.8'} />
            ))}
            {/* C2 */}
            <text x="-40" y="40" textAnchor="end" fontSize="11" fill={STROKE_INK}>H</text>
            <text x="38" y="40" fontSize="11" fill={STROKE_INK}>OH</text>
            {/* C3 */}
            <text x="-38" y="70" textAnchor="end" fontSize="11" fill={STROKE_INK}>HO</text>
            <text x="38" y="70" fontSize="11" fill={STROKE_INK}>H</text>
            {/* C4 */}
            <text x="-40" y="100" textAnchor="end" fontSize="11" fill={STROKE_INK}>H</text>
            <text x="38" y="100" fontSize="11" fill={STROKE_INK}>OH</text>
            {/* C5 判定位 */}
            <text x="-40" y="130" textAnchor="end" fontSize="11" fill={ACCENT_FOREST} fontWeight="700">H</text>
            <text x="38" y="130" fontSize="11" fill={ACCENT_FOREST} fontWeight="700">OH (右 → D)</text>
            <text x="0" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill={STROKE_INK}>CH₂OH</text>
            <text x="0" y="184" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACCENT_FOREST}>D-(+)-葡萄糖</text>
          </g>
          {/* 规则说明框 */}
          <g transform="translate(215,52)">
            <rect x="0" y="0" width="172" height="114" rx="6" fill="#EFECE2" stroke="#DFDBD0" />
            <text x="12" y="24" fontSize="12" fontWeight="700" fill={ACCENT_PRUSSIAN}>Fischer 投影铁律</text>
            <text x="12" y="46" fontSize="11" fill={STROKE_INK}>• 竖线：伸向纸面后方</text>
            <text x="12" y="65" fontSize="11" fill={STROKE_INK}>• 横线：指向纸面前方</text>
            <text x="12" y="84" fontSize="11" fill={ACCENT_FOREST}>• 看最大编号手性碳 C5</text>
            <text x="12" y="103" fontSize="11" fill={ACCENT_FOREST}>  -OH 在右为 D，在左为 L</text>
          </g>
        </svg>
      );

    case 'haworth-alpha-beta-glucose':
      return (
        <svg viewBox="0 0 430 210" className="w-full max-w-[430px] h-auto" role="img" aria-label={label ?? 'α-D 与 β-D-吡喃葡萄糖 Haworth 式'}>
          {/* alpha */}
          <g transform="translate(25,28)">
            <polygon points="35,95 65,65 135,65 160,95 130,122 60,122" fill="none" stroke={STROKE_INK} strokeWidth="2.2" />
            <polygon points="35,95 60,122 130,122 160,95 128,118 62,118" fill={STROKE_INK} opacity="0.25" />
            <rect x="126" y="57" width="18" height="16" fill="#FCFBF7" />
            <text x="135" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_TERRACOTTA}>O</text>
            {/* C5 CH2OH */}
            <line x1="65" y1="65" x2="65" y2="34" stroke={STROKE_INK} strokeWidth="1.8" />
            <text x="65" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill={STROKE_INK}>CH₂OH</text>
            {/* C1 alpha OH down */}
            <line x1="160" y1="95" x2="160" y2="128" stroke={ACCENT_TERRACOTTA} strokeWidth="2.2" />
            <text x="160" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACCENT_TERRACOTTA}>OH (下, α)</text>
            <text x="98" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill={STROKE_INK}>α-D-吡喃葡萄糖 (36%)</text>
          </g>
          {/* 平衡箭头 */}
          <text x="220" y="102" textAnchor="middle" fontSize="18" fontWeight="700" fill={ACCENT_PRUSSIAN}>⇌</text>
          <text x="220" y="120" textAnchor="middle" fontSize="10" fill={ACCENT_PRUSSIAN}>变旋光</text>
          {/* beta */}
          <g transform="translate(245,28)">
            <polygon points="35,95 65,65 135,65 160,95 130,122 60,122" fill="none" stroke={STROKE_INK} strokeWidth="2.2" />
            <polygon points="35,95 60,122 130,122 160,95 128,118 62,118" fill={STROKE_INK} opacity="0.25" />
            <rect x="126" y="57" width="18" height="16" fill="#FCFBF7" />
            <text x="135" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_TERRACOTTA}>O</text>
            {/* C5 CH2OH */}
            <line x1="65" y1="65" x2="65" y2="34" stroke={STROKE_INK} strokeWidth="1.8" />
            <text x="65" y="26" textAnchor="middle" fontSize="11" fontWeight="600" fill={STROKE_INK}>CH₂OH</text>
            {/* C1 beta OH up */}
            <line x1="160" y1="95" x2="160" y2="56" stroke={ACCENT_FOREST} strokeWidth="2.2" />
            <text x="160" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACCENT_FOREST}>OH (上, β)</text>
            <text x="98" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill={STROKE_INK}>β-D-吡喃葡萄糖 (64%)</text>
          </g>
        </svg>
      );

    case 'sn-polar-cx-attack':
      return (
        <svg viewBox="0 0 380 150" className="w-full max-w-[380px] h-auto" role="img" aria-label={label ?? '极性 C-X 键亲核进攻示意图'}>
          <text x="36" y="79" fontSize="15" fontWeight="700" fill={ACCENT_PRUSSIAN}>Nu⁻:</text>
          <path d="M 80 74 Q 120 48 156 68" fill="none" stroke={ACCENT_PRUSSIAN} strokeWidth="2" strokeDasharray="4 3" />
          <polygon points="154,61 163,70 150,72" fill={ACCENT_PRUSSIAN} />
          <text x="172" y="79" fontSize="15" fontWeight="700" fill={STROKE_INK}>R—CH₂</text>
          <text x="206" y="54" fontSize="12" fontWeight="700" fill={ACCENT_TERRACOTTA}>δ+</text>
          <line x1="236" y1="74" x2="278" y2="74" stroke={STROKE_INK} strokeWidth="2.2" />
          <text x="286" y="79" fontSize="15" fontWeight="700" fill={ACCENT_TERRACOTTA}>X</text>
          <text x="284" y="54" fontSize="12" fontWeight="700" fill={ACCENT_PRUSSIAN}>δ−</text>
          <path d="M 258 70 Q 272 52 290 62" fill="none" stroke={ACCENT_TERRACOTTA} strokeWidth="1.8" />
          <text x="190" y="122" textAnchor="middle" fontSize="12" fill={ACCENT_FOREST} fontWeight="600">亲核试剂进攻带 δ+ 的 α-C，卤素带一对电子离去 (SN)</text>
        </svg>
      );

    case 'benzene-electrophilic-resonance':
      return (
        <svg viewBox="0 0 420 175" className="w-full max-w-[420px] h-auto" role="img" aria-label={label ?? '苯环亲电取代反应 σ-络合物机理'}>
          {/* 苯环 */}
          <g transform="translate(55,75)">
            <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" stroke={STROKE_INK} strokeWidth="2" />
            <circle cx="0" cy="0" r="17" fill="none" stroke={STROKE_INK} strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="48" y="4" fontSize="14" fontWeight="700" fill={ACCENT_PRUSSIAN}>+ E⁺</text>
          </g>
          {/* 箭头 */}
          <line x1="142" y1="75" x2="184" y2="75" stroke={STROKE_INK} strokeWidth="1.8" />
          <polygon points="180,70 190,75 180,80" fill={STROKE_INK} />
          <text x="164" y="65" textAnchor="middle" fontSize="10" fill={ACCENT_TERRACOTTA}>慢 (决速)</text>
          {/* sigma 络合物 */}
          <g transform="translate(238,75)">
            <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" stroke={STROKE_INK} strokeWidth="2" />
            <path d="M -16 -10 A 18 18 0 1 0 16 -10" fill="none" stroke={ACCENT_TERRACOTTA} strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="6" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_TERRACOTTA}>+</text>
            <line x1="0" y1="-32" x2="-16" y2="-50" stroke={STROKE_INK} strokeWidth="1.8" />
            <line x1="0" y1="-32" x2="16" y2="-50" stroke={ACCENT_PRUSSIAN} strokeWidth="1.8" />
            <text x="-22" y="-54" fontSize="11" fontWeight="700" fill={STROKE_INK}>H</text>
            <text x="18" y="-54" fontSize="11" fontWeight="700" fill={ACCENT_PRUSSIAN}>E</text>
            <text x="0" y="54" textAnchor="middle" fontSize="11" fontWeight="600" fill={ACCENT_TERRACOTTA}>σ-络合物（碳正离子）</text>
          </g>
          {/* 箭头2 */}
          <line x1="286" y1="75" x2="324" y2="75" stroke={STROKE_INK} strokeWidth="1.8" />
          <polygon points="320,70 330,75 320,80" fill={STROKE_INK} />
          <text x="305" y="65" textAnchor="middle" fontSize="10" fill={ACCENT_FOREST}>快 (-H⁺)</text>
          {/* 产物 */}
          <g transform="translate(368,75)">
            <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" fill="none" stroke={STROKE_INK} strokeWidth="2" />
            <circle cx="0" cy="0" r="17" fill="none" stroke={STROKE_INK} strokeWidth="1.5" />
            <line x1="0" y1="-32" x2="0" y2="-54" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
            <text x="0" y="-59" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_PRUSSIAN}>E</text>
            <text x="0" y="54" textAnchor="middle" fontSize="11" fontWeight="600" fill={ACCENT_FOREST}>恢复芳香性</text>
          </g>
        </svg>
      );

    case 'peptide-bond-plane':
      return (
        <svg viewBox="0 0 400 170" className="w-full max-w-[400px] h-auto" role="img" aria-label={label ?? '肽键平面（6原子共面与反式构型）'}>
          <polygon points="85,32 315,32 290,130 60,130" fill="rgba(30,78,121,0.06)" stroke={ACCENT_PRUSSIAN} strokeWidth="1.5" strokeDasharray="5 3" />
          {/* 骨架 */}
          <text x="92" y="96" fontSize="13" fontWeight="700" fill={STROKE_INK}>Cα₁</text>
          <line x1="122" y1="90" x2="162" y2="78" stroke={STROKE_INK} strokeWidth="2" />
          <text x="166" y="83" fontSize="14" fontWeight="700" fill={STROKE_INK}>C</text>
          {/* C=O */}
          <line x1="170" y1="67" x2="170" y2="44" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          <line x1="175" y1="67" x2="175" y2="44" stroke={ACCENT_TERRACOTTA} strokeWidth="2" />
          <text x="172" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_TERRACOTTA}>O</text>
          {/* C-N 部分双键 */}
          <line x1="181" y1="78" x2="225" y2="90" stroke={ACCENT_FOREST} strokeWidth="2.4" />
          <line x1="183" y1="83" x2="223" y2="94" stroke={ACCENT_FOREST} strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="229" y="95" fontSize="14" fontWeight="700" fill={ACCENT_FOREST}>N</text>
          {/* N-H */}
          <line x1="234" y1="100" x2="234" y2="120" stroke={ACCENT_PRUSSIAN} strokeWidth="2" />
          <text x="234" y="133" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_PRUSSIAN}>H</text>
          {/* N-Cα2 */}
          <line x1="244" y1="88" x2="278" y2="76" stroke={STROKE_INK} strokeWidth="2" />
          <text x="282" y="80" fontSize="13" fontWeight="700" fill={STROKE_INK}>Cα₂</text>
          <text x="200" y="156" textAnchor="middle" fontSize="12" fontWeight="600" fill={ACCENT_FOREST}>肽单元 6 原子共平面；C—N 具部分双键性质（通常呈反式）</text>
        </svg>
      );

    default:
      return (
        <div className="px-4 py-6 rounded border border-hairline bg-sand/50 text-xs text-graphite text-center">
          图示组件 [{componentId}] {label ? `— ${label}` : ''}
        </div>
      );
  }
};
