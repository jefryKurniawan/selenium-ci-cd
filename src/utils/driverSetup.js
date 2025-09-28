const { Builder, Browser } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

class DriverSetup {
    static async createDriver() {
        let options = new chrome.Options();
        
        if (process.env.CI === 'true') {
            options.addArguments('--headless', '--no-sandbox', '--disable-dev-shm-usage');
        }
        
        options.addArguments('--window-size=1920,1080');
        
        return await new Builder()
            .forBrowser(Browser.CHROME)
            .setChromeOptions(options)
            .build();
    }
    
    static async quitDriver(driver) {
        if (driver) {
            await driver.quit();
        }
    }
}

module.exports = DriverSetup;