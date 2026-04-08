let redPosition = 0;
let greenPosition = 0;
let val
let active = 'red'; // whose turn
let steps = [];
let n = 0
let num = 0;
let currentX = 0;
let currentY = 0;
let redActive = false
let greenActive = false




//  cheat

let cheatValue = "";

let cheat = document.querySelector('.cheat');

// cheat.addEventListener("input", () => {
//   const digitsOnly = cheat.value.replace(/\D/g, '');
//   cheatValue = digitsOnly.slice(-1);
//   // console.log(cheatValue); 
// });


const dice = document.getElementById("dice");
const icon = {
  1: "class='fa-solid fa-dice-one '",
  2: "class='fa-solid fa-dice-two'",
  3: "class='fa-solid fa-dice-three'",
  4: "class='fa-solid fa-dice-four'",
  5: "class='fa-solid fa-dice-five'",
  6: "class='fa-solid fa-dice-six'"
};









const faces = {
  1: { x: 0, y: 0 },
  2: { x: 0, y: 180 },
  3: { x: 0, y: -90 },
  4: { x: 0, y: 90 },
  5: { x: -90, y: 0 },
  6: { x: 90, y: 0 }
};
function activatePawn(active, roll, redActive, greenActive) {
  if (active === 'red' && !redActive) {
    if (roll === 6 || roll === 1) {
      redActive = true;
      return { roll, redActive, greenActive };
    } else {
      return { roll: 0, redActive, greenActive };
    }
  }

  if (active === 'green' && !greenActive) {
    if (roll === 6 || roll === 1) {
      greenActive = true;
      return { roll, redActive, greenActive };
    } else {
      return { roll: 0, redActive, greenActive };
    }
  }

  // No activation logic needed, return current state
  return { roll, redActive, greenActive };
}


function rollDice() {

  let roll
  n = Number(val)



  if (n <= 6 && n >= 0) {
    roll = n
    n = -1
    val = -1


  }
  if (cheatValue !== '') {
    roll = parseInt(cheatValue);
  } else {
    roll = Math.floor(Math.random() * 6) + 1;
  }



  const rotation = faces[roll];

  const extraX = 360 * Math.floor(Math.random() * 4 + 1);
  const extraY = 360 * Math.floor(Math.random() * 4 + 1);

  // Calculate new rotation
  currentX = extraX + rotation.x;
  currentY = extraY + rotation.y;

  dice.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
  const result = activatePawn(active, roll, redActive, greenActive);
  redActive = result.redActive;
  greenActive = result.greenActive;


  return result.roll

}

function createFaces() {

  for (let i = 1; i <= 6; i++) {
    const face = document.createElement("div");
    face.className = `face${i}`;
    face.innerHTML = `<i ${icon[i]} > </i>`;
    dice.appendChild(face);
  }
}
createFaces();



// --- Draw ludo Board ---
function ludoboard() {
  const main1 = document.querySelector('.main1');
  main1.innerHTML = '';
  let indexCount = 1;

  for (let i = 1; i <= 10; i++) {
    let row = document.createElement('div');
    row.classList.add('row');
    if (i % 2 === 0) row.classList.add('row-revers');

    for (let j = 1; j <= 10; j++) {
      row.innerHTML += `
        <div class='box' data-index="${indexCount}">
          <i class="fa-solid  fa-location-dot fa-2xl icoon" data-index="${indexCount}" style="color: #ff0015ff; display: none;"></i>
          <i class="fa-solid  fa-location-dot fa-2xl greenicoon" data-index="${indexCount}" style="color: #00ff6aff; display: none;"></i>
        </div>`;
      indexCount++;
    }
    main1.appendChild(row);
  }


  document.querySelectorAll('.icoon').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.greenicoon').forEach(el => el.style.display = 'none');
}

