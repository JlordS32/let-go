const path = require('path')
const { chromium } = require('playwright')

const page = 'file://' + path.join(__dirname, '..', 'dist', 'index.html').replace(/\\/g, '/')

module.exports = async (width, height, more = {}) => {
  const browser = await chromium.launch()
  const context = await browser.newContext({ viewport: { width, height }, ...more })
  const tab = await context.newPage()
  const errors = []
  tab.on('pageerror', (e) => errors.push(e.message))
  await tab.goto(page.startsWith('file:///') ? page : page.replace('file://', 'file:///'))
  await tab.waitForTimeout(500)
  return { browser, tab, errors }
}
