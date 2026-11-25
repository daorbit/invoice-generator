import { Brick } from '@/components/ui/skeleton/Bricks';
import classes from './DocumentSheetSkeleton.module.css';

const SHEET_WIDTH = 794;

export function DocumentSheetSkeleton() {
  return (
    <div role="status" aria-busy aria-label="Loading document">
      <Brick height="auto" width={SHEET_WIDTH} className={classes.sheet} />
    </div>
  );
}
