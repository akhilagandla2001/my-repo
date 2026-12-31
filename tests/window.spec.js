import {test} from '@playwright/test'

test('',async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/browser/newTab?sublist=1')
    await page.getByRole('button',{name:'view more'}).first().click()
    let [newtab] = page.waitForEvent('popup')
    let newpage = await newtab
    await newpage.getByRole('button',{name:'Add to Cart'}).click()

    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
    await page.getByPlaceholder('Enter text here').fill('hello everyone')
    let [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button',{name:'Download'}).click()
    ])
    await download.saveAs('downloads/mydownloads.txt')
})