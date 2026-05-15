import { test, expect } from '../base/BaseClass';
import { LatestNews } from '../pages/Latest_News';
 
test('para news test', async ({ page }) => {
 
  // Create page object
  const news = new LatestNews(page);
 const expectedNewsText = process.env.Message1;

  // News 1
  await news.readNews1();
 
  const message1 = await news.readNews1Msg();
 
  await expect(message1).toContain(expectedNewsText);
 
  await page.goBack();
 
  // News 2
  await news.readNews2();
 
  const message2 = await news.readNews2Msg();
 
  await expect(message2).toContain(expectedNewsText);
 
  await page.goBack();
 
  // News 3
  await news.readNews3();
 
  const message3 = await news.readNews3Msg();
 
  await expect(message3).toContain(expectedNewsText);
 
  await page.goBack();
 
});