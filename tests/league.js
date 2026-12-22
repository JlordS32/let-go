const open = require('./open')

const main = async () => {
  const { browser, tab, errors } = await open(412, 915, { online: true })
  const calls = []
  const table = new Map()
  let down = false
  await tab.route('**/rest/v1/rpc/*', (r) => {
    if (down) return r.abort()
    const name = r.request().url().split('/').pop()
    const body = r.request().postDataJSON()
    calls.push({ name, ...body })
    const me = () => ({
      name: table.get(body.p_player)?.name ?? null,
      best: 250,
      today: 250,
      rank: 41,
      rank_today: 40,
    })
    const answer = {
      begin_run: () => null,
      end_run: () => (body.p_score > 9000 ? { refused: 'impossible score' } : me()),
      set_name: () => {
        if (body.p_name === 'Taken') return { refused: 'taken' }
        table.set(body.p_player, { name: body.p_name })
        return me()
      },
      top_scores: () => ({
        rows: [{ rank: 1, name: '<b>Mochi</b>', ball: 'nothing', score: 390, me: false }],
        players: 41,
        me: me(),
      }),
    }[name]()
    const headers = { 'access-control-allow-origin': '*' }
    if (answer === null) return r.fulfill({ status: 204, headers })
    r.fulfill({ status: 200, headers, contentType: 'application/json', body: JSON.stringify(answer) })
  })
  let failed = 0
  const say = (name, ok) => {
    if (!ok) failed++
    console.log(ok ? 'ok  ' : 'FAIL', name)
  }
  const count = (name) => calls.filter((q) => q.name === name).length
  const run = async (top) => {
    await tab.evaluate(() => {
      lab.reset()
      lab.press(lab.G.p)
    })
    await tab.waitForTimeout(150)
    await tab.evaluate((s) => {
      lab.G.top = -s * 10
      lab.tick(lab.STEP)
      lab.die()
    }, top)
    await tab.waitForTimeout(250)
  }
  await run(250)
  const begun = calls.find((q) => q.name === 'begin_run')
  const ended = calls.find((q) => q.name === 'end_run')
  say(
    'a run is opened and then scored',
    begun && ended && begun.p_run === ended.p_run && ended.p_score === 250,
  )
  say('the game over page invites a new player', (await tab.textContent('#rank')) === 'Join at #40')
  await tab.click('#rank')
  await tab.waitForTimeout(200)
  say('names are shown as plain text', (await tab.locator('.league b b').count()) === 0)
  say('an unknown ball still draws', (await tab.locator('.league canvas').count()) === 1)
  await tab.fill('.tag input', 'Taken')
  await tab.keyboard.press('Enter')
  await tab.waitForTimeout(150)
  say('a taken name is explained', (await tab.textContent('.tag small')) === 'That name is taken.')
  await tab.fill('.tag input', '')
  await tab.keyboard.type('Pam m p')
  say('letters typed in a name do nothing else', await tab.evaluate(() => !lab.mem.mute))
  await tab.keyboard.press('Enter')
  await tab.waitForTimeout(250)
  say('the name is kept', await tab.evaluate(() => lab.mem.me.name === 'Pam m p'))
  say('a low rank gets its own row', (await tab.textContent('.own .new b')) === '40')
  await tab.click('#shut')
  say('the game over page shows the rank', (await tab.textContent('#rank')) === '#40 today')
  await tab.evaluate(() => {
    lab.reset()
    lab.press(lab.G.p)
  })
  await tab.waitForTimeout(150)
  down = true
  await tab.evaluate(() => {
    lab.G.top = -3000
    lab.tick(lab.STEP)
    lab.die()
  })
  await tab.waitForTimeout(250)
  say('a score waits when the internet drops', await tab.evaluate(() => lab.mem.due.length === 1))
  down = false
  const sent = count('end_run')
  await tab.evaluate(() => lab.post())
  say(
    'the waiting score is sent once',
    count('end_run') === sent + 1 && (await tab.evaluate(() => lab.mem.due.length === 0)),
  )
  await run(9500)
  say(
    'a refused score is dropped',
    calls.some((q) => q.p_score > 9000) && (await tab.evaluate(() => lab.mem.due.length === 0)),
  )
  const before = calls.length
  await tab.evaluate(() => {
    lab.reset()
    lab.twist = lab.TWISTS[0]
    lab.press(lab.G.p)
    lab.die()
    lab.twist = null
  })
  await tab.waitForTimeout(200)
  say('daily twists stay off the leaderboard', calls.length === before)
  await tab.evaluate(() => {
    window.Phone = {}
    lab.dress()
  })
  say('the Android app hides it', await tab.locator('#rank').isHidden())
  say('no page errors', !errors.length)
  if (errors.length) console.log(errors)
  await browser.close()
  console.log(failed ? failed + ' failed' : 'All passed')
  process.exit(failed ? 1 : 0)
}

main()
