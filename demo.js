'use strict'
;(() => {
  // Times are relative to each continuous excerpt. Each practice answer cites visible evidence.
  const clips = [
    {
      file: 'tea', title: 'A team revises its tea break plans', type: 'AI-simulated · 49 s',
      cues: [
        [0, 'Twelve people are expected. One snack each, outside the small meeting room.'],
        [11.6, ''], [11.72, 'Two colleagues avoid dairy. The cream buns won’t work for them.'],
        [22.76, ''], [22.88, 'Four red bean rice balls are available. Swap two for buns and keep two in reserve.'],
        [36.04, 'The meeting room entrance is busy. Move refreshments to the pantry and separate the two foods.'],
        [47.16, 'Lan will plate the rice balls separately and label them dairy-free.']
      ],
      tasks: [
        ['Where should the delivery go now?', ['Meeting room entrance','Pantry','Kitchen'], 1, [[39,'The collection point moved to the pantry.']]],
        ['How many rice balls should stay in reserve?', ['Two','Four','Six'], 0, [[27,'Of the four available, two replace buns and two stay in reserve.']]],
        ['How many snacks are needed for the group?', ['8','10','12'], 2, [[3,'Twelve guests need one snack each. The substitutions do not change that total.']]]
      ],
      lesson: 'The location changed. The headcount still came from the first message.'
    },
    {
      file: 'calendar', title: 'A library plans a story session', type: 'AI-simulated · 50 s',
      cues: [
        [0, 'Six families will join at 3 pm. Guided reading lasts about 40 minutes, then families browse freely.'],
        [11.04,''], [12.24, 'The tables can be cleared at 2:15 pm. Floor cushions can go down after that.'],
        [23.96,''], [25.16, 'Qiao can lead the reading from 2:30 to 4 pm, then needs to leave for another room.'],
        [36.88,''], [38.12, 'Yu is free from 3:30 to 4:30 pm to put away cushions and return books after browsing.'],
        [49.84,'']
      ],
      tasks: [
        ['Enter the earliest time to lay out cushions.', ['2 pm','2:15 pm','2:30 pm'], 1, [[16,'The tables must be cleared first.']]],
        ['How many families should the host expect?', ['Four','Five','Six'], 2, [[3,'The booking mentions six families.']]],
        ['When are both helpers available?', ['3:30–4 pm','3–3:30 pm','4–4:30 pm'], 0, [[29,'Qiao is available until 4 pm.'],[42,'Yu is available from 3:30 pm. Their overlap is 30 minutes.']]]
      ],
      lesson: 'The overlap requires two separate calendar pop-ups. Neither one shows the answer by itself.'
    },
    {
      file: 'wiki', title: 'A conservator checks a repair log', type: 'Controlled · 45 s',
      cues: [
        [0,'Record 01 · Paper repair'],[7.44,'Work index · Routine archive entries'],[8.28,'Action menu'],
        [9.84,'Work index · Routine archive entries'],[11.56,'Action menu'],
        [14.96,'Record 02 · Paper repair'],[23.08,'Work index · Routine archive entries'],
        [24.12,'Action menu'],[25.64,'Work index · Routine archive entries'],[27.4,'Action menu'],
        [31.04,'Record 03 · Cleaning and mold removal'],[39.12,'Work index · Routine archive entries'],
        [40.04,'Action menu'],[41.6,'Work index · Routine archive entries'],[43.24,'Action menu']
      ],
      tasks: [
        ['Enter the treatment for record 03.', ['Mold removal and cleaning','Paper repair','Rebinding'], 0, [[34,'Record 03 lists cleaning and mold removal.']]],
        ['Which records need paper repair?', ['01 and 03','02 and 03','01 and 02'], 2, [[3,'Record 01 lists paper repair.'],[18,'Record 02 repeats the treatment.']]],
        ['Do records 02 and 03 need the same treatment?', ['Yes','No','No treatment listed'], 1, [[19,'Record 02 needs paper repair.'],[35,'Record 03 needs cleaning and mold removal.']]]
      ],
      lesson: 'The index changes a large area of the screen. The useful change fits on a single line.'
    },
    {
      file: 'archive', title: 'An archivist links records to codes', type: 'Controlled · 35 s',
      cues: [
        [0,'Action menu'],[.8,'Record 01 · Waterworks negatives · H29'],[3.2,'Action menu'],
        [15.24,'Record 02 · Salt administration letters · V05'],[17.84,'Action menu'],
        [30.2,'Record 03 · Theater drawings · D18'],[33.4,'Action menu']
      ],
      tasks: [
        ['Enter the code for the letters.', ['D18','V05','H29'], 1, [[16.5,'The letters appear under V05.']]],
        ['Which item belongs under H29?', ['Waterworks negatives','Theater drawings','Salt administration letters'], 0, [[1.6,'The first record pairs H29 with the negatives.']]],
        ['Which codes belong to drawings and letters, in that order?', ['V05, D18','H29, V05','D18, V05'], 2, [[31.5,'The drawings carry D18.'],[16,'The letters carry V05.']]]
      ],
      lesson: 'The menu occupies most of the clip. Each useful code is visible for only a few seconds.'
    }
  ]
  const el = id => document.getElementById(id)
  const video = el('clip'), note = el('memoryNote')
  let current, phase, speed = 2
  function group(id, onClick) {
    const buttons = [...el(id).querySelectorAll('button')]
    buttons.forEach((button, index) => button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b === button))
      onClick(index)
    })
  }
  function updateCaption() {
    const cue = current.cues.filter(c => c[0] <= video.currentTime).pop()
    el('translation').textContent = cue?.[1] || 'Switching views…'
  }
  function count() {
    const chars = Array.from(note.value)
    if (chars.length > 60) note.value = chars.slice(0,60).join('')
    el('count').textContent = Array.from(note.value).length + ' / 60'
  }
  function mode(name) {
    phase = name
    for (const state of ['observe','quiz','review']) el(state).hidden = phase !== state
    note.readOnly = phase !== 'observe'
    el('again').hidden = phase === 'observe'
    video.hidden = el('translations').hidden = el('playControls').hidden = phase === 'quiz'
    el('cover').hidden = phase !== 'quiz'
    el('loadError').hidden = !video.error || phase === 'quiz'
    el('demo').dataset.phase = phase
  }
  function start(index) {
    video.pause()
    current = clips[index]
    el('scene').textContent = current.title
    el('clipType').textContent = current.type
    video.poster = 'demo/' + current.file + '.jpg'
    el('fileLink').href = video.src = 'demo/' + current.file + '.mp4'
    video.defaultPlaybackRate = video.playbackRate = speed
    video.load()
    note.value = ''
    count()
    el('choices').replaceChildren()
    el('explain').replaceChildren()
    mode('observe')
    updateCaption()
  }
  note.oninput = e => { if (!e.isComposing) count() }
  note.oncompositionend = count
  video.ontimeupdate = video.onseeked = updateCaption
  video.onloadedmetadata = () => { video.playbackRate = speed; updateCaption() }
  video.onerror = () => { el('loadError').hidden = phase === 'quiz' }
  group('clips', i => { if (current !== clips[i]) start(i) })
  group('speeds', i => { speed = i + 1; video.defaultPlaybackRate = video.playbackRate = speed })
  video.onratechange = () => {
    speed = video.playbackRate
    el('speeds').querySelectorAll('button').forEach((b,i) => b.setAttribute('aria-pressed', i + 1 === speed))
  }
  el('restart').onclick = () => { video.currentTime = 0; video.play().catch(() => {}) }
  el('again').onclick = () => { start(clips.indexOf(current)); el('scene').scrollIntoView({block:'center'}) }
  el('freeze').onclick = () => {
    video.pause()
    count()
    if (document.pictureInPictureElement === video) document.exitPictureInPicture().catch(() => {})
    el('choices').innerHTML = current.tasks.map(([q, options], i) =>
      '<fieldset><legend>' + (i + 1) + '. ' + q + '</legend>' +
      options.map((o,j) => '<label><input type="radio" required name="q' + i + '" value="' + j + '">' + o + '</label>').join('') +
      '</fieldset>').join('') + '<button class="solid" type="submit">Check answers</button>'
    mode('quiz')
    el('questionTitle').focus({preventScroll:true})
    el('memo').scrollIntoView({block:'nearest'})
  }
  el('choices').onsubmit = e => {
    e.preventDefault()
    const answers = new FormData(e.target)
    let points = 0
    current.tasks.forEach(([question, options, correct, evidence], i) => {
      const choice = Number(answers.get('q'+i))
      const ok = choice === correct
      if (ok) points++
      const block = document.createElement('div')
      block.className = 'outcome ' + (ok ? 'right' : 'missed')
      block.innerHTML = '<p>' + question + '</p><strong>' + (ok ? '✓ ' : '') + options[correct] +
        '</strong>' + (ok ? '' : '<p>You chose ' + options[choice] + '</p>')
      evidence.forEach(([second, text]) => {
        const link = document.createElement('button')
        link.textContent = '▶ 0:' + String(Math.floor(second)).padStart(2, '0') + '  ' + text
        link.onclick = () => {
          video.pause()
          video.currentTime = second
          video.scrollIntoView({block:'center'})
        }
        block.append(link)
      })
      el('explain').append(block)
    })
    el('score').textContent = points + ' of 3 correct'
    el('lesson').textContent = current.lesson + ' Select a timestamp to inspect the evidence.'
    mode('review')
    el('score').focus({preventScroll:true})
    el('scene').scrollIntoView({block:'start'})
  }
  start(0)
})()
