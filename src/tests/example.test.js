const { expect } = require('chai');
const { Builder, By, until, Key } = require('selenium-webdriver'); // Added Key import
const chrome = require('selenium-webdriver/chrome');

// Konfigurasi Chrome Headless untuk CI/CD
const options = new chrome.Options();
options.addArguments('--headless', '--no-sandbox', '--disable-dev-shm-usage', '--window-size=1920,1080');

describe('Selenium Portfolio Tests', function () {
    this.timeout(40000);
    let driver;

    before(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
            
        // Set a page load timeout
        await driver.manage().setTimeouts({
             pageLoad: 10000 ,
            implicit: 5000
        });
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('should open Google and verify title', async function () {
        await driver.get('https://www.google.com');
        
        // Wait untuk memastikan semua script di halaman Google selesai load (opsional tapi membantu)
        // await driver.wait(until.elementLocated(By.name('q')), 10000); 

        const title = await driver.getTitle();
        console.log('Actual page title is:', title);
        
        expect(title).to.include('Google');
    });

    it('should perform a search and handle cookie consent', async function () {
        await driver.get('https://www.google.com');

        // 1. Handle cookie consent with more specific selectors and waiting
        try {
            // Locator yang paling sering digunakan untuk tombol 'Accept All' di Google (Maret 2024)
            const acceptButton = await driver.wait(
                until.elementLocated(By.id('L2AGLb')), 
                5000 // Hanya tunggu 5 detik
            );

            await driver.wait(until.elementIsVisible(acceptButton), 2000);
            await acceptButton.click();
            console.log("Cookie consent accepted.");
        } catch (e) {
            console.log("Cookie consent not handled (may not be visible or locator changed).");
        }

        // 2. Wait for search box to be visible and interactable
        const searchBox = await driver.wait(
            until.elementIsVisible(driver.findElement(By.name('q'))),
            10000
        );

        // Clear and type into search box
        await searchBox.clear();
        await searchBox.sendKeys('Selenium WebDriver');

        // 3. Verify results - wait for title change
        await driver.wait(until.titleContains('Selenium WebDriver'), 10000);
        const title = await driver.getTitle();
        expect(title).to.include('Selenium WebDriver');
    });
});