const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 1080 });
  await page.goto('https://dripproject.co/', { waitUntil: 'networkidle2' });
  
  // Wait a bit to ensure animations/images load
  await new Promise(r => setTimeout(r, 3000));
  
  // Scroll down slightly to ensure categories are in view if they aren't at the top
  await page.evaluate(() => window.scrollBy(0, 800));
  await new Promise(r => setTimeout(r, 1000));
  
  await page.screenshot({ path: '/home/akkhil/Github/Glint/drip_screenshot.png' });
  
  await browser.close();
})();
