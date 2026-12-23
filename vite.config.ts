import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const SEO_ROUTES = [
  {path: '/', priority: '1.0'},
  {path: '/about', priority: '0.9'},
  {path: '/public-service', priority: '0.9'},
  {path: '/enterprise', priority: '0.9'},
  {path: '/governance', priority: '0.8'},
  {path: '/recognition', priority: '0.8'},
  {path: '/publications', priority: '0.8'},
  {path: '/community', priority: '0.8'},
  {path: '/news', priority: '0.9'},
  {path: '/contact', priority: '0.8'},
  {path: '/Adetoyi_Olabode_Executive_CV.pdf', priority: '0.7'},
];

function resolveSiteUrl(): string {
  const candidate =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    process.env.APP_URL ||
    '';

  if (!candidate || candidate === 'MY_APP_URL') {
    return '';
  }

  return candidate.trim().replace(/\/+$/, '');
}

export default defineConfig(() => {
  const siteUrl = resolveSiteUrl();
  const googleSiteVerification = (process.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Injects absolute canonical/OG URLs, optional Google Search Console verification tag,
      // and generates absolute-URL robots.txt & sitemap.xml in dist/ during production builds
      // (automatically picks up VERCEL_PROJECT_PRODUCTION_URL / VITE_SITE_URL on Vercel).
      {
        name: 'seo-production-urls',
        apply: 'build',
        transformIndexHtml(html: string): string {
          let out = html;

          if (siteUrl) {
            out = out
              .replaceAll(
                'content="/images/og-adetoyi-olabode.jpg"',
                `content="${siteUrl}/images/og-adetoyi-olabode.jpg"`,
              )
              .replace(
                '"image": "/images/hero/adetoyi-hero-1080.jpg"',
                `"url": "${siteUrl}/",\n            "image": "${siteUrl}/images/hero/adetoyi-hero-1080.jpg"`,
              )
              .replace(
                '"@id": "#website",',
                `"@id": "${siteUrl}/#website",\n            "url": "${siteUrl}/",`,
              )
              .replace(
                '"@id": "#profilepage",',
                `"@id": "${siteUrl}/#profilepage",\n            "url": "${siteUrl}/",`,
              )
              .replaceAll('"@id": "#website"', `"@id": "${siteUrl}/#website"`)
              .replaceAll('"@id": "#profilepage"', `"@id": "${siteUrl}/#profilepage"`)
              .replaceAll('"@id": "#person"', `"@id": "${siteUrl}/#person"`);

            const headExtras = [
              `    <link rel="canonical" href="${siteUrl}/" />`,
              `    <meta property="og:url" content="${siteUrl}/" />`,
            ];
            if (googleSiteVerification) {
              headExtras.push(
                `    <meta name="google-site-verification" content="${googleSiteVerification}" />`,
              );
            }
            out = out.replace('</head>', `${headExtras.join('\n')}\n  </head>`);
          } else if (googleSiteVerification) {
            out = out.replace(
              '</head>',
              `    <meta name="google-site-verification" content="${googleSiteVerification}" />\n  </head>`,
            );
          }

          return out;
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir) || !siteUrl) return;

          const today = new Date().toISOString().slice(0, 10);
          const urlEntries = SEO_ROUTES.map(
            (route) =>
              `  <url>\n    <loc>${siteUrl}${route.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`,
          ).join('\n');

          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
          const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
          fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf8');
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
