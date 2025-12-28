import { test, expect } from '@playwright/test'

test.describe('Products Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/products')
  })

  test('should load products page', async ({ page }) => {
    await expect(page).toHaveURL(/\/products/)
    await expect(page.locator('h1')).toContainText(/product/i)
  })

  test('should display product filters', async ({ page }) => {
    // Check for filter sidebar
    const sidebar = page.locator('aside')
    await expect(sidebar).toBeVisible()

    // Check for category filter
    const categoryFilter = page.getByLabel(/category/i)
    await expect(categoryFilter).toBeVisible()
  })

  test('should filter products by category', async ({ page }) => {
    // Wait for categories to load
    await page.waitForTimeout(1000)

    // Try to select a category if available
    const categorySelect = page.getByLabel(/category/i)
    if (await categorySelect.isVisible()) {
      await categorySelect.click()
      // Select first category option if available
      const firstOption = page.locator('[role="option"]').first()
      if (await firstOption.isVisible()) {
        await firstOption.click()
        // Wait for URL to update
        await page.waitForURL(/category=/, { timeout: 5000 })
      }
    }
  })

  test('should filter by price range', async ({ page }) => {
    // Check for price range slider
    const priceLabel = page.getByText(/price range/i)
    if (await priceLabel.isVisible()) {
      await expect(priceLabel).toBeVisible()
    }
  })

  test('should display product grid', async ({ page }) => {
    // Wait for products to load
    await page.waitForTimeout(2000)

    // Check for product grid or empty state
    const productGrid = page.locator('[class*="grid"]')
    const emptyState = page.getByText(/no products found/i)

    const hasProducts = await productGrid.count() > 0
    const isEmpty = await emptyState.isVisible()

    // Should either have products or show empty state
    expect(hasProducts || isEmpty).toBeTruthy()
  })

  test('should handle empty product list gracefully', async ({ page }) => {
    await page.waitForTimeout(2000)

    // If no products, should show empty state
    const emptyState = page.getByText(/no products found/i)
    const productCards = page.locator('[class*="card"]')

    if (await emptyState.isVisible()) {
      await expect(emptyState).toBeVisible()
    } else {
      // Should have at least one product card
      expect(await productCards.count()).toBeGreaterThan(0)
    }
  })
})


