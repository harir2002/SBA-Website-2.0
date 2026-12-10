const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const sourcePath = path.resolve(
  __dirname,
  '../../frontend/src/data/careers/jobs.js'
);

const syncScript = path.join(
  __dirname,
  'jobSyncService.js'
);

let watcher = null;
let timer = null;
let activeSync = null;
let queued = false;
let stopped = false;

function synchronizeJobs() {
  if (activeSync) return activeSync;

  activeSync = new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [syncScript],
      {
        cwd: path.resolve(__dirname, '..'),
        stdio: 'inherit',
        windowsHide: true
      }
    );

    child.once('error', reject);

    child.once('close', code => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(
          `Job synchronization exited with code ${code}`
        ));
      }
    });
  }).finally(() => {
    activeSync = null;
  });

  return activeSync;
}

async function processSourceChange() {
  if (stopped) return;

  if (activeSync) {
    queued = true;
    return;
  }

  try {
    console.log('Careers source change detected.');

    await synchronizeJobs();

    console.log('Automatic job synchronization successful.');

  } catch (error) {
    console.error(
      'Automatic job synchronization failed:',
      error.message
    );

    console.error(
      'Existing job catalogue retained. Review the source or conflict.'
    );

  } finally {
    if (queued && !stopped) {
      queued = false;
      scheduleSync();
    }
  }
}

function scheduleSync() {
  if (stopped) return;

  clearTimeout(timer);

  timer = setTimeout(() => {
    timer = null;
    void processSourceChange();
  }, 1000);
}

function startJobSourceWatcher() {
  if (watcher) return;

  stopped = false;

  watcher = fs.watch(
    path.dirname(sourcePath),
    (event, filename) => {
      if (!filename ||
          filename.toString() === path.basename(sourcePath)) {
        scheduleSync();
      }
    }
  );

  watcher.on('error', error => {
    console.error(
      'Job source watcher failed:',
      error.message
    );
  });

  console.log('Careers source watcher started.');
}

async function stopJobSourceWatcher() {
  stopped = true;
  queued = false;

  clearTimeout(timer);
  timer = null;

  if (watcher) {
    watcher.close();
    watcher = null;
  }

  if (activeSync) {
    try {
      await activeSync;
    } catch {
      // Synchronization failure is handled by its caller.
    }
  }
}

module.exports = {
  synchronizeJobs,
  startJobSourceWatcher,
  stopJobSourceWatcher
};