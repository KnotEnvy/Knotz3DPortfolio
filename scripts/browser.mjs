import { access } from 'node:fs/promises';
import { preview } from 'vite';

// Use the real preview configuration, including missing-page handling,
// on an ephemeral loopback port.
export async function serveBuild(base = '/') {
  await access('dist/index.html');
  const server = await preview({
    base,
    preview: { host: '127.0.0.1', port: 0 },
    logLevel: 'error',
  });
  return {
    origin: 'http://127.0.0.1:' + server.httpServer.address().port,
    close: () => server.close(),
  };
}

// Do not attach the headless browser to a desktop Wayland or X11 session.
export const env = { ...process.env };
if (process.platform === 'linux') {
  delete env.WAYLAND_DISPLAY;
  delete env.DISPLAY;
}

export const chromiumOptions = {
  env,
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
  args: [
    '--ozone-platform=headless',
    '--disable-gpu-compositing',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
};
