import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSite, getPage } from '../src/site.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const template = await readFile(resolve(root, 'index.html'), 'utf8');
const voidTags = new Set(['br', 'img']);
const attributeNames = { className: 'class', tabIndex: 'tabindex', strokeWidth: 'stroke-width', strokeLinecap: 'stroke-linecap', strokeLinejoin: 'stroke-linejoin', colorInterpolationFilters: 'color-interpolation-filters', fontSize: 'font-size', fetchPriority: 'fetchpriority' };

const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
function escape(value) {
  return String(value).replace(/[&<>"]/g, (character) => replacements[character]);
}

function html(tag, props, ...children) {

  const attributes = Object.entries(props ?? {})
    .filter(([name, value]) => name !== 'key' && value != null)
    .map(([name, value]) => ` ${attributeNames[name] ?? name}="${escape(value)}"`)
    .join('');
  const open = `<${tag}${attributes}>`;
  return voidTags.has(tag) ? open : `${open}${children.flat(Infinity).join('')}</${tag}>`;
}

function render(tag, props, ...children) {
  return { tag, props, children };
}

function serialize(node) {
  if (node == null) return '';
  if (Array.isArray(node)) return node.map(serialize).join('');
  if (typeof node !== 'object') return escape(node);
  const { tag, props, children } = node;
  if (typeof tag === 'function') return serialize(tag({ ...props, children }));
  return html(tag, props, ...children.map(serialize));
}

const Site = createSite(render);
const styles = '/src/style.css';
const modules = new Set(['/src/enhance.js', '/src/globe.js', '/src/land.js']);
const types = { '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif' };
const app = createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://127.0.0.1');
    const image = pathname.startsWith('/images/') && /^\/images\/[\w.-]+$/.test(pathname);
    if (pathname === styles || modules.has(pathname) || image) {
      const file = image ? resolve(root, 'public' + pathname) : resolve(root, '.' + pathname);
      if (image && !file.startsWith(resolve(root, 'public', 'images') + sep)) {
        response.writeHead(404).end();
        return;
      }
      const bytes = await readFile(file);
      const type = image ? types[pathname.slice(pathname.lastIndexOf('.'))] : modules.has(pathname) ? 'text/javascript; charset=utf-8' : 'text/css; charset=utf-8';
      response.writeHead(200, { 'Content-Type': type ?? 'application/octet-stream' }).end(bytes);
      return;
    }

    const page = getPage(pathname);
    const result = template
      .replace('</head>', `  <link rel="stylesheet" href="${styles}" />\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${serialize(render(Site, { page }))}</div>`)
      .replace(/<script type="module" src="\/src\/main.js"><\/script>/,
        '<script type="module">import { enhanceSite } from "/src/enhance.js"; enhanceSite();</script>');
    const output = page.path === '/' ? result :
      result.replace(/<title>.*?<\/title>/, () => `<title>${escape(page.label)} | Ambattur Ceragem</title>`);
    response.writeHead(page.id === 'missing' ? 404 : 200, { 'Content-Type': 'text/html; charset=utf-8' }).end(output);
  } catch (error) {
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});

const port = Number(process.argv[2] ?? 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Provide a preview port between 1 and 65535.');
}
app.listen(port, '127.0.0.1', () => {
  console.log(`Offline preview: http://127.0.0.1:${port}/`);
});
