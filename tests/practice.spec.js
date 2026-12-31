import {test} from '@playwright/test'
import excel from 'exceljs'
import path from 'node:path'

test('data from excel',async ({page}) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,'../testdata/practice.xlsx'))
    let sheet = await book.getWorksheet('Sheet1')
    let url = await sheet.getRow(2).getCell(1).toString()
    let username = await sheet.getRow(2).getCell(2).toString()
    let password = await sheet.getRow(2).getCell(3).toString()
    await page.goto(url)
    await page.getByLabel('Username').fill(username)
    await page.getByLabel('Password ').fill(password)
})

test.only('muliple values',async ({page}) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,'../testdata/practice.xlsx'))
    let sheet = book.getWorksheet('Sheet2')
    let data = []
    
    for(let i =2;i<=sheet.rowCount;i++){
        let username = await sheet.getRow(i).getCell(1).value
        let password = await sheet.getRow(i).getCell(2).value

        data.push({
            username,
            password
        })
    }
    console.log(data);
    

    for(let datas of data){
        await page.goto('https://practicetestautomation.com/practice-test-login/')
        await page.getByLabel('Username').fill(datas.username)
        await page.getByLabel('Password ').fill(datas.password)
    }
})