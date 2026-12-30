import matter from 'gray-matter';

const slug = (s) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const isWebUrl = (v) => {
  try { return ['http:', 'https:'].includes(new URL(v).protocol); } catch { return false; }
};
const isLogo = (v) => /^\/logos\/[\w-][\w.-]*\.(svg|png|jpe?g|webp)$/i.test(v) && !v.includes('..');

export function parseApps(source) {
  const apps = [];
  const ids = new Set();
  source.split(/^<!-- APP -->[ \t\r]*$/m).slice(1).forEach((chunk, i) => {
    try {
      const entry = chunk.trim();
      // Plain YAML only: gray-matter would execute a "---js" block.
      if (!/^---[ \t]*\r?\n/.test(entry)) throw new Error('missing frontmatter');
      const { data, content } = matter(entry, {});
      const { name, url, logo } = data;
      if (![name, url, logo].every((v) => typeof v === 'string' && v.trim())) throw new Error('name, url and logo are required');
      if (!isWebUrl(url)) throw new Error('url must be http or https');
      if (!isLogo(logo)) throw new Error('logo must look like /logos/file.svg');
      const base = slug(name) || `app-${i + 1}`;
      let id = base;
      for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
      ids.add(id);
      apps.push({ id, name: name.trim(), url, logo, notes: content.trim() });
    } catch (error) {
      console.warn(`Skipped entry ${i + 1}: ${error.message.split('\n')[0]}`);
    }
  });
  return apps;
}
