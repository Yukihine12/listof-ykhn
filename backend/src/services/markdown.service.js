import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parseApps } from '../utils/markdown.parser.js';

const file = process.env.DATA_FILE || fileURLToPath(new URL('../../data/listweb.md', import.meta.url));

// Read on every request so edits show up on refresh.
export const getApps = async () => parseApps(await readFile(file, 'utf8'));
