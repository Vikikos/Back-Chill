function createPiano(octaveAmount = 3) {
    const whiteKeysCount = 7;
    const blackKeysCount = 5;

    const whiteKeysTotal = whiteKeysCount * octaveAmount;
    const blackKeysTotal = blackKeysCount * octaveAmount;

    const divBg = document.querySelector('#bgColors');

    const whiteKeysContainer = document.createElement('div');
    whiteKeysContainer.classList.add('whiteKeysContainer');

    for (let i = 1; i <= whiteKeysTotal; i++) {
        const whiteKey = document.createElement('div');
        whiteKey.classList.add('whiteKey');
        whiteKeysContainer.appendChild(whiteKey);
    }

    const blackKeysContainer = document.createElement('div');
    blackKeysContainer.classList.add('blackKeysContainer');

    for (let i = 1; i <= blackKeysTotal; i++) {
        const blackKey = document.createElement('div');
        blackKey.classList.add('blackKey');
        blackKeysContainer.appendChild(blackKey);
    }

    divBg.appendChild(whiteKeysContainer);
    divBg.appendChild(blackKeysContainer);
}

function getKey(note) {
  const whiteKeys = document.querySelectorAll('.whiteKey');
  const blackKeys = document.querySelectorAll('.blackKey');

  const isBlack = note.includes('#');

  let cleanNote = note.replace('#', '');

  if (cleanNote.includes('*')) {
    const [key, octave] = cleanNote.split('*').map(Number);

    if (isBlack) {
      const index = (octave - 1) * 5 + key - 1;
      return blackKeys[index];
    }

    const index = (octave - 1) * 7 + key - 1;
    return whiteKeys[index];
  }

  const key = Number(cleanNote);

  if (isBlack) {
    return blackKeys[key - 1];
  }

  return whiteKeys[key - 1];
}

const silentNight = [
    '6', '6',
    '7', '2*2', '4#',

    '4*2#', '6*2',
    '5*2', '4*2#', '2*2',

    '6', '6#',
    '7', '6', '4#',

    '3*2', '3*2',
    '2*2', '2*2',

    '4*3', '3*3',
    '7', '6', '4#',

    '3*2', '3*2',
    '2*2', '4*2#', '3*2#', '2*2',
];

function playSong(sequence, interval = 1000, pressTime = 300) {
  sequence.forEach((note, i) => {
    setTimeout(() => {
      const key = getKey(note);

      if (!key) return;

      const pressClass = key.classList.contains('blackKey')
        ? 'press-black'
        : 'press-white';

      key.classList.add(pressClass);

      setTimeout(() => {
        key.classList.remove(pressClass);
      }, pressTime);
    }, i * interval);
  });
}

function startRandomKeys(interval = 1500, pressTime = 300) {
  const keys = [
    ...document.querySelectorAll('.whiteKey'),
    ...document.querySelectorAll('.blackKey'),
  ];

  return setInterval(() => {
    const key = keys[Math.floor(Math.random() * keys.length)];

    const pressClass = key.classList.contains('blackKey')
      ? 'press-black'
      : 'press-white';

    key.classList.add(pressClass);

    setTimeout(() => {
      key.classList.remove(pressClass);
    }, pressTime);
  }, interval);
}

