const { test, expect } = require('@playwright/test');

test('Proceso de compra completo, agregar 3 productos al carrito, ir al checkout, completar compra ', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();        
  await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();        

  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');

  await page.locator('[data-test="shopping-cart-link"]').click();
   
  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
 
  await page.locator('[data-test="checkout"]').click();
   
  await expect(page).toHaveURL(/checkout-step-one/);

  await page.getByPlaceholder('First Name').fill('Julio');
  await page.getByPlaceholder('Last name').fill('Monagas');
  await page.getByPlaceholder('Zip/Postal Code').fill('1425');
 
  await page.locator('[data-test="continue"]').click();
   
  await expect(page).toHaveURL(/checkout-step-two/);

  await page.locator('[data-test="finish"]').click();
   
  await expect(page).toHaveURL(/checkout-complete/);

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

});

