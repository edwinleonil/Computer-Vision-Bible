import { h, link, progress } from './ui.js';

const QUESTIONS = [
  ['A shiny, flat metal plate has fine scratches. You want them to show as bright lines on a dark background. Which light?', ['Low angle dark field', 'Ring light close to the lens axis', 'Diffuse backlight'], 0, 'A flat shiny surface reflects low angle light away from the lens, so it looks dark. Only the scratch edges scatter light into the camera.', '51-lighting-techniques'],
  ['Pins at different heights must be measured to the same accuracy. Which lens?', ['Short focal length lens', 'Telecentric lens', 'Zoom lens'], 1, 'A telecentric lens keeps the same magnification at every height within its range. A standard lens makes nearer pins look larger.', '55-lens-types'],
  ['A part moves at 200 mm/s and each pixel covers 0.1 mm. What is the longest exposure for one pixel of blur?', ['5 ms', '2 ms', '0.5 ms'], 2, 'Exposure = 0.1 mm ÷ 200 mm/s = 0.0005 s, or 0.5 ms.', '405-sizing-resolution-and-exposure-worked-examples'],
  ['You double the distance to a stereo camera. What happens to the depth error?', ['It stays the same', 'It doubles', 'It becomes about four times larger'], 2, 'Depth error grows with the square of the distance.', '473-passive-stereo-vision'],
  ['You have thousands of good parts but almost no defects to show an AI model. Where do you start?', ['Anomaly detection', 'Object detection', 'Semantic segmentation'], 0, 'Anomaly detection learns what normal looks like, so it can be trained mainly on good parts.', '87-anomaly-detection-unsupervised-and-semi-supervised'],
  ['An aluminium part may have tight cracks under paint, and the paint must stay on. What do you consider first?', ['Penetrant testing', 'Magnetic particle testing', 'Eddy current array'], 2, 'Eddy current works through thin, non-conductive paint. Penetrant needs bare metal, and magnetic particle testing does not work on aluminium.', '141-choosing-an-ndt-method'],
  ['You lower the reject threshold on the defect score. What happens?', ['Fewer escapes, more false rejects', 'More escapes, fewer false rejects', 'Fewer of both'], 0, 'More parts are rejected, good and bad alike. Only better images or data reduce both errors together.', '182-acceptance-criteria-and-validation'],
  ['Measurements repeat closely but always read 0.05 mm too large. What does that mean?', ['Accurate, not repeatable', 'Repeatable, not accurate', 'Neither'], 1, 'The scatter is small but there is a constant offset, which calibration can often remove.', '122-dimensional-measurement-and-cmm-style-tasks'],
  ['A trial catches all 20 defective parts shown to it. What has it proved, with 95% confidence?', ['100% detection', 'At least about 86% detection', 'At least 95% detection'], 1, 'With no misses in 20, a true rate as low as 86% is still plausible. Proving 95% needs 59 parts with none missed.', '182-acceptance-criteria-and-validation'],
  ['You photograph each part from ten angles. How do you split the images for training and testing?', ['At random, image by image', 'By part, so all ten views stay together', 'Use every image for both'], 1, 'Views of one part look alike. If they are in both sets, the test measures memory and the result is too good.', '89-ai-practicalities'],
  ['Your camera has 2.74 µm pixels and you close the lens to F11 for more depth of field. What happens?', ['Fine detail softens', 'Nothing changes except brightness', 'The image gets sharper everywhere'], 0, 'At F11 the diffraction spot is about 15 µm wide, or more than five pixels. For this pixel size the limit is near F4.', '54-resolution-and-optics-sizing'],
  ['1% of parts are bad. The system finds 95% of them and rejects 2% of good parts. What share of rejects is really bad?', ['About 95%', 'About 80%', 'About 32%'], 2, 'In 10,000 parts, 95 bad and 198 good ones are rejected. Good parts are so common that even a small error rate dominates.', '182-acceptance-criteria-and-validation'],
  ['A flaw in a composite is twice as deep as the last one. How much later does it appear in flash thermography?', ['At the same time', 'About twice as late', 'About four times as late'], 2, 'Heat diffuses, so the time grows with the square of the depth. Contrast also falls sharply.', '142-principles-and-detection-zones'],
  ['A weld radiograph looks clean. Can you rule out cracks?', ['Yes, X-rays see the full volume', 'No, a crack tilted away from the beam may not show', 'Yes, if the detector is digital'], 1, 'A tight crack shows only when it lies close to the beam direction. Add another angle or ultrasonic testing.', '1433-group-c-subsurface-and-internal'],
];

export function quiz(host) {
  let picked = [];
  const body = h('div');
  const button = (label, onclick, cls = 'mv-button') => h('button', { type: 'button', class: cls, onclick }, label);

  function ask(n, moveFocus = true) {
    const [q, options, answer, why, slug] = QUESTIONS[n];
    const reply = h('div', { role: 'status' });
    const after = h('div');
    const buttons = options.map((o, i) => h('button', { type: 'button', onclick: () => {
      picked[n] = i;
      buttons.forEach((b, j) => { b.disabled = true; if (j === answer) { b.classList.add('mv-right'); b.prepend('✓ '); } else if (j === i) { b.classList.add('mv-wrong'); b.prepend('✗ '); } });
      reply.replaceChildren(h('p', {}, h('strong', {}, i === answer ? 'Correct. ' : 'Not quite. '), why, ' ', h('a', { href: link(slug), target: '_blank' }, 'Read more (new tab)')));
      const next = n + 1 < QUESTIONS.length ? button('Next question', () => ask(n + 1)) : button('See your score', finish);
      after.replaceChildren(next);
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: 'nearest' });
    } }, o));
    const title = h('legend', { tabindex: '-1' }, q);
    body.replaceChildren(progress(n + 1, QUESTIONS.length), h('fieldset', { class: 'mv-question' }, title, h('div', { class: 'mv-options' }, buttons), reply), after);
    if (moveFocus) title.focus();
  }

  function finish() {
    const missed = QUESTIONS.filter(([, , answer], n) => picked[n] !== answer);
    const title = h('h3', { tabindex: '-1' }, `You got ${QUESTIONS.length - missed.length} of ${QUESTIONS.length}`);
    body.replaceChildren(h('div', { class: 'mv-shortlist' }, title,
      missed.length ? h('p', {}, 'Worth another look:') : h('p', {}, 'All correct.'),
      missed.length > 0 && h('ul', {}, missed.map(([q, options, answer, , slug]) => h('li', {}, q, ' ', h('strong', {}, options[answer]), '. ', h('a', { href: link(slug) }, 'Read more')))),
      button('Try again', () => { picked = []; ask(0); })));
    title.focus();
  }

  host.replaceChildren(h('section', { class: 'mv-tool', 'aria-label': 'Quiz' }, body));
  ask(0, false);
}
