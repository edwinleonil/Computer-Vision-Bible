import { calculators } from './calculators.js';
import { compare } from './compare.js';
import { flowcharts, glossaryTips, resume, tables, zoom } from './page.js';
import { quiz } from './quiz.js';
import { selector } from './selector.js';
import { simulators } from './simulators.js';

const tools = { ...calculators, ...simulators, selector, compare, quiz };

customElements.define('mv-tool', class extends HTMLElement {
  connectedCallback() {
    if (this.ready) return;
    this.ready = true;
    const build = tools[this.getAttribute('name')];
    if (build) build(this); else console.error(`Unknown tool: ${this.getAttribute('name')}`);
  }
});
resume();
tables();
zoom();
glossaryTips();
flowcharts();
