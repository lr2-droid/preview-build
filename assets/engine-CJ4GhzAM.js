// A thin wrapper around the WebAssembly file. Works in browsers, workers and Node.

export class Engine {
  /** `source`: bytes, or a fetch Response (a promise of either is fine). */
  static async load(source) {
    const s = await source
    const { instance } = typeof Response !== 'undefined' && s instanceof Response
      ? await WebAssembly.instantiateStreaming(s, {})
      : await WebAssembly.instantiate(s, {})
    return new Engine(instance.exports)
  }
  constructor(exports) {
    this.x = exports
    this.enc = new TextEncoder()
    this.dec = new TextDecoder()
  }
  #in(value) {
    const b = this.enc.encode(typeof value === 'string' ? value : JSON.stringify(value))
    const p = this.x.mc_alloc(b.length)
    new Uint8Array(this.x.memory.buffer, p, b.length).set(b)
    return [p, b.length]
  }
  #out() {
    return this.dec.decode(new Uint8Array(this.x.memory.buffer, this.x.mc_out_ptr(), this.x.mc_out_len()))
  }
  #ok(n) {
    if (!n) throw new Error(this.#out())
    return n
  }
  get memoryBytes() {
    return this.x.memory.buffer.byteLength
  }

  /** One match, step by step. `mode` 'full' or 'fast'. */
  match(setup, { mode = 'full', record = false } = {}) {
    const h = this.#ok(this.x.mc_match(...this.#in(setup), mode === 'fast' ? 0 : 1, record ? 1 : 0))
    return {
      /** Returns false once the match is over. */
      step: (n = 1) => this.x.mc_step(h, n) === 1,
      runToEnd: () => { while (this.x.mc_step(h, 100000) === 1); },
      /** Seconds since kick-off. */
      now: () => this.x.mc_now(h) / 10,
      apply: (side, change) => { this.#ok(this.x.mc_apply(h, side === 'home' ? 0 : 1, ...this.#in(change))) },
      summary: () => { this.#ok(this.x.mc_summary(h)); return JSON.parse(this.#out()) },
      digest: () => { this.#ok(this.x.mc_digest(h)); return this.#out() },
      free: () => this.x.mc_free(h),
    }
  }

  /** A `MatchSource` as `contracts/match-feed/types.ts` describes it, plus a few extras. */
  source(setup) {
    let h = 0
    const feed = () => { this.#ok(this.x.mc_feed(h)); return JSON.parse(this.#out()) }
    return {
      start: async () => { h ||= this.#ok(this.x.mc_session(...this.#in(setup))); return feed() },
      change: async (from, change) => { this.#ok(this.x.mc_change(h, from.revision, ...this.#in(change))); return feed() },
      summary: () => { this.#ok(this.x.mc_summary(h)); return JSON.parse(this.#out()) },
      changes: () => { this.#ok(this.x.mc_changes(h)); return JSON.parse(this.#out()) },
      digest: () => { this.#ok(this.x.mc_digest(h)); return this.#out() },
      free: () => { this.x.mc_free(h); h = 0 },
    }
  }
}
