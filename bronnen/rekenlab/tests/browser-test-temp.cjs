const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// Playwright gebruikt TMPDIR voor de tijdelijke profielen van beide engines.
module.exports = function useMemoryForBrowserProfiles() {
  if (process.platform !== 'linux' || process.env.TMPDIR) return;

  const tmpfs = 0x01021994;
  const sharedMemory = '/dev/shm';
  const minimumFreeBytes = 1024 ** 3;
  let directory;
  try {
    const current = fs.statfsSync(os.tmpdir());
    const available = fs.statfsSync(sharedMemory);
    // Kleine container-mounts bieden onvoldoende ruimte voor beide engines.
    if (current.type === tmpfs || available.type !== tmpfs ||
        available.bavail * available.bsize < minimumFreeBytes) return;
    directory = fs.mkdtempSync(path.join(sharedMemory, 'rekenlab-browser-'));
  } catch {
    return;
  }

  process.env.TMPDIR = directory;
  process.once('exit', () => fs.rmSync(directory, { recursive: true, force: true }));
};
