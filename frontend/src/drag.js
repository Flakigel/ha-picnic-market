// Tap or drag: one gesture controller for every card.
// Touch: hold ~0.3 s to pick an item up (so normal scrolling keeps working), then drag.
// Mouse: just start dragging. Releasing over a target calls onDrop, a short tap calls onTap.
import { esc, vibrate } from './shared.js';

const HOLD_MS = 280;
const TAP_MS = 600;
const SLOP_TOUCH = 10;
const SLOP_MOUSE = 6;
const MARGIN = 28;
const SWIPE_MIN = 70;

export class DragController {
  /**
   * @param {HTMLElement} root   positioned container (ghost lives here)
   * @param {object} opts        { items, item(el), visual(item), targets(), onTap(item, el), onDrop(item, el, target),
   *                               onStart(item), onSwipe(item, el, 'left'|'right') – touch only }
   */
  constructor(root, opts) {
    this.root = root;
    this.o = opts;
    this.down = null;
    this.drag = null;
    root.addEventListener('pointerdown', (e) => this._down(e));
    root.addEventListener('pointermove', (e) => this._move(e));
    root.addEventListener('pointerup', (e) => this._up(e));
    root.addEventListener('pointercancel', () => this.cancel());
    root.addEventListener('touchmove', (e) => { if (this.drag || this.swipe) e.preventDefault(); }, { passive: false });
    root.addEventListener('contextmenu', (e) => { if (e.target.closest(this.o.items)) e.preventDefault(); });
  }

  get active() { return !!this.drag; }

  _down(e) {
    const el = e.target.closest(this.o.items);
    if (!el || el.classList.contains('placeholder') || (e.button && e.button > 0) || e.target.closest('button:not([data-drag])')) return;
    this.cancel();
    const mouse = e.pointerType === 'mouse';
    this.down = { el, x: e.clientX, y: e.clientY, id: e.pointerId, t: Date.now(), mouse };
    if (!mouse) this.down.timer = setTimeout(() => this._pick(), HOLD_MS);
    el.classList.add('pressed');
  }

  _move(e) {
    const d = this.down;
    if (!d || e.pointerId !== d.id) return;
    if (this.swipe) { this._swipeMove(e.clientX - d.x); return; }
    if (!this.drag) {
      const dx = e.clientX - d.x; const dy = e.clientY - d.y;
      const dist = Math.hypot(dx, dy);
      if (d.mouse && dist > SLOP_MOUSE) this._pick();
      else if (!d.mouse && this.o.onSwipe && Math.abs(dx) > SLOP_TOUCH && Math.abs(dx) > Math.abs(dy) * 1.5) {
        // Sideways before the hold time is over: a swipe, not a drag.
        clearTimeout(d.timer);
        this.swipe = { dx: 0 };
        d.el.classList.add('swiping');
        this._swipeMove(dx);
        return;
      } else if (!d.mouse && dist > SLOP_TOUCH) { this.cancel(); return; } // it was a scroll
      else return;
      if (!this.drag) return;
    }
    this._place(e.clientX, e.clientY);
    this._hover(this._targetAt(e.clientX, e.clientY));
  }

  _swipeMove(dx) {
    const el = this.down.el;
    this.swipe.dx = dx;
    el.style.transform = `translateX(${Math.max(-140, Math.min(140, dx))}px)`;
    el.classList.toggle('to-right', dx > 0);
    el.classList.toggle('to-left', dx < 0);
    el.classList.toggle('sw-right', dx > SWIPE_MIN);
    el.classList.toggle('sw-left', dx < -SWIPE_MIN);
  }

  _endSwipe() {
    const el = this.down.el;
    el.classList.remove('swiping', 'to-left', 'to-right', 'sw-left', 'sw-right', 'pressed');
    el.style.transform = '';
    const dx = this.swipe.dx;
    this.swipe = null;
    return dx;
  }

  _pick() {
    const d = this.down;
    if (!d || this.drag) return;
    const item = this.o.item(d.el);
    if (!item) return;
    this.drag = { item, el: d.el, target: null };
    try { d.el.setPointerCapture(d.id); } catch (err) { /* fine */ }
    d.el.classList.add('lifted');
    this.root.classList.add('dragging');
    const ghost = document.createElement('div');
    ghost.className = 'ghost';
    const v = this.o.visual ? this.o.visual(item) : { image: item.image, emoji: '🛍️' };
    ghost.innerHTML = v.image ? `<img src="${esc(v.image)}" alt="">` : `<span>${esc(v.emoji || '🛍️')}</span>`;
    this.root.appendChild(ghost);
    this.ghost = ghost;
    this._place(d.x, d.y);
    if (this.o.onStart) this.o.onStart(item);
    vibrate(15);
  }

