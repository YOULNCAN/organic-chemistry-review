import React from 'react';
import type { StructureAsset } from '../../types/chemistry';
import { ChemFormula } from './ChemFormula';
import { MechanismSvgGallery } from './MechanismSvgGallery';
import { SmilesCanvas } from './SmilesCanvas';

export interface StructureRendererProps {
  readonly asset: StructureAsset;
  readonly compact?: boolean;
  readonly showCaption?: boolean;
}

export const StructureRenderer: React.FC<Readonly<StructureRendererProps>> = ({
  asset,
  compact = false,
  showCaption = true,
}) => {
  if (asset.kind === 'smiles') {
    return (
      <figure className="flex w-full min-w-[165px] max-w-[280px] flex-col items-center justify-between rounded-md border border-hairline bg-ivory p-3 shadow-paper">
        <div className="flex min-h-[96px] w-full items-center justify-center overflow-visible">
          <SmilesCanvas
            smiles={asset.smiles}
            label={asset.label}
            width={compact ? 190 : 250}
            height={compact ? 115 : 145}
            compact={compact}
          />
        </div>
        <figcaption className="mt-1.5 text-center">
          <div className="text-xs font-medium text-ink">{asset.label}</div>
          {asset.formula && (
            <div className="mt-0.5 font-mono text-[11px] text-graphite">
              <ChemFormula text={asset.formula} />
            </div>
          )}
          {showCaption && asset.caption && (
            <div className="mt-0.5 text-[11px] text-graphite/90">{asset.caption}</div>
          )}
        </figcaption>
      </figure>
    );
  }

  if (asset.kind === 'svgComponent') {
    return (
      <figure className="flex flex-col items-center rounded-md border border-hairline bg-ivory p-3 shadow-paper">
        <MechanismSvgGallery componentId={asset.componentId} label={asset.label} />
        <figcaption className="mt-2 text-center">
          <div className="text-xs font-medium text-ink">{asset.label}</div>
          {showCaption && asset.caption && (
            <div className="mt-0.5 text-[11px] text-graphite">{asset.caption}</div>
          )}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="flex flex-col items-center rounded-md border border-hairline bg-ivory p-2.5 shadow-paper">
      <img
        src={asset.src}
        alt={asset.alt}
        className="max-h-56 w-auto rounded object-contain"
        loading="lazy"
      />
      <figcaption className="mt-1.5 text-center text-xs text-graphite">
        <span>{asset.caption ?? asset.alt}</span>
        <span className="ml-1.5 font-mono text-[10px] text-prussian">P.{asset.sourcePage}</span>
      </figcaption>
    </figure>
  );
};
