import LoginPage from '../pages/login.page.js';

describe('Login Feature', () => {

    it('should login successfully with valid credentials', async () => {

      
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
        await expect(browser).toHaveUrlContaining('inventory');
    });

});