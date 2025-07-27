let box_number = 0;
let icon = [
    { icondot: 'class="fa-solid fa-dice-one fa-2xl point" style="font-size: 60px;"' },
    { icondot: 'class="fa-solid fa-dice-two fa-2xl point" style="font-size: 60px;"' },
    { icondot: 'class="fa-solid fa-dice-three fa-2xl point" style="font-size: 60px;"' },
    { icondot: 'class="fa-solid fa-dice-four fa-2xl point" style="font-size: 60px;"' },
    { icondot: 'class="fa-solid fa-dice-five fa-2xl point" style="font-size: 60px;"' },
    { icondot: 'class="fa-solid fa-dice-six fa-2xl point" style="font-size: 60px;"' }
];

function ludoboard() {
    let indexCount = 1;
    let main1 = document.querySelector('.main1');
    main1.innerHTML = ''; // Clear previous board

    for (let i = 1; i < 11; i++) {
        let row = document.createElement('div');
        row.classList.add('row');
        if (i % 2 === 0) {
            row.classList.add('row-revers');
        }

        for (let j = 1; j < 11; j++) {
            row.innerHTML += `
                <div class='box' data-index="${indexCount}">
                    <i class="fa-solid fa-droplet fa-rotate-180 fa-2xl icoon" data-index="${indexCount}" style="color: #ff0000; display: none;"></i>
                </div>`;
            indexCount++;
        }

        main1.appendChild(row);
    }

    // Load Dice Icons
    let dise = document.querySelector('.dise');
    dise.innerHTML = '';
    icon.forEach((icons) => {
        dise.innerHTML += `<i ${icons.icondot}></i>`;
    });

    // Hide all icons initially
    document.querySelectorAll('.icoon').forEach(el => {
        el.style.display = 'none';
    });
}

function fundise() {
    ludoboard();

    document.querySelector('.dise').addEventListener('click', () => {
        document.querySelector('.goatbox').style.display = 'none';

        // Roll the dice
        let num = Math.floor(Math.random() * 6) + 1;

        // Show correct dice face
        let point = document.querySelectorAll('.point');
        point.forEach(p => p.style.display = 'none');
        point[num - 1].style.display = 'block';

        // Calculate new position
        let result = box_number + num;
        if (result <= 100) {
            box_number = result;
        }

        if (box_number === 100) {
            alert('You win the match!');
            return;
        }

        // Animate goat movement
        let icoon = Array.from(document.querySelectorAll('.icoon'));
        let steps = [];
        for (let i = box_number - num; i < box_number; i++) {
            steps.push(i);
        }

        function animateGoat(stepIndex) {
            if (stepIndex >= steps.length) {
                handleSnakesAndLadders();
                return;
            }

            icoon.forEach(icon => icon.style.display = 'none');
            if (steps[stepIndex] >= 0) {
                icoon[steps[stepIndex]].style.display = 'block';
            }

            setTimeout(() => {
                animateGoat(stepIndex + 1);
            }, 300);
        }

        animateGoat(0);

        function handleSnakesAndLadders() {
            const jumps = {
                // Ladders
                1: 38, 4: 14, 9: 31, 21: 42, 28: 84, 51: 67, 72: 91, 80: 99,
                // Snakes
                98: 79, 95: 75, 93: 73, 87: 36, 64: 60, 62: 19, 54: 34, 17: 7
            };

            if (jumps[box_number]) {
                box_number = jumps[box_number];
                icoon.forEach(icon => icon.style.display = 'none');
                let target = icoon[box_number - 1];
                if (target) {
                    target.style.display = 'block';
                }
            }
        }
    });
}

fundise();
