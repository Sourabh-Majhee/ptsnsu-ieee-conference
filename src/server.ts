import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import {
  createInquiry,
  createRegistration,
  createSubmission,
  getAnnouncements,
  getCommittees,
  getConferenceOverview,
  getDates,
  getDownloads,
  getFaqs,
  getFees,
  getRegistrationById,
  getSchedule,
  getSpeakers,
  getSponsors,
  getSubmissionById,
  getTracks,
  isExternalApiConfigured,
} from './server-api/repository';
import {
  validateInquiry,
  validateRegistration,
  validateSubmission,
} from './app/shared/validation';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({limit: '256kb'}));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    mode: isExternalApiConfigured() ? 'external-proxy' : 'unconnected',
  });
});

app.get('/api/conference', async (_req, res) => {
  try {
    const overview = await getConferenceOverview();
    res.json(overview);
  } catch {
    res.status(500).json({error: 'Unable to load conference overview.'});
  }
});

app.get('/api/tracks', async (_req, res) => {
  res.json(await getTracks());
});

app.get('/api/dates', async (_req, res) => {
  res.json(await getDates());
});

app.get('/api/speakers', async (_req, res) => {
  res.json(await getSpeakers());
});

app.get('/api/committees', async (_req, res) => {
  res.json(await getCommittees());
});

app.get('/api/schedule', async (_req, res) => {
  res.json(await getSchedule());
});

app.get('/api/fees', async (_req, res) => {
  res.json(await getFees());
});

app.get('/api/announcements', async (_req, res) => {
  res.json(await getAnnouncements());
});

app.get('/api/sponsors', async (_req, res) => {
  res.json(await getSponsors());
});

app.get('/api/downloads', async (_req, res) => {
  res.json(await getDownloads());
});

app.get('/api/faqs', async (_req, res) => {
  res.json(await getFaqs());
});

app.get('/api/submissions/:paperId', async (req, res) => {
  const paperId = String(req.params['paperId'] ?? '');
  const record = await getSubmissionById(paperId);
  if (!record) {
    res.status(404).json({error: 'No submission record found for that Paper ID.'});
    return;
  }
  res.json(record);
});

app.post('/api/submissions', async (req, res) => {
  const result = validateSubmission(req.body);
  if (!result.valid || !result.value) {
    res.status(400).json({error: 'Validation failed.', errors: result.errors});
    return;
  }
  try {
    const record = await createSubmission(result.value);
    res.status(201).json(record);
  } catch {
    res.status(500).json({error: 'Unable to save manuscript submission.'});
  }
});

app.get('/api/registrations/:refId', async (req, res) => {
  const refId = String(req.params['refId'] ?? '');
  const record = await getRegistrationById(refId);
  if (!record) {
    res.status(404).json({error: 'No registration record found for that Reference ID.'});
    return;
  }
  res.json(record);
});

app.post('/api/registrations', async (req, res) => {
  const result = validateRegistration(req.body);
  if (!result.valid || !result.value) {
    res.status(400).json({error: 'Validation failed.', errors: result.errors});
    return;
  }
  try {
    const record = await createRegistration(result.value);
    res.status(201).json(record);
  } catch {
    res.status(500).json({error: 'Unable to save attendee registration.'});
  }
});

app.post('/api/inquiries', async (req, res) => {
  const result = validateInquiry(req.body);
  if (!result.valid || !result.value) {
    res.status(400).json({error: 'Validation failed.', errors: result.errors});
    return;
  }
  try {
    const record = await createInquiry(result.value);
    res.status(201).json(record);
  } catch {
    res.status(500).json({error: 'Unable to submit inquiry.'});
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({error: 'API endpoint not found.'});
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

export const reqHandler = createNodeRequestHandler(app);
