import { h, link } from './ui.js';

const QUESTIONS = [
  ['A shiny, flat metal plate has fine scratches. You want them to show as bright lines on a dark background. Which light?', ['Low angle dark field', 'Ring light close to the lens axis', 'Diffuse backlight'], 0, 'A flat shiny surface reflects low angle light away from the lens, so it looks dark. Only the scratch edges scatter light into the camera.', '51-lighting-techniques'],
  ['Pins at different heights must be measured to the same accuracy. Which lens?', ['Short focal length lens', 'Telecentric lens', 'Zoom lens'], 1, 'A telecentric lens keeps the same magnification at every height within its range. A standard lens makes nearer pins look larger.', '55-lens-types'],
  ['A part moves at 200 mm/s and each pixel covers 0.1 mm. What is the longest exposure for one pixel of blur?', ['5 ms', '2 ms', '0.5 ms'], 2, 'Exposure = 0.1 mm ÷ 200 mm/s = 0.0005 s, or 0.5 ms.', '405-sizing-resolution-and-exposure-worked-examples'],
  ['You double the distance to a stereo camera. What happens to the depth error?', ['It stays the same', 'It doubles', 'It becomes about four times larger'], 2, 'Depth error grows with the square of the distance.', '473-passive-stereo-vision'],
  ['You have thousands of good parts but almost no defects to show an AI model. Where do you start?', ['Anomaly detection', 'Object detection', 'Semantic segmentation'], 0, 'Anomaly detection learns what normal looks like, so it can be trained mainly on good parts.', '87-anomaly-detection-unsupervised-and-semi-supervised'],
  ['An aluminium part may have tight cracks under paint, and the paint must stay on. What do you consider first?', ['Penetrant testing', 'Magnetic particle testing', 'Eddy current array'], 2, 'Eddy current works through thin, non-conductive paint. Penetrant needs bare metal, and magnetic particle testing does not work on aluminium.', '141-choosing-an-ndt-method'],
  ['You lower the reject threshold on the defect score. What happens?', ['Fewer escapes, more false rejects', 'More escapes, fewer false rejects', 'Fewer of both'], 0, 'More parts are rejected, good and bad alike. Only better images or data reduce both errors together.', '182-acceptance-criteria-and-validation'],
  ['Measurements repeat closely but always read 0.05 mm too large. What does that mean?', ['Accurate, not repeatable', 'Repeatable, not accurate', 'Neither'], 1, 'The scatter is small but there is a constant offset, which calibration can often remove.', '122-dimensional-measurement-and-cmm-style-tasks'],
];

export function quiz(host) {
  let right = 0, done = 0;
  const score = h('p', { class: 'mv-score', role: 'status' }, `0 of ${QUESTIONS.length} answered`);
  const items = QUESTIONS.map(([q, options, answer, why, slug], n) => {
    const reply = h('div', { role: 'status' });
    const buttons = options.map((o, i) => h('button', { type: 'button', onclick: () => {
      buttons.forEach((b, j) => { b.disabled = true; if (j === answer) { b.classList.add('mv-right'); b.prepend('✓ '); } else if (j === i) { b.classList.add('mv-wrong'); b.prepend('✗ '); } });
      done++; if (i === answer) right++;
      reply.replaceChildren(h('p', {}, h('strong', {}, i === answer ? 'Correct. ' : 'Not quite. '), why, ' ', h('a', { href: link(slug) }, 'Read more')));
      score.textContent = done === QUESTIONS.length ? `Finished: ${right} of ${done} correct` : `${done} of ${QUESTIONS.length} answered, ${right} correct`;
    } }, o));
    return h('fieldset', { class: 'mv-question' }, h('legend', {}, `${n + 1}. ${q}`), h('div', { class: 'mv-options' }, buttons), reply);
  });
  host.replaceChildren(h('section', { class: 'mv-tool', 'aria-label': 'Quiz' }, items, score,
    h('button', { type: 'button', class: 'mv-link', onclick: () => { quiz(host); host.querySelector('button')?.focus(); } }, 'Start again')));
}
