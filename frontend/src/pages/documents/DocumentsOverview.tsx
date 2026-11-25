import { useState } from 'react';
import { Bricks } from '@/components/ui/skeleton/Bricks';
import { SplitMeter } from '@/components/ui/SplitMeter';
import { SegmentedTabs } from '@/components/ui/SegmentedTabs';
import type { DashboardStats, DocumentKind } from '@/types/document';
import type { BrickRow } from '@/lib/brickRows';
import { overviewFor } from './overviewFigures';
import { conversionNote } from './conversionNote';
import classes from './DocumentsOverview.module.css';

interface Props {
  kind: DocumentKind;
  stats: DashboardStats | null;
}

const LOADING_ROWS: BrickRow[] = [{ height: 170, split: 'lead' }];

function OverviewSkeleton() {
  return (
    <div className={classes.loading}>
      <Bricks rows={LOADING_ROWS} label="Loading totals" />
    </div>
  );
}

export function DocumentsOverview({ kind, stats }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  if (!stats) return <OverviewSkeleton />;

  const currency = selected && stats.byCurrency[selected] ? selected : stats.currency;
  const converted = stats.converted?.[currency];
  const model = overviewFor(kind, converted?.stats ?? stats.byCurrency[currency] ?? stats);
  const note = kind === 'invoice' && converted ? conversionNote(converted) : '';
  const caption = note ? `${model.caption} · ${note}` : model.caption;
  const hasMultipleCurrencies = kind === 'invoice' && stats.currencies.length > 1;

  return (
    <section className={classes.root} aria-label={model.eyebrow}>
      <div className={classes.primary}>
        <div className={classes.headerRow}>
          <span className={classes.eyebrow}>{model.eyebrow}</span>
          {hasMultipleCurrencies && (
            <SegmentedTabs
              value={currency}
              onChange={setSelected}
              ariaLabel="Currency"
              size="sm"
              data={stats.currencies.map((code) => ({ value: code, label: code }))}
            />
          )}
        </div>
        <span className={classes.headline} title={model.headlineFull}>
          {model.headline}
        </span>
        <span className={classes.caption}>{caption}</span>
        <div className={classes.meter}>
          <SplitMeter segments={model.segments} ariaLabel={model.meterLabel} />
        </div>
      </div>
      <div className={classes.aside}>
        {model.figures.map((figure) => (
          <div key={figure.label} className={classes.figure}>
            <span className={classes.eyebrow}>{figure.label}</span>
            <span className={classes.figureValue} data-tone={figure.tone}>
              {figure.value}
            </span>
            <span className={classes.caption}>{figure.hint}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
