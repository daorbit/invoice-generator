import { BusinessProfile } from '../models/business-profile.model.js';
import { Invoice } from '../models/invoice.model.js';
import { Quotation } from '../models/quotation.model.js';
import { idRange } from '../lib/platform-range.js';

const CACHE_MS = 5 * 60 * 1000;
const cache = new Map<string, { at: number; value: Promise<unknown> }>();

async function compute(from: Date, to: Date) {
  const inRange = { _id: idRange(from, to) };
  const [profiles, workspaces, invoices, paidInvoices, quotations] = await Promise.all([
    BusinessProfile.estimatedDocumentCount(),
    Invoice.distinct('workspaceId'),
    Invoice.countDocuments(inRange),
    Invoice.countDocuments({ ...inRange, status: 'paid' }),
    Quotation.countDocuments(inRange),
  ]);
  return {
    from: from.toISOString(),
    to: to.toISOString(),
    users: null,
    paying: null,
    revenue: [],
    extra: [
      { key: 'workspaces', label: 'Workspaces that invoiced', value: workspaces.length },
      { key: 'profiles', label: 'Business profiles', value: profiles },
      { key: 'invoices', label: 'Invoices in period', value: invoices },
      { key: 'paidInvoices', label: 'Paid invoices in period', value: paidInvoices },
      { key: 'quotations', label: 'Quotations in period', value: quotations },
    ],
  };
}

export function platformMetrics(from: Date, to: Date) {
  const key = `${Math.floor(from.getTime() / 60_000)}:${Math.floor(to.getTime() / 60_000)}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.value;
  if (cache.size > 50) cache.clear();
  const value = compute(from, to);
  cache.set(key, { at: Date.now(), value });
  value.catch(() => cache.delete(key));
  return value;
}