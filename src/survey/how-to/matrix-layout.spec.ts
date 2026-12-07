import { expect, test } from '@playwright/test'
import { Context } from '../../Context.ts'
import { initializePage } from '../../utils/initializePage.ts'

const a11yPort = '7174'
const a11yBaseUrl = `http://localhost:${a11yPort}`
const mainPath = 'docs/app/survey/how-to'
const surveyId = '3BBFzJneqakYoyDu02c2'
const formId = 'N8ux3u8mgki5GBzPKjxc'
const pageId = 'hfDh9JITLdDoqiL7cyYF'
const sectionName = 'Matrix layout (Likert scale)'
const pageHeading = 'Content Page for documentation'

test.describe('Survey Matrix Layout How-To', async () => {
  test('How to choose matrix layout for shared radio questions', async ({ page }) => {
    const context = new Context(mainPath, page).setName('matrix-layout')
    await initializePage(page, a11yBaseUrl, `s/edit/survey/${surveyId}/build/compose/page/${formId}.${pageId}`)

    // ### Step 1: Select the section that holds the Likert scale
    const contentPageRow = page.locator('vaadin-grid-cell-content').filter({ hasText: pageHeading }).first()
    await contentPageRow.click()
    const sectionRow = page.locator('vaadin-grid-cell-content').filter({ hasText: sectionName }).first()
    await sectionRow.click()

    // ### Step 2: Choose Matrix in the Layout setting
    const layoutHeading = page.getByRole('heading', { name: 'Layout', exact: true })
    const layoutSection = page.locator('section.content').filter({ has: layoutHeading })
    await expect(
      page.getByRole('combobox', { name: 'Layout' }).locator('#label'),
    ).toHaveText('Matrix')
    await context.annotatedScreenshot(layoutSection, 'step-1-select-matrix-layout', 40)
  })

  test('How to view matrix layout in Test preview', async ({ page }) => {
    const context = new Context(mainPath, page).setName('matrix-layout')
    await initializePage(page, a11yBaseUrl, `s/edit/survey/${surveyId}/test/${pageId}`)

    // The documentation page is hidden by logic in the respondent flow; the
    // Test toolbar's view-all mode exposes it without publishing.
    await page
      .getByRole('button', { name: 'view all items (regardless of logic or accessibility modes)' })
      .click()
    await page.getByRole('tab', { name: pageHeading }).click()

    // ### Step 2: The shared-option radios render as one grid
    const matrix = page.locator('a11y-matrix-group')
    await expect(matrix).toBeVisible()
    await context.annotatedScreenshot(matrix, 'step-2-matrix-preview', 60)

    // ### Step 3: A narrow container falls back to stacked radio groups
    await page.setViewportSize({ width: 500, height: 900 })
    const run = page.locator('a11y-matrix-run')
    const stackedRow = run.locator('a11y-field-test-renderer').first()
    await expect(stackedRow).toBeVisible()
    // The test toolbar floats over the form at this width; keep it out of the
    // illustration of the stacked fallback.
    await page
      .getByRole('navigation', { name: 'form navigation' })
      .evaluate((element) => ((element as HTMLElement).style.visibility = 'hidden'))
    await stackedRow.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await context.annotatedScreenshot(stackedRow, 'step-3-narrow-screen', 0)
  })
})
