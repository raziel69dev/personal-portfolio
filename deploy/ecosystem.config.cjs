module.exports = {
  apps: [{
    name: "personal-portfolio",
    cwd: "/opt/personal-portfolio",
    script: "node_modules/next/dist/bin/next",
    args: "start -p 3200 -H 127.0.0.1",
    instances: 1,
    exec_mode: "fork",
    autorestart: true,
    max_memory_restart: "500M",
    env: { NODE_ENV: "production" }
  }]
};