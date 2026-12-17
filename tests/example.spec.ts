import { expect, test } from '@nuxt/test-utils/playwright'

test('opens a greeting and returns with the home icon', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page).toHaveTitle('Gnuxter')
  // AI modified: cover the complete two-page flow through Lite's toolbar.
  const entry = page.getByPlaceholder('你的名字是？')
  await entry.fill('Nuxt')
  await page.getByRole('button', { name: '出发' }).click()
  await expect(page.getByRole('heading')).toHaveText('你好，Nuxt')
  await page.locator('footer').getByRole('link', { name: '首页' }).click()
  await expect(entry).toHaveValue('Nuxt')
})

// AI modified: changing names must preserve the language and encoded URL.
test('keeps English navigation and special characters after a reload', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await page.getByRole('textbox', { name: '你的名字是？' }).fill('A/B')
  await page.getByRole('button', { name: '选择语言' }).click()
  await page.getByRole('menuitemradio', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/en$/)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/_og\/r\/en\.png$/)
  await expect(page.getByRole('textbox', { name: 'What\'s your name?' })).toHaveValue('A/B')
  await page.getByRole('button', { name: 'Go', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/hi\/A%2FB$/)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/greeting\.png\?name=A%2FB&lang=en$/)
  await page.getByRole('textbox', { name: 'Try another name...' }).fill('X%2FY')
  await page.getByRole('button', { name: 'Switch', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/hi\/X%252FY$/)
  await expect(page.getByRole('heading', { name: 'Hi, X%2FY!' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading')).toHaveText('Hi, X%2FY!')
  await page.getByRole('button', { name: 'Back', exact: true }).click()
  await expect(page).toHaveURL(/\/en$/)
  await expect(page.getByPlaceholder('What\'s your name?')).toHaveValue('X%2FY')
})

test('persists the selected color mode across reloads', async ({ page, goto }) => {
  // AI modified: fix the system preference so the theme persistence assertion is deterministic.
  await page.emulateMedia({ colorScheme: 'light' })
  await goto('/', { waitUntil: 'hydration' })

  await page.getByRole('button', { name: '选择外观' }).click()
  await page.getByRole('menuitemradio', { name: '暗色' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)

  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('serves the frontend security header baseline without CSRF middleware', async ({ goto }) => {
  // AI modified: verify the deployed response instead of only asserting config shape.
  const response = await goto('/', { waitUntil: 'domcontentloaded' })
  if (!response)
    throw new Error('Expected the home page to return an HTTP response')

  const headers = response.headers()
  expect(headers['content-security-policy']).toContain('default-src \'self\'')
  expect(headers['content-security-policy']).toContain('frame-ancestors \'none\'')
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['x-frame-options']).toBe('DENY')
  expect(headers['x-powered-by']).toBeUndefined()
  expect(headers['set-cookie'] ?? '').not.toContain('csrf=')
})