  _place(x, y) {
    if (!this.ghost) return;
    const r = this.root.getBoundingClientRect();
    this.ghost.style.transform = `translate(${x - r.left - 40}px, ${y - r.top - 40}px)`;
  }

  _targetAt(x, y) {
    let best = null;
    for (const target of this.o.targets()) {
      if (!target.el || target.el.offsetParent === null) continue;
      const r = target.el.getBoundingClientRect();
      const m = target.margin ?? MARGIN;
      if (x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m) {
        // The smallest matching target wins (a compartment inside a fridge, the bin over the floor).
        if (!best || r.width * r.height < best.area) best = { ...target, area: r.width * r.height };
      }
    }
    return best;
  }

  _hover(target) {
    const prev = this.drag.target;
    if (prev && (!target || prev.el !== target.el)) prev.el.classList.remove('drop-hover');
    if (target) target.el.classList.add('drop-hover');
    this.drag.target = target;
  }

  _up(e) {
    const d = this.down;
    if (!d || e.pointerId !== d.id) return;
    clearTimeout(d.timer);
    d.el.classList.remove('pressed');
    if (this.swipe) {
      const dx = this._endSwipe();
      this.down = null;
      if (Math.abs(dx) > SWIPE_MIN) {
        const item = this.o.item(d.el);
        if (item) this.o.onSwipe(item, d.el, dx > 0 ? 'right' : 'left');
      }
      return;
    }
    if (this.drag) {
      const { item, el } = this.drag;
      const target = this._targetAt(e.clientX, e.clientY);
      this._finish(target);
      if (target) this.o.onDrop(item, el, target);
      return;
    }
    this.down = null;
    const tap = Date.now() - d.t < TAP_MS && Math.hypot(e.clientX - d.x, e.clientY - d.y) < SLOP_TOUCH;
    if (tap && this.o.onTap) {
      const item = this.o.item(d.el);
      if (item) this.o.onTap(item, d.el);
    }
  }

  _finish(target) {
    const { el } = this.drag;
    if (this.drag.target) this.drag.target.el.classList.remove('drop-hover');
    const ghost = this.ghost;
    this.ghost = null;
    if (ghost) {
      if (target) {
        // Fly into the target and fade out.
        const r = this.root.getBoundingClientRect(); const t = target.el.getBoundingClientRect();
        ghost.classList.add('fly');
        ghost.style.transform = `translate(${t.left - r.left + t.width / 2 - 40}px, ${t.top - r.top + t.height / 2 - 40}px) scale(.25)`;
        ghost.style.opacity = '0';
        setTimeout(() => ghost.remove(), 450);
      } else ghost.remove();
    }
    el.classList.remove('lifted');
    this.root.classList.remove('dragging');
    this.drag = null;
    this.down = null;
  }

  cancel() {
    const d = this.down;
    if (!d) return;
    clearTimeout(d.timer);
    d.el.classList.remove('pressed');
    if (this.swipe) this._endSwipe();
    if (this.drag) this._finish(null);
    this.down = null;
  }
}

/** Little "fly to the cart" animation for taps. */
export const flyTo = (root, fromEl, toEl, image, emoji = '🛍️') => {
  if (!toEl || toEl.offsetParent === null) return;
  const r = root.getBoundingClientRect(); const a = fromEl.getBoundingClientRect(); const z = toEl.getBoundingClientRect();
  const g = document.createElement('div');
  g.className = 'ghost';
  g.innerHTML = image ? `<img src="${esc(image)}" alt="">` : `<span>${esc(emoji)}</span>`;
  g.style.transform = `translate(${a.left - r.left + a.width / 2 - 40}px, ${a.top - r.top + 10}px)`;
  root.appendChild(g);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    g.classList.add('fly');
    g.style.transform = `translate(${z.left - r.left + z.width / 2 - 40}px, ${z.top - r.top + z.height / 2 - 40}px) scale(.2)`;
    g.style.opacity = '0';
  }));
  setTimeout(() => g.remove(), 500);
};
