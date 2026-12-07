import { test } from '@playwright/test'
import { Context } from '../../../Context.ts'
import { initializePage } from '../../../utils/initializePage.ts'
import { baseUrl, pageContent, referenceRoot, suffix } from '../constants.ts'

const openFormBehavior = async (page: Parameters<typeof initializePage>[0]) => {
  await initializePage(page, baseUrl, suffix)
  await page.waitForTimeout(1000)

  await page.getByRole('link', { name: 'build' }).click()
  await page.waitForTimeout(1000)
  await page.getByText('Form Behavior').click()
  await page.waitForTimeout(1000)
}

test.describe('Survey Reference - Form Behavior', () => {
  // Both tests drive the same demo survey, and the notice test pins a base font
  // size before restoring it: run them one after the other.
  test.describe.configure({ mode: 'serial' })

  test('Form Behavior Tabs', async ({ page }) => {
    const context = new Context(referenceRoot, page)
    context
      .setPath('build')
      .addArea('content', pageContent)
    await openFormBehavior(page)

    console.info(`Capturing behavior-accessibility`)
    await context
      .setName('behavior-accessibility')
      .screenshot()
    console.info(`Capturing behavior-layout`)
    await page.locator('#layout-tab > .button').click()
    await context
      .setName('behavior-layout')
      .screenshot()
    console.info(`Capturing behavior-style`)
    await page.locator('#style-tab > .button').click()
    await context
      .setName('behavior-style')
      .screenshot(true)
  })

  test('Layout notice for a pinned base font size in One question at a time', async ({ page }) => {
    const context = new Context(referenceRoot, page)
    context
      .setPath('build')
      .setName('behavior-layout-notice')
      .addArea('content', pageContent)
    await openFormBehavior(page)

    try {
      // Pin a base font size below the mode's 1.5rem automatic default
      await page.locator('#style-tab > .button').click()
      await page.getByRole('button', { name: 'Small', exact: true }).click()
      await page.waitForTimeout(500)

      await page.locator('#layout-tab > .button').click()
      await page.getByText('One question at a time.').click()
      await page.waitForTimeout(500)

      console.info(`Capturing behavior-layout-notice`)
      await context.screenshot()

      // The notice offers a one-click reset back to the automatic size
      await page.getByRole('button', { name: 'Reset to automatic (1.5rem)' }).click()
      await page.waitForTimeout(500)
    } finally {
      // Restore the survey's default presentation mode and automatic master
      await page.locator('#layout-tab > .button').click()
      await page.getByText('Multiple questions in a page (default).').click()
      await page.waitForTimeout(300)
      await page.locator('#style-tab > .button').click()
      await page.getByRole('button', { name: 'Auto', exact: true }).first().click()
    }
  })
})
