module.exports = {
  apps: [{
    name: 'news-app',
    script: 'npm',
    args: 'start',
    cwd: '/home/user/webapp',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    watch: false,
    instances: 1,
    exec_mode: 'fork',
    autorestart: true,
    max_memory_restart: '500M'
  }]
};