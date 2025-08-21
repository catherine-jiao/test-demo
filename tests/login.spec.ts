import { test, expect } from '@playwright/test';

import dotenv from 'dotenv';
dotenv.config();



test('checkbox', async ({ page }) => {
    await page.goto('https://app.roofr.com/login');
    await page.getByPlaceholder('Enter email').fill(process.env.Enteremail || '');
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD || '');
    
    //await page.getByPlaceholder('Password').fill('Jyj+-0967');

console.log('Enter email:', process.env.Enteremail);

    await page.waitForTimeout(5_000);




});