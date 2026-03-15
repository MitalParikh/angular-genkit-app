import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine, isMainModule } from '@angular/ssr/node';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';
import dotenv from 'dotenv';
import { smartSuggestionsFlow, initializeGenkit } from './src/genkit/index.js';
import { GroceryItem } from './src/app/models/grocery.types';
import  cors  from 'cors';
import { AngularAppEngine } from '@angular/ssr';

dotenv.config();
initializeGenkit();

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

// The Express app is exported so that it can be used by serverless Functions.
// export function app(): express.Express {
//   const server = express();
//   const serverDistFolder = dirname(fileURLToPath(import.meta.url));
//   const browserDistFolder = resolve(serverDistFolder, '../browser');
//   const indexHtml = join(serverDistFolder, 'index.server.html');

//   const commonEngine = new CommonEngine();

//   server.set('view engine', 'html');
//   server.set('views', browserDistFolder);

  const server = express();
  server.use(cors());
  const angularApp = new AngularAppEngine();

  // Example Express Rest API endpoints
  server.use(cors());
  server.use(express.json());
  server.post('/api/smart-suggestions', async (req, res) => {
    console.debug('Received request for smart grocery suggestions:', req.body);
    const { items } = req.body;
    if (!items || !Array.isArray(items)) {
      return res.status(400).send({ error: 'Missing or invalid "items" array' });
    }
    try {
      const response = await fetch('http://localhost:4002/api/internal/smart-suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items }),
      });
      const suggestions = await response.json();
      return res.json(suggestions);
    } catch (error) {
      console.error(error);
      return res.status(500).send({ error: 'Failed to get suggestions' });
    }
  });

  server.post('/api/internal/smart-suggestions', async (req, res) => {
    const { items } = req.body;
    const itemNames = (items as GroceryItem[]).map(item => item.name); 
    try {
      const result = await smartSuggestionsFlow({ items: itemNames });
      const suggestions = result.suggestions.map(suggestion => ({
        item: {
          id: Math.random().toString(36).substring(2), // Generate a random id
          name: suggestion.name,
          quantityUnit: suggestion.unit || 'pcs',
          category: suggestion.category,
          Description: '',
          createdAt: new Date(),
          updatedAt: new Date(),
          
        },
        priority: suggestion.priority,
        reason: suggestion.reason,
      }));
      return res.json(suggestions);
    } catch (error) {
      console.error(error);
      return res.status(500).send({ error: 'Failed to get suggestions' });
    }
  });
  // Serve static files from /browser
  server.use(express.static(browserDistFolder, {
    maxAge: '1y',
    index: 'index.html',
    redirect: false,
  }));

  // // All regular routes use the Angular engine
  server.use((req, res, next) => {
    console.debug(`Handling request for ${req.originalUrl} with Angular SSR engine...`);
    angularApp
      .handle(req.body, req.originalUrl)
      .then((response) => response ? res.send(response) : next())
      .catch((err: unknown) => next(err));
  });

//   return server;
// }


function run(): void {

  const port = process.env['PORT'] || 4002;

  // Start up the Node server
  // const server = app();
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

// Only run the server when this module is executed directly (not when imported by prerender workers)
// if (isMainModule(import.meta.url)) {
  run();
// }

