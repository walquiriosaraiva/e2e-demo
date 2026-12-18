const { test, expect } = require('@playwright/test');

test('login: erro e depois sucesso', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('E-mail').fill('qa@exemplo.com');
  await page.getByLabel('Senha').fill('errada');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByRole('status')).toHaveText('Credenciais inválidas');

  await page.getByLabel('Senha').fill('123456');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByRole('status')).toHaveText('Bem-vindo, QA!');
});
