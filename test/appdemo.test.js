import { expect } from 'chai';

describe('API Demo Testing', () => {

    beforeEach(async () => {
        // Start the app
        await browser.execute('mobile: activateApp', { appId: 'io.appium.android.apis' });
    });

    afterEach(async () => {
        // Terminate the app
        await browser.execute('mobile: terminateApp', { appId: 'io.appium.android.apis' });
    });

    /**
     * Input dan verifikasi value di field (aman untuk password)
     * @param {string} selector - Selector elemen (id, xpath, dsb.)
     * @param {string} value - Nilai yang ingin diinput
     * @param {number} timeout - Batas waktu tunggu (ms)
     * @param {boolean} isPassword - True jika field adalah password
     */
    async function inputAndVerify(selector, value, timeout = 5000, isPassword = false) {
        const element = await $(selector);

        await element.waitForDisplayed({ timeout });
        await element.setValue(value);

        await browser.waitUntil(async () => {
            const currentValue = await element.getText();
            return isPassword
                ? currentValue.length === value.length // cek panjang karakter saja
                : currentValue === value;
        }, {
            timeout,
            timeoutMsg: `Expected ${isPassword ? 'length' : 'text'} for "${selector}" not matching within ${timeout}ms`
        });

        if (!isPassword) {
            expect(await element.getText()).to.equal(value);
        } else {
            expect((await element.getText()).length).to.equal(value.length);
        }
    }

    it('should open alert dialog then text entry dialog', async () => {
        // Navigasi ke Text Entry dialog
        await $('~App').click();
        await $('~Alert Dialogs').click();
        await $('~Text Entry dialog').click();

        // Input dan verifikasi username & password
        await inputAndVerify('id:io.appium.android.apis:id/username_edit', 'Septio MS');
        await inputAndVerify('id:io.appium.android.apis:id/password_edit', 'QAEngineer', 5000, true);

        // Klik tombol OK
        const okButton = await $('id:android:id/button1');
        await okButton.waitForDisplayed({ timeout: 5000 });
        await okButton.click();
    });

});
