const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");
const fs = require("fs");

puppeteer.use(StealthPlugin());

function randomDelay(min = 1000, max = 3000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    userDataDir: "./user-data",
    args: ["--start-maximized"]
  });

  const page = await browser.newPage();

  await page.goto("https://www.google.com", {
    waitUntil: "domcontentloaded"
  });

  await wait(randomDelay());

  // Click Gmail using stable selector
  await page.waitForSelector('a[href*="mail.google.com"]', { visible: true });
  await page.click('a[href*="mail.google.com"]');

  console.log("Clicked Gmail");

  await wait(randomDelay(2000, 4000));

  await page.goBack({ waitUntil: "domcontentloaded" });

  console.log("Returned to Google");

  await wait(randomDelay());

  await page.waitForSelector('textarea[name="q"]', { visible: true });

  await page.type('textarea[name="q"]', "indian dresses", {
    delay: 120
  });

  await wait(randomDelay());

  await page.keyboard.press("Enter");

  await page.waitForNavigation({ waitUntil: "domcontentloaded" });

  const html = await page.content();
  
  // Save to file
  fs.writeFileSync("output.html", html, "utf-8");

  console.log("HTML saved to output.html");

//   await browser.close();

  console.log("Search completed. Browser Close.");

})();