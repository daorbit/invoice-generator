import { Router } from 'express';
import { env } from '../config/env.js';
import { asyncHandler } from '../middleware/async-handler.js';
import { requireBearerSecret } from '../middleware/require-bearer-secret.js';
import { formsInternalRouter } from './forms-internal.route.js';
import { purgeWorkspace } from '../services/workspace-purge.service.js';
import { paidRevenueByClient, revenueRange } from '../services/revenue-clients.service.js';

export const internalRouter = Router();

internalRouter.use('/forms', formsInternalRouter);

internalRouter.use(requireBearerSecret(() => env.invoiceServiceSecret, 'INVOICE_SERVICE_SECRET'));

internalRouter.delete(
  '/workspaces/:workspaceId',
  asyncHandler(async (req, res) => {
    const result = await purgeWorkspace(String(req.params.workspaceId));
    res.json({ ok: true, ...result });
  })
);

internalRouter.get(
  '/workspaces/:workspaceId/revenue/clients',
  asyncHandler(async (req, res) => {
    const range = revenueRange(req.query.since, req.query.until);
    if (!range) return res.status(400).json({ error: 'since and until must be a valid range' });
    res.json(await paidRevenueByClient(String(req.params.workspaceId), range.since, range.until));
  })
);
