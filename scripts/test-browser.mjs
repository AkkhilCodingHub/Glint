import puppeteer from 'puppeteer';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\Akkhil\\.gemini\\antigravity\\brain\\606a8c8f-3837-4d4b-bcea-691fb959205a';

async function runBrowserTests() {
  console.log('🚀 Launching Google Chrome via Puppeteer...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const pagesToTest = [
    { name: 'Homepage', url: 'http://localhost:3000', file: 'audit_home.png' },
    { name: 'Movie Page', url: 'http://localhost:3000/movie', file: 'audit_movie.png' },
    { name: 'Shop Catalog', url: 'http://localhost:3000/shop', file: 'audit_shop.png' },
    { name: 'Product Details', url: 'http://localhost:3000/product/1', file: 'audit_product.png' },
    { name: 'Members Club', url: 'http://localhost:3000/members', file: 'audit_members.png' },
    { name: 'About Page', url: 'http://localhost:3000/about', file: 'audit_about.png' },
    { name: 'Checkout Page', url: 'http://localhost:3000/checkout', file: 'audit_checkout.png' },
    { name: 'Admin Settings & Media', url: 'http://localhost:3000/admin/settings', file: 'audit_admin_settings.png' },
    { name: 'Admin Members', url: 'http://localhost:3000/admin/members', file: 'audit_admin_members.png' },
    { name: 'Admin Products', url: 'http://localhost:3000/admin/products', file: 'audit_admin_products.png' }
  ];

  const testResults = [];

  for (const item of pagesToTest) {
    try {
      console.log(`📸 Testing & Capturing [${item.name}]: ${item.url}`);
      await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await new Promise(r => setTimeout(r, 2000));

      // Scroll smoothly down to trigger lazy load
      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight / 2);
        await new Promise(r => setTimeout(r, 400));
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise(r => setTimeout(r, 400));
        window.scrollTo(0, 0);
      });
      await new Promise(r => setTimeout(r, 1000));

      const screenshotPath = path.join(ARTIFACT_DIR, item.file);
      await page.screenshot({ path: screenshotPath });
      const title = await page.title();

      // Check broken images: any img with broken source or zero naturalWidth when loaded
      const brokenImages = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('img'));
        return imgs
          .filter(img => !img.src || img.src.includes('undefined') || (img.complete && img.naturalWidth === 0))
          .map(img => img.src);
      });

      // Check horizontal overflow
      const horizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });

      testResults.push({
        name: item.name,
        url: item.url,
        title,
        status: 'PASS',
        screenshot: screenshotPath,
        brokenImagesCount: brokenImages.length,
        brokenImages,
        horizontalOverflow
      });
    } catch (err) {
      console.error(`❌ Error testing ${item.name}:`, err.message);
      testResults.push({ name: item.name, url: item.url, status: 'FAIL', error: err.message });
    }
  }

  await browser.close();

  console.log('\n========================================');
  console.log('✅ CHROME AUTOMATION TEST SUITE SUMMARY:');
  console.log('========================================');
  console.log(JSON.stringify(testResults, null, 2));
}

runBrowserTests();