// --- Dice Roll  ---
function fundise() {
  const diceElement = document.querySelector('.scene');
  diceElement.addEventListener('click', () => {
    diceElement.style.pointerEvents = 'none';
console.log("sad");



    num = rollDice()
    let redgoata = document.querySelector('.redgoat')
    let greengoata = document.querySelector('.greengoat')
    if (active == 'red') {
      redgoata.classList.add('fa-beat')
      greengoata.classList.remove('fa-beat')
    }
    else if (active = 'green') {
      greengoata.classList.add('fa-beat')
      redgoata.classList.remove('fa-beat')
    }

    if (active == 'red' && redActive) {

      setTimeout(() => {
        redgoata.style.display = 'none'
      }, 900);
    }
    else if (active == 'green' && greenActive) {
      setTimeout(() => {
        greengoata.style.display = 'none'
      }, 900);
    }


    let nextPos
    let currentPos

    currentPos = active === 'red' ? redPosition : greenPosition;
    if (active == 'red' && redActive) {
      nextPos = currentPos + num;
      if (nextPos > 100) nextPos = currentPos; // can't move past 100

      steps = [];
      for (let i = currentPos + 1; i <= nextPos; i++) {
        steps.push(i);
      }
    }
    else if (active == 'green' && greenActive) {
      nextPos = currentPos + num;
      if (nextPos > 100) nextPos = currentPos; // can't move past 100

      steps = [];
      for (let i = currentPos + 1; i <= nextPos; i++) {
        steps.push(i);
      }
    }
    else {

    }

    const icoon = document.querySelectorAll('.icoon');
    const greenicoon = document.querySelectorAll('.greenicoon');

    // move goat
    function animateGoat(stepIndex) {
      if (stepIndex >= steps.length) {
        handleJumps(steps.length ? steps[steps.length - 1] : (active === 'red' ? redPosition : greenPosition));
        return;
      }

      const pos = steps[stepIndex];

      const icoon = document.querySelectorAll('.icoon');
      const greenicoon = document.querySelectorAll('.greenicoon');

      if (active === 'red' && redActive) {
        // Hide icons
        icoon.forEach((el, idx) => {
          el.style.display = (idx === pos - 1) ? 'block' : 'none';
          el.classList.add('fa-beat')
          el.classList.remove('fa-beat')
        });
        greenicoon.forEach((el) => {
          el.classList.remove('fa-beat')
          el.classList.add('fa-beat')
        });
      } else if (active === 'green' && greenActive) {
        icoon.forEach((el) => {
          el.classList.remove('fa-beat')
          el.classList.add('fa-beat')
        });

        greenicoon.forEach((el, idx) => {
          el.style.display = (idx === pos - 1) ? 'block' : 'none';
          el.classList.add('fa-beat')
          el.classList.remove('fa-beat')
        });

      }

      setTimeout(() => animateGoat(stepIndex + 1), 300);
    }

    setTimeout(() => {
      animateGoat(0);
    }, 1200);

    //  snakes or ladders jumps
    function handleJumps(pos) {
      const jumps = {
        // leader
        1: [19, 22, 38],
        4: [5, 15, 14],
        9: [12, 30, 31],
        21: [40, 42],
        28: [34, 46, 55, 65, 77, 84],
        51: [52, 68, 67],
        72: [90, 91],
        80: [81, 99],
        // snake
        98: [83, 82, 79],
        95: [96, 86, 75],
        93: [92, 89, 73],
        87: [75, 65, 55, 45, 36],
        64: [63, 59, 60],
        62: [63, 58, 43, 38, 22, 23, 18, 19],
        54: [53, 48, 34],
        17: [16, 6, 7]
      };

      const jumpPath = jumps[pos];
      if (!jumpPath) {
        updatePosition(pos);
        checkWin();
        return;
      }
      let i = 0;

      function move() {
        if (i >= jumpPath.length) {
          // last position after jump 
          updatePosition(jumpPath[jumpPath.length - 1]);
          checkWin();
          return;
        }
        let current = jumpPath[i++];
        updatePosition(current);
        setTimeout(move, 200);
      }
      move();

      function updatePosition(currentPos) {
        if (active === 'red' && redActive) {
          redPosition = currentPos;
        } else if (active === 'green' && greenActive) {
          greenPosition = currentPos;
        }

        const icoon = document.querySelectorAll('.icoon');
        const greenicoon = document.querySelectorAll('.greenicoon');
        if (active === 'red' && redActive) {
          icoon.forEach((el, idx) => {
            el.style.display = (idx === redPosition - 1) ? 'block' : 'none';
          });
          if (greenicoon[greenPosition - 1]) {
            greenicoon[greenPosition - 1].style.display = 'block';
          }
        } else if (active == 'green' && greenActive) {
          greenicoon.forEach((el, idx) => {
            el.style.display = (idx === greenPosition - 1) ? 'block' : 'none';
          });
          if (icoon[redPosition - 1]) {
            icoon[redPosition - 1].style.display = 'block';
          }
        }
      }
    }
    function checkWin() {
      const pos = active === 'red' ? redPosition : greenPosition;

      if (pos === 100) {
        setTimeout(() => {
          document.querySelector('.win').style.display = 'flex';
          let you = document.querySelector('.you')
          you.innerHTML = ''
          you.innerHTML = `✨${active.toUpperCase()}  Win the match✨ `

          let replay = document.querySelector('.replay')

          replay.addEventListener("click", () => {
            document.querySelector('.win').style.display = 'none';
            resetGame()
          }
          )
        }, 300);
      } else {
        // Switch turn
        active = active === 'red' ? 'green' : 'red';
        num = 0
        diceElement.style.pointerEvents = 'auto';
      }
    }
    // Reset game 
    function resetGame() {
      redPosition = 0;
      greenPosition = 0;
      active = 'red';
      redActive = false
      greenActive = false
      document.querySelectorAll('.icoon, .greenicoon').forEach(el => (el.style.display = 'none'));
      diceElement.style.pointerEvents = 'auto';

      let greengoata = document.querySelector('.greengoat')
      greengoata.style.display = 'block';

      let redgoata = document.querySelector('.redgoat')
      redgoata.style.display = 'block'
    }

    cheatValue = ''
  });
}



ludoboard();
fundise();