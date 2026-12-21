// Run after vite build. Embed bundled assets so the preview needs no web server.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const read = path => readFileSync('dist' + path, 'utf8');
function embed(path) {
  const extension = path.split('.').pop();
  const type = extension === 'svg' ? 'image/svg+xml' : extension.startsWith('woff') ? 'font/' + extension :
    'image/' + (extension === 'jpg' ? 'jpeg' : extension);
  return 'data:' + type + ';base64,' + readFileSync('dist' + path).toString('base64');
}

let script;
let html = read('/index.html')
  .replace('<html ', '<html data-standalone ')
  .replace(/<script [^>]*src="([^"]+)"[^>]*><\/script>/, (_, path) => {
    script = read(path).replaceAll('</script', '<\\/script');
    return '';
  })
  .replace(/<link rel="stylesheet" [^>]*href="([^"]+)"[^>]*>/, (_, path) =>
    '<style>' + read(path).replace(/\/assets\/[\w.-]+\.woff2?/g, embed) + '</style>');
if (!script) throw new Error('Missing Vite entry script');
html = html.replace('</body>', () => '<script type="module">' + script + '</script></body>');
for (const file of readdirSync('dist/images')) {
  const path = '/images/' + file;
  html = html.replaceAll(path, embed(path));
}
writeFileSync(process.argv[2] || 'dist/preview.html', html);
