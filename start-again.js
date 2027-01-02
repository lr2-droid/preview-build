/* Runs beside the game, not in it: a bad release may leave a white page, and the game on a Home Screen has no button to load it again. */
(function () {
  function started() { return document.getElementById('root').childElementCount > 0 || document.querySelector('.app-stop') }
  function wait(ms) { return new Promise(function (done) { setTimeout(done, ms) }) }
  async function until(ready, ms) { for (var end = Date.now() + ms; !ready() && Date.now() < end;) await wait(100) }
  async function again() {
    var home = navigator.serviceWorker && await navigator.serviceWorker.getRegistration()
    if (home) {
      await Promise.race([home.update().catch(function () {}), wait(8000)])
      var coming = home.installing
      if (coming) await until(function () { return coming.state !== 'installing' }, 60000)
      var next = home.waiting
      if (next) {
        next.postMessage('take over')
        await until(function () { return next.state === 'activated' }, 4000)
      } else if (sessionStorage.getItem('start-again')) {
        /* The second time, and nothing newer: what is kept on the phone may be spoilt. Only with a connection, and careers lie elsewhere. */
        var answer = await fetch('./sw.js', { cache: 'no-store' })
        if (answer.ok) { await home.unregister(); await caches.delete('unsackable-game') }
      }
    }
    sessionStorage.setItem('start-again', '1')
  }
  setTimeout(function () {
    if (started()) return
    var box = document.createElement('div')
    box.style.cssText = 'position:fixed;inset:58% 1.5rem auto;display:grid;justify-items:center;gap:1rem;text-align:center;font:400 1rem/1.5 system-ui,sans-serif;color:#7d9693'
    var words = document.createElement('p')
    words.style.margin = '0'
    words.textContent = 'This is taking a while. Your careers are safe on this device.'
    var button = document.createElement('button')
    button.textContent = 'Open again'
    button.style.cssText = 'min-height:3rem;padding:0 1.5rem;border:0;border-radius:.875rem;background:#ffc83a;color:#14100a;font:700 1.125rem system-ui,sans-serif'
    button.onclick = function () {
      button.disabled = true
      words.textContent = 'One moment.'
      again().catch(function () {}).then(function () { location.reload() })
    }
    box.append(words, button)
    document.body.append(box)
    var gone = setInterval(function () { if (started()) { clearInterval(gone); box.remove() } }, 500)
  }, 20000)
})()
