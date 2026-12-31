import {test} from '@playwright/test'
import logindata from '../../testdata/login.json'
import excel from 'exceljs'
import path from 'node:path'


test('test data',async ({page}) => {
    test.slow()
    //! login to the application
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)
    await page.click('//input[@id="submitButton"]')

    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,'../../testdata/lead.xlsx'))
    let sheet = await book.getWorksheet("leadsdata")
    
     let data = await sheet.getRow(2).getCell(1).toString();

    console.log(data);
    
})

test('',async () => {
    //This creates an object in memory. It does not yet read your existing Excel file.
let book = new excel.Workbook()
/*
A. __dirname:-It represents the directory path of the current JavaScript or TypeScript file when running in the CommonJS environment.
path.join(__dirname, '../../testdata/lead.xlsx')


It combines the directory path and the relative file path.

C. book.xlsx.readFile()
await book.xlsx.readFile(filePath)


This reads the existing Excel file and loads its contents into the workbook object.

Your Excel file may contain multiple worksheets:
lead.xlsx
    |
    |-- leadsdata
    |-- organizationdata
    |-- contactdata


This line accesses the worksheet named leadsdata.

The variable sheet now refers to that worksheet.

Line 5: Reading a specific cell
let data = await sheet.getRow(2).getCell(1).toString()


This line accesses a particular cell.

Let's break it down:
sheet.getRow(2)


Accesses the second row.
.getCell(1)


Accesses the first cell in that row.
.toString()


Converts the cell value into a string.
*/
    await book.xlsx.readFile(path.join(__dirname,'../../testdata/lead.xlsx'))
    let sheet = await book.getWorksheet("leadsdata")
    
     let data = await sheet.getRow(2).getCell(1).toString();

    console.log(data);
})

test.only('Create multiple leads using Excel', async ({ page }) => {

    test.slow()

    // Login
    await page.goto('http://localhost:8888/')

    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')

    await page.click('//input[@id="submitButton"]')

    // Read Excel file
    let book = new excel.Workbook()

    await book.xlsx.readFile(
        path.join(__dirname, '../../testdata/lead.xlsx')
    )

    let sheet = book.getWorksheet('leadsdata')

    // Convert Excel rows into an array of objects
    let leads = []

    for (let row = 2; row <= sheet.rowCount; row++) {

        let firstname = sheet.getRow(row).getCell(1).value
        let lastname = sheet.getRow(row).getCell(2).value
        let company = sheet.getRow(row).getCell(3).value

        leads.push({
            firstname,
            lastname,
            company
        })
    }

    console.log(leads)

    // Pass multiple test data
    for (let lead of leads) {

        console.log('Creating Lead:', lead.firstname)

        await page.getByRole('link', { name: 'Leads' }).first().click()

        await page.getByRole('img',{name:'Create Lead...'}).click()

        await page.locator('input[name="firstname"]')
            .fill(lead.firstname)

        await page.locator('input[name="lastname"]')
            .fill(lead.lastname)

        await page.locator('input[name="company"]')
            .fill(lead.company)

        await page.getByRole('button', { name: 'Save' }).first().click()

    }

})
