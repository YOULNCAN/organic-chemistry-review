import React, { useEffect, useId, useRef, useState } from 'react';
import SmilesDrawer from 'smiles-drawer';

export interface SmilesCanvasProps {
  readonly smiles: string;
  readonly label?: string;
  readonly width?: number;
  readonly height?: number;
  readonly compact?: boolean;
}

const PAPER_LAB_THEME = {
  C: '#1E2421',
  O: '#B84A39',
  N: '#1E4E79',
  F: '#1B4D3E',
  CL: '#1B4D3E',
  BR: '#B84A39',
  I: '#535C56',
  S: '#B47B2B',
  P: '#B47B2B',
  B: '#535C56',
  SI: '#535C56',
  H: '#1E2421',
  BACKGROUND: 'transparent',
};

export const SmilesCanvas: React.FC<Readonly<SmilesCanvasProps>> = ({
  smiles,
  label,
  width = 240,
  height = 140,
  compact = false,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/:/g, '');
  const [parseError, setParseError] = useState<string | null>(null);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;

    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }

    if (smiles === 'C') {
      setParseError(null);
      el.setAttribute('viewBox', '0 0 140 80');
      el.removeAttribute('style');
      const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      txt.setAttribute('x', '70');
      txt.setAttribute('y', '48');
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('font-size', '22');
      txt.setAttribute('font-weight', '600');
      txt.setAttribute('fill', '#1E2421');
      txt.setAttribute('font-family', 'PingFang SC, Microsoft YaHei UI, sans-serif');
      txt.textContent = 'CH₄';
      el.appendChild(txt);
      return;
    }

    try {
      const drawer = new SmilesDrawer.SvgDrawer({
        width,
        height,
        bondThickness: compact ? 1.5 : 1.75,
        bondLength: compact ? 18 : 22,
        shortBondLength: 0.85,
        bondSpacing: 4.5,
        atomVisualization: 'default',
        isomeric: true,
        debug: false,
        terminalCarbons: true,
        explicitHydrogens: false,
        overlapSensitivity: 0.42,
        overlapResolutionIterations: 2,
        compactDrawing: false,
        fontFamily: 'PingFang SC, Microsoft YaHei UI, sans-serif',
        fontSizeLarge: compact ? 10 : 12,
        fontSizeSmall: compact ? 7 : 8.5,
        padding: compact ? 20 : 26,
        themes: {
          paperLab: PAPER_LAB_THEME,
        },
      });

      SmilesDrawer.parse(
        smiles,
        (tree) => {
          setParseError(null);
          drawer.draw(tree, el, 'paperLab');
          el.removeAttribute('style');
          try {
            const bbox = el.getBBox();
            if (bbox.width > 0 && bbox.height > 0) {
              const pad = compact ? 14 : 18;
              const minW = compact ? 95 : 120;
              const minH = compact ? 60 : 75;
              const vbW = Math.max(bbox.width + pad * 2, minW);
              const vbH = Math.max(bbox.height + pad * 2, minH);
              const vbX = bbox.x - (vbW - bbox.width) / 2;
              const vbY = bbox.y - (vbH - bbox.height) / 2;
              el.setAttribute('viewBox', `${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`);
            } else {
              el.setAttribute('viewBox', `0 0 ${width} ${height}`);
            }
          } catch {
            el.setAttribute('viewBox', `0 0 ${width} ${height}`);
          }
        },
        (err) => {
          setParseError(err?.message ?? 'SMILES 解析失败');
        },
      );
    } catch (err) {
      setParseError(err instanceof Error ? err.message : '结构渲染异常');
    }
  }, [smiles, width, height, compact]);

  if (parseError) {
    return (
      <div className="rounded border border-terracotta/40 bg-terracotta/5 px-3 py-2 text-xs text-terracotta">
        结构式暂不可绘制 ({smiles}): {parseError}
      </div>
    );
  }

  return (
    <svg
      ref={svgRef}
      id={`smiles-${uid}`}
      role="img"
      aria-label={label ?? smiles}
      className="mx-auto block w-full max-w-[240px] h-auto select-none overflow-visible"
      style={{ maxHeight: `${height}px`, minHeight: `${compact ? 72 : 90}px` }}
    />
  );
};
