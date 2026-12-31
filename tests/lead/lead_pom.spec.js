import {test} from '@playwright/test'
import { login } from '../../pages/login'
import { leads1 } from '../../pages/lead'
import logindata from '../../testdata/login.json'
import excel from 'exceljs'
import path from 'node:path'

test('',async ({page}) => {
    
        test.slow()
        let loginpage = new login(page)
        await loginpage.launch(logindata.url)
        await loginpage.actions(logindata.username,logindata.password)
    
        // Read Excel file
        let book = new excel.Workbook()
    
        await book.xlsx.readFile(path.join(__dirname, '../../testdata/lead.xlsx'))
    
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
     
            let leadpage = new leads1(page)
            await leadpage.leadmethod()
            await leadpage.createlead(lead.firstname,lead.lastname,lead.company)
            await leadpage.validations(lead.lastname)
        }
    
    })
    
