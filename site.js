'use strict'
const byId = id => document.getElementById(id)
function selector(id, update) {
  const options = Array.from(byId(id).querySelectorAll('button'))
  options.forEach((item, index) => item.addEventListener('click', () => {
    options.forEach(b => b.setAttribute('aria-pressed', b === item))
    update(index)
  }))
}

// This small example illustrates the protocol independently of the scored recordings.
const slots = ['Morning', 'Morning', 'Evening', 'Noon', 'Noon', 'Evening']
const hints = [
  byId('hint').textContent,
  'Moving Show 1 to noon changes its time and the comparison. The evening list stays the same.',
  'Moving Show 2 to the evening changes the list. Neither of the other two answers depends on Show 2.'
]
function answers(s) {
  const evening = s.flatMap((slot, i) => slot === 'Evening' ? [String(i + 1)] : [])
  return [s[0], 'Shows ' + new Intl.ListFormat('en').format(evening), s[0] === s[3] ? 'Yes' : 'No']
}
function demo(edit) {
  const history = slots.slice()
  if (edit === 1) history[0] = 'Noon'
  if (edit === 2) history[1] = 'Evening'
  byId('shows').innerHTML = history.map((slot, i) =>
    '<div class="show ' + (slots[i] !== slot ? 'moved' : '') + '">Show ' + (i + 1) +
    '<span class="' + slot + '">' + slot + '</span></div>').join('')
  const output = answers(history)
  document.querySelectorAll('.task').forEach((task, i) => {
    const change = output[i] !== answers(slots)[i]
    task.querySelector('b').textContent = output[i]
    task.querySelector('em').textContent = !edit ? '' : change ? 'Change' : 'Hold'
    task.classList.toggle('changed', change)
  })
  byId('hint').textContent = hints[edit]
}
selector('history', demo)
demo(0)

// Each row holds Main and Held-out percentages in Action, Joint, Change, Hold, Triple order.
const scores = [
  ['Screen', 'Final screen only', [0.1,0,0,0,0], [0.7,0,0,0.7,0]],
  ['Note', '200 characters', [36.4,24.7,22.6,27,19.2], [27.1,13.3,10.2,13.4,6.7]],
  ['U8', 'Uniform · 8 frames', [14.8,0,8.4,10.9,7.8], [17.8,0,12,14.2,10]],
  ['U16', 'Uniform · 16 frames', [53.4,40.6,46.4,49.7,44.4], [60.7,48,54.8,53,52]],
  ['U32', 'Uniform · 32 frames', [85.9,78.3,77.9,83.6,77.5], [87.3,79.3,81.9,82.1,80]],
  ['P16', 'Pyramid · 16 frames', [11.7,0,5.3,6.9,4.4], [12.4,0.7,4.8,6.7,4]]
]
const denominators = [[1080,360,416,304,360],[450,150,166,134,150]]
const definitions = [
  ['The application stored the correct value for an individual request.', 'requests'],
  ['All three requests succeeded using the same frozen memory.', 'recordings'],
  ['Both writes were correct when an edit required a different action.', 'pairs'],
  ['Both writes were correct when an edit left the required action unchanged.', 'pairs'],
  ['One request succeeded on the original history and both edits.', 'triples']
]
let split = 0, metric = 0
function draw() {
  const value = (i, m) => scores[i][2 + split][m].toFixed(1) + '%'
  byId('finding').textContent = 'With 32 evenly spaced frames, the reader completed ' + value(4, 0) +
    ' of individual requests across ' + (split ? '8 held-out' : '15 main') +
    ' applications. All three requests succeeded together on ' + value(4, 1) + ' of recordings.'
  byId('definition').textContent = definitions[metric][0] + '  (' +
    denominators[split][metric].toLocaleString('en-US') + ' ' + definitions[metric][1] + ')'
  byId('bars').innerHTML = scores.map(([name, detail], i) =>
    '<div class="bar"><b>' + name + '</b><small>' + detail + '</small>' +
    '<div class="track"><div style="width:' + value(i, metric) + '"></div></div>' +
    '<strong>' + value(i, metric) + '</strong></div>').join('')
}
selector('split', index => { split = index; draw() })
selector('metric', index => { metric = index; draw() })
draw()
