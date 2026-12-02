let input = await Bun.file("input.txt").text();
let i = 0;
let code = input.split(",").map(x => parseInt(x));
code[1] = 12
code[2] = 2

while(i < code.length) {
    let op = code[i];
    if(op == 1) {
        code[code[i + 3]] = code[code[i + 1]] + code[code[i + 2]]
        i += 4
    } else if(op == 2) {
        code[code[i + 3]] = code[code[i + 1]] * code[code[i + 2]]
        i += 4
    } else if(op == 99) break;
}

console.log(code[0])

let noun = 0
let verb = 0
let good = false

while(!good) {
    
    i = 0;
    code = input.split(",").map(x => parseInt(x));
    code[1] = noun
    code[2] = verb

    while(i < code.length) {
        let op = code[i];
        if(op == 1) {
            code[code[i + 3]] = code[code[i + 1]] + code[code[i + 2]]
            i += 4
        } else if(op == 2) {
            code[code[i + 3]] = code[code[i + 1]] * code[code[i + 2]]
            i += 4
        } else if(op == 99) break;
    }
    if(code[0] == 19690720) good = true

    else {
        if(verb == 99) {
            verb = 0
            noun++
        } else verb++
    }
}
console.log(`${noun}${verb}`)
