const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const UserDataDir = require('puppeteer-extra-plugin-user-data-dir');

puppeteer.use(StealthPlugin());
puppeteer.use(UserDataDir({ path: `/tmp/session_${targetLocation}` }));

const browser = await puppeteer.launch({
  args: [
    `--proxy-server=http://${proxyUser}:${proxyPass}@${proxyIp}:${proxyPort}`,
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-accelerated-2d-canvas',
    '--no-first-run',
    '--no-zygote'
  ],
  headless: true
});
