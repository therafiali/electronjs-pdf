const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Electron PDF Reader in development mode...');

// Start Vite dev server
const vite = spawn('npm', ['run', 'dev:renderer'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, NODE_ENV: 'development' }
});

// Wait a bit for Vite to start, then start Electron
setTimeout(() => {
  const electron = spawn('npm', ['run', 'dev:main'], {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, NODE_ENV: 'development' }
  });

  electron.on('close', (code) => {
    console.log('Electron process exited with code:', code);
    vite.kill();
    process.exit(code);
  });
}, 3000);

vite.on('close', (code) => {
  console.log('Vite process exited with code:', code);
  process.exit(code);
});

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down development servers...');
  vite.kill();
  process.exit(0);
});
