// Illustrative portfolio sample; not production advertising or purchasing code.
export class AdBoundary {
  #lastBreak = null;
  #inFlight = false;

  constructor({ entitlement, presenter }) {
    if (typeof entitlement !== 'function' || typeof presenter !== 'function') {
      throw new TypeError('Expected entitlement and presenter functions');
    }
    this.entitlement = entitlement;
    this.presenter = presenter;
  }

  async onBreak({ id, phase }) {
    if (typeof id !== 'string' || !id || phase !== 'game-over') return 'ignored';
    if (this.#inFlight || this.#lastBreak === id) return 'duplicate';
    this.#inFlight = true;
    this.#lastBreak = id;
    try {
      if (await this.entitlement()) return 'ad-free';
      return (await this.presenter()) === true ? 'shown' : 'unavailable';
    } catch {
      // Fail gracefully. Ads are optional and cannot block the next run.
      return 'unavailable';
    } finally {
      this.#inFlight = false;
    }
  }
}
