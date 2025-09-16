const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { expect } = require('chai');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3344';

// Helper: wait for visible text from a locator
async function textOf(driver, locator) {
  const el = await driver.wait(until.elementLocated(locator), 10000);
  await driver.wait(until.elementIsVisible(el), 10000);
  return (await el.getText()).trim();
}

describe('Selenium Automated Tests (WDV 4416)', function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    const options = new chrome.Options().addArguments('--headless=new');
    let service;
    try {
      const chromedriverPath = require('chromedriver').path;
      service = new chrome.ServiceBuilder(chromedriverPath);
    } catch (e) {
      // Fallback: let Selenium Manager resolve if chromedriver package not found
    }
    const builder = new Builder().forBrowser('chrome').setChromeOptions(options);
    if (service) builder.setChromeService(service);
    driver = await builder.build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it('Homepage: document title is "Home"', async () => {
    await driver.get(BASE_URL);
    await driver.wait(until.titleIs('Home'), 10000);
    const title = await driver.getTitle();
    expect(title).to.equal('Home');
  });

  it('Contact page: title and H1 are "Contact Us"', async () => {
    await driver.get(`${BASE_URL}/contact`);
    await driver.wait(until.titleIs('Contact Us'), 10000);
    const h1 = await textOf(driver, By.css('h1'));
    expect(h1).to.equal('Contact Us');
  });

  it('Sign up: submit email and confirm message', async () => {
    await driver.get(`${BASE_URL}/contact`);

    const email = `student${Date.now()}@example.com`;

    // Page uses #formInput (type=text), #formSubmit, and #formMessage
    const input = await driver.wait(until.elementLocated(By.css('#formInput')), 10000);
    await driver.wait(until.elementIsVisible(input), 10000);
    await input.clear();
    await input.sendKeys(email, Key.TAB);

    const submit = await driver.findElement(By.css('#formSubmit'));
    await submit.click();

    const msgEl = await driver.wait(until.elementLocated(By.css('#formMessage')), 10000);
    await driver.wait(until.elementIsVisible(msgEl), 10000);
    const confirmation = (await msgEl.getText()).trim();

    expect(confirmation).to.equal(`More info coming to ${email}`);
  });
});

