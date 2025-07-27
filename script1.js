
let box_number = 0
let set

let icon = [
    { icondot: ' class="fa-solid fa-dice-three fa-2xl point" style="font-size: 60px;"' },
    { icondot: ' class="fa-solid fa-dice-two fa-2xl point" style="font-size: 60px;"' },
    { icondot: ' class="fa-solid fa-dice-four fa-2xl point" style="font-size: 60px;"' },
    { icondot: ' class="fa-solid fa-dice-one fa-2xl point" style="font-size: 60px;"' },
    { icondot: ' class="fa-solid fa-dice-five fa-2xl point" style="font-size: 60px;"' },
    { icondot: ' class="fa-solid fa-dice-six fa-2xl point" style="font-size: 60px;"' },


]
let indexCount = 1


function ludoboard() {
    let main1 = document.querySelector('.main1')
    for (let i = 1; i < 11; i++) {
        let row = document.createElement('div')
        row.classList.add('row')
        if (i % 2 === 0) {
            row.classList.add('row-revers');
        } else {
            row.classList.remove('row-revers');
        }

        for (let j = 1; j < 11; j++) {
            row.innerHTML += `
        <div class='box' data-index=${indexCount} >    <i class="fa-solid fa-droplet fa-rotate-180 fa-2xl icoon " data-index=${indexCount} style="color: #ff0000;"></i> </div>
        `
            indexCount++
        }
        main1.appendChild(row)

    }
    let dise = document.querySelector('.dise')
    dise.innerHTML = ''

    icon.forEach((icons) => {
        dise.innerHTML += `
    <i ${icons.icondot} > </i>`
    })

}

function fundise() {
    ludoboard()

    document.querySelector('.dise').addEventListener('click', () => {
        document.querySelector('.goatbox').style.display = 'none'
        // let num = Math.floor(Math.random() * 7)
                                          let num = 4
        if (num > 0) {
            num = num
        }
        else {
            num = 6
        }

                //                point control dise 1 to 6 

        let point = document.querySelectorAll('.point')

        let point_value = point[num - 1]
        let result = box_number + num

        if (result <= 100) {
            // console.log('hgfhfhgdfhdgfh')
            box_number += num
        }
        else {
            box_number = box_number
        }

        if (box_number == 100) {
            alert('you win the match')
        }
        // console.log(box_number + 'uyg');

        // console.log(num == point_value);
        point.forEach(points => {

            points.style.display = 'none'
        })
        point_value.style.display = 'block'

        let icoon = Array.from(document.querySelectorAll('.icoon'))

        

        for (let i = box_number - num, j = 0; i < box_number; i++, j++) {
             set = setTimeout(() => {
                for (let index = 0; index < icoon.length; index++) {
                    const element = icoon[index];
                    element.style.display = 'none'
                }
                icoon[i].style.display = 'block'
            }, j * 500);


        }

        //  if (box_number === 1) {
        //     box_number = 38;
        // }
        let jumps = {
            // leader
            1: 38,
            4: 14,
            9: 31,
            21: 42,
            28: 84,
            51: 67,
            72: 91,
            80: 99,

            //  snake
            98: 79,
            95: 75,
            93: 73,
            87: 36,
            64: 60,
            62: 19,
            54: 34,
            17: 7,
        };
        // console.log(jumps[box_number]);
        // let box_get = icoon[0]
        let box_get = icoon[box_number - 1]
        // console.log(box_number)
        if (box_number <= 100) {
            box_number = box_number
            // for (let index = 0; index < icoon.length; index++) {
            //     const element = icoon[index];
            //     element.style.display = 'none'
            // }
            if (jumps[box_number]) {
                clearTimeout(set)
                box_number = jumps[box_number];
                icoon[box_number-1]
                console.log(box_number);
                icoon[box_number-1].style.display='block'
                console.log(icoon[box_number-1])        
            //    let b = document.querySelectorAll('.icoon')
            //     b[1].style.display='block'
            //     console.log(b[1]);
                
                
            }
             
                
        }
    })

}
fundise()

