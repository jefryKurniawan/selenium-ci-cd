const { until } = require('selenium-webdriver');

class BasePage {
    constructor(driver) {
        this.driver = driver;
    }
    
    async navigateTo(url) {
        await this.driver.get(url);
    }
    
    async findElement(selector) {
        return await this.driver.findElement(selector);
    }
    
    async waitForElement(selector, timeout = 10000) {
        return await this.driver.wait(until.elementLocated(selector), timeout);
    }
}

module.exports = BasePage;