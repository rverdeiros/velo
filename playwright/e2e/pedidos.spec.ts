import { test, expect } from '@playwright/test'

test('deve consultar um pedido aprovado', async ({ page }) => {
    await page.goto('http://localhost:5173/')
    await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint')

    await page.getByRole('link', { name: 'Consultar Pedido' }).click()
    await expect(page.getByRole('heading', { name: 'Consultar Pedido' })).toBeVisible()


    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill('VLO-N7YQD7')
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()

    const containerPedido = page.getByRole('paragraph')
        .filter({ hasText: /^Pedido$/ })
        .locator('..')

    await expect(containerPedido).toContainText('VLO-N7YQD7', { timeout: 10_000 })
    await expect(page.getByText('APROVADO')).toBeVisible()
})