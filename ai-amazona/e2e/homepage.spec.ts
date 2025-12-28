import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('should load homepage successfully', async ({ page }) => {
    await page.goto('/')

    // Check page title
    await expect(page).toHaveTitle(/GoDrop/i)

    // Check for header
    await expect(page.locator('header')).toBeVisible()

    // Check for navigation links
    const productsLink = page.getByRole('link', { name: /product/i })
    await expect(productsLink).toBeVisible()
  })

  test('should display banner carousel', async ({ page }) => {
    await page.goto('/')

    // Check for carousel/banner
    const carousel = page.locator('[role="region"]').first()
    await expect(carousel).toBeVisible()
  })

  test('should navigate to products page', async ({ page }) => {
    await page.goto('/')

    // Click products link
    await page.getByRole('link', { name: /product/i }).first().click()

    // Should be on products page
    await expect(page).toHaveURL(/\/products/)
  })

  test('should have working search functionality', async ({ page }) => {
    await page.goto('/')

    // Find search input
    const searchInput = page.getByPlaceholder(/search/i)
    if (await searchInput.isVisible()) {
      await searchInput.fill('test')
      await searchInput.press('Enter')

      // Should navigate to products page with search query
      await expect(page).toHaveURL(/\/products.*search/)
    }
  })
})


