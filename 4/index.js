let input = (await Bun.file("input.txt").text()).slice(0, -1);
let start = parseInt(input.split("-")[0])
let end = parseInt(input.split("-")[1])

function getNumberPos(istr, pos) {
    return parseInt(istr.slice(pos, pos+1))
}


let count = 0;
for(let i = start; i <= end; i++) {
    let istr = i.toString()
    let nonDecreasingPairs = getNumberPos(istr, 0) <= getNumberPos(istr, 1) && getNumberPos(istr, 0) <= getNumberPos(istr, 1) && getNumberPos(istr, 1) <= getNumberPos(istr, 2) && getNumberPos(istr, 2) <= getNumberPos(istr, 3) && getNumberPos(istr, 3) <= getNumberPos(istr, 4) && getNumberPos(istr, 4) <= getNumberPos(istr, 5)
    let hasPair = false
    for(let j = 0; j < 10; j++) {
        if(istr.includes(`${j}${j}`)) hasPair = true
    }
    if(nonDecreasingPairs && hasPair)  {
        count++
    }
}

console.log(count)

count = 0;
for(let i = start; i <= end; i++) {
    let istr = i.toString()
    let nonDecreasingPairs = getNumberPos(istr, 0) <= getNumberPos(istr, 1) && getNumberPos(istr, 0) <= getNumberPos(istr, 1) && getNumberPos(istr, 1) <= getNumberPos(istr, 2) && getNumberPos(istr, 2) <= getNumberPos(istr, 3) && getNumberPos(istr, 3) <= getNumberPos(istr, 4) && getNumberPos(istr, 4) <= getNumberPos(istr, 5)
    let hasPair = false
    for(let j = 0; j < 10; j++) {
        if(istr.includes(`${j}${j}`) && !istr.includes(`${j}${j}${j}`)) hasPair = true
    }
    if(nonDecreasingPairs && hasPair)  {
        count++
    }
}

console.log(count)
