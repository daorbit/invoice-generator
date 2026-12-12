import { Invoice } from '../models/invoice.model.js';
import { BusinessProfile, DEFAULT_PROFILE } from '../models/business-profile.model.js';

const MAX_ROWS = 5000;
const MAX_RANGE_MS = 400 * 24 * 60 * 60 * 1000;

export interface ClientRevenueRow {
  email: string;
  currency: string;
  total: number;
  count: number;
}

function parseDate(value: unknown): Date | null {
  const date = new Date(String(value ?? ''));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function revenueRange(since: unknown, until: unknown): { since: Date; until: Date } | null {
  const from = parseDate(since);
  const to = parseDate(until);
  if (!from || !to || from >= to || to.getTime() - from.getTime() > MAX_RANGE_MS) return null;
  return { since: from, until: to };
}

export async function paidRevenueByClient(workspaceId: string, since: Date, until: Date) {
  const [rows, profile] = await Promise.all([
    Invoice.aggregate<{ _id: { email: string; currency: string }; total: number; count: number }>([
      {
        $match: {
          workspaceId,
          status: 'paid',
          paidAt: { $gte: since, $lt: until },
          source: { $exists: false },
        },
      },
      {
        $group: {
          _id: { email: { $toLower: { $trim: { input: { $ifNull: ['$billTo.email', ''] } } } }, currency: '$currency' },
          total: { $sum: '$total' },
          count: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
      { $limit: MAX_ROWS },
    ]),
    BusinessProfile.findOne({ workspaceId }).select('currency').lean<{ currency?: string }>(),
  ]);

  return {
    homeCurrency: profile?.currency || DEFAULT_PROFILE.currency,
    rows: rows.map<ClientRevenueRow>((row) => ({
      email: row._id.email,
      currency: row._id.currency || DEFAULT_PROFILE.currency,
      total: row.total,
      count: row.count,
    })),
  };
}
