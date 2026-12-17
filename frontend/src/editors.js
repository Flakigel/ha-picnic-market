// Visual editors for the card settings in the dashboard editor (pencil → edit card).
import { DEPARTMENTS } from './departments.js';
import { hub, lang, t } from './shared.js';

class BaseEditor extends HTMLElement {
  setConfig(config) { this._config = { ...config }; this._draw(); }
  set hass(hass) { this._hass = hass; this._draw(); }

  _schema() { return []; }

  _draw() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (s) => t(this._hass, s.label_key || s.name);
      this._form.addEventListener('value-changed', (e) => {
        const config = { ...e.detail.value };
        Object.keys(config).forEach((k) => { if (config[k] === '' || (Array.isArray(config[k]) && !config[k].length)) delete config[k]; });
        this._config = config;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = this._config;
  }
}

const ENTRY = { name: 'entry_id', label_key: 'ed_entry', selector: { config_entry: { integration: 'picnic_market' } } };

class MarketEditor extends BaseEditor {
  setConfig(config) { super.setConfig({ start_in_3d: true, ...config }); }

  _schema() {
    const l = lang(this._hass);
    return [
      { name: 'title', label_key: 'ed_title', selector: { text: {} } },
      { name: 'height', label_key: 'ed_height', selector: { text: {} } },
      { name: 'per_shelf', label_key: 'ed_per_shelf', selector: { number: { min: 2, max: 20, mode: 'box' } } },
      { name: 'start_in_3d', label_key: 'ed_3d', selector: { boolean: {} } },
      { name: 'animations', label_key: 'ed_animations', selector: { boolean: {} } },
      { name: 'budget', label_key: 'ed_budget', selector: { text: {} } },
      { name: 'wish_mode', label_key: 'ed_wish_mode', selector: { boolean: {} } },
      { name: 'hidden', label_key: 'ed_hidden', selector: { select: { multiple: true, mode: 'list',
        options: Object.entries(DEPARTMENTS).map(([value, d]) => ({ value, label: `${d.emoji} ${d.label[l] || d.label.en}` })) } } },
      ENTRY,
    ];
  }
}

class SearchEditor extends BaseEditor {
  _schema() {
    return [
      { name: 'title', label_key: 'ed_title', selector: { text: {} } },
      { name: 'height', label_key: 'ed_height', selector: { text: {} } },
      { name: 'tabs', label_key: 'ed_tabs', selector: { select: { multiple: true, mode: 'list', options: ['search', 'offers', 'staples']
        .map((value) => ({ value, label: t(this._hass, `tab_${value}`) })) } } },
      ENTRY,
    ];
  }
}

class PantryEditor extends BaseEditor {
  setConfig(config) { super.setConfig({ animations: true, ...config }); }

  _schema() {
    const locations = (hub(this._config?.entry_id).state?.locations || []).map((l) => l.name);
    return [
      { name: 'title', label_key: 'ed_title', selector: { text: {} } },
      { name: 'locations', label_key: 'ed_locations', selector: locations.length
        ? { select: { options: locations, multiple: true, custom_value: true, mode: 'list' } } : { text: { multiple: true } } },
      { name: 'camera_entity', label_key: 'ed_camera', selector: { entity: { domain: 'camera' } } },
      { name: 'animations', label_key: 'ed_animations', selector: { boolean: {} } },
      { name: 'height', label_key: 'ed_height', selector: { text: {} } },
      { name: 'wish_mode', label_key: 'ed_wish_mode', selector: { boolean: {} } },
      ENTRY,
    ];
  }
}

export const registerEditors = () => {
  [['picnic-market-card-editor', MarketEditor], ['picnic-search-card-editor', SearchEditor], ['picnic-pantry-card-editor', PantryEditor]]
    .forEach(([name, cls]) => { if (!customElements.get(name)) customElements.define(name, cls); });
};
