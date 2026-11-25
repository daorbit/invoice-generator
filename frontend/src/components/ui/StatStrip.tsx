import { Bricks } from '@/components/ui/skeleton/Bricks';
import type { BrickRow } from '@/lib/brickRows';
import classes from './StatStrip.module.css';

export interface StatCell {
  label: string;
  value: string;
  hint?: string;
  tone?: 'money' | 'warn';
}

interface Props {
  cells: StatCell[] | null;
  placeholders?: NonNullable<BrickRow['cols']>;
}

export function StatStrip({ cells, placeholders = 4 }: Props) {
  if (!cells) {
    return (
      <div className={classes.loading}>
        <Bricks rows={[{ height: 88, cols: placeholders }]} label="Loading totals" />
      </div>
    );
  }

  return (
    <div className={classes.strip} data-count={cells.length}>
      {cells.map((cell) => (
        <div key={cell.label} className={classes.cell}>
          <span className={classes.label}>{cell.label}</span>
          <span className={classes.value} data-tone={cell.tone}>
            {cell.value}
          </span>
          {cell.hint && <span className={classes.hint}>{cell.hint}</span>}
        </div>
      ))}
    </div>
  );
}
