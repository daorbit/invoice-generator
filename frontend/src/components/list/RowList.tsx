import type { ReactNode } from 'react';
import { Pagination } from '@mantine/core';
import { Bricks } from '@/components/ui/skeleton/Bricks';
import { brickRows } from '@/lib/brickRows';
import classes from './RowList.module.css';

interface Props {
  loading: boolean;
  empty: boolean;
  total: number;
  page: number;
  pageSize: number;
  onPage: (page: number) => void;
  children: ReactNode;
}

const LOADING_ROWS = brickRows(5, 76);

export function RowList({ loading, empty, total, page, pageSize, onPage, children }: Props) {
  if (loading && empty) return <Bricks rows={LOADING_ROWS} />;

  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <>
      <div className={classes.rows} data-loading={loading || undefined}>
        {children}
      </div>

      {total > pageSize && (
        <div className={classes.footer}>
          <span className={classes.count}>
            {first}–{last} of {total}
          </span>
          <Pagination size="sm" radius="md" total={Math.ceil(total / pageSize)} value={page} onChange={onPage} />
        </div>
      )}
    </>
  );
}
