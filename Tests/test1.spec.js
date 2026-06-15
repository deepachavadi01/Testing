import {test} from '@playwright/test'


test('task1',async ({page}) => {
    await page.goto('https://www.amazon.in/')
    await page.getByPlaceholder('search').fill('i phone17')
    //await page.getByRole('button',{name:'Go'}).click()
    await page.locator('//input[@id="nav-search-submit-button"]').click()

    await page.locator('//span[text()="iPhone 17e 256 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; White"]').click()
    
})