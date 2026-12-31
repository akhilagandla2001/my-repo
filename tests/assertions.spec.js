import {expect, test} from '@playwright/test'

test('assertions',async ({page}) => {
    test.slow()
    await page.goto('https://www.google.com/')
    console.log(await page.title());
    await expect(page).toHaveTitle('Google')
    await expect(page).toHaveURL('https://www.google.com/')
    await expect(page.locator('//textarea[@jsname="yZiJbe"]')).toBeVisible()
    await expect(page.locator('(//div[@jsname="q9irQd"])[2]')).toBeHidden()
    await expect(page.locator(`(//input[@class="RNmpXc"])[2]`)).toContainText("Lucky")
    await expect(page.locator(`(//input[@class="RNmpXc"])[2]`)).toHaveText("I'm Feeling Lucky")
    // await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    // await expect(page.locator('//input[@id="name"]')).toBeEnabled()
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    await page.locator('//li[text()="Disabled"]').click()
    await expect(page.locator('//input[@id="name"]')).toBeDisabled()
    await page.locator('https://demoapps.qspiders.com/ui/checkbox?sublist=0')
    await page.locator('//input[@id="domain_a"]').check()
    await expect(page.locator('//input[@id="domain_a"]')).toBeChecked()
})