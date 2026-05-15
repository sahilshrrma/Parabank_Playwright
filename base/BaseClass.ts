// tests/baseTest.ts
 
import { test as base } from '@playwright/test';
 
// Custom base test

export const test = base.extend({

  page: async ({ page }, use) => {

     // Maximize window

    await page.setViewportSize({

      width: 1920,

      height: 1080,

    });

    // Open application

    await page.goto(

      'https://parabank.parasoft.com/parabank/index.htm'

    );
 
   
 
    // Use the page in tests

    await use(page);
 
    // Browser closes automatically in Playwright

  },

});
 
export { expect } from '@playwright/test';
 