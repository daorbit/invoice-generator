import { DocumentSheetSkeleton } from '@/components/preview/DocumentSheetSkeleton';
import { Bricks } from '@/components/ui/skeleton/Bricks';
import type { BrickRow } from '@/lib/brickRows';
import canvas from './PreviewCanvas.module.css';
import classes from '../DocumentEditorPage.module.css';

const STEP_ROWS: BrickRow[] = [{ height: 170 }, { height: 210 }, { height: 170 }, { height: 120 }, { height: 140 }];

export function EditorSkeleton() {
  return (
    <div className={classes.workspace}>
      <div className={classes.steps}>
        <Bricks rows={STEP_ROWS} label="Loading document" />
      </div>
      <section className={canvas.canvas} aria-hidden>
        <div className={canvas.scroll}>
          <DocumentSheetSkeleton />
        </div>
      </section>
    </div>
  );
}
