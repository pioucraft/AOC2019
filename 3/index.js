let input = (await Bun.file("input.txt").text()).slice(0, -1);

let is = input.split("\n")[0].split(",")
let js = input.split("\n")[1].split(",")
let ci = [0, 0]
let cj = [0, 0]
let iss = [ci]
let jss = [cj]

for(let i = 0; i < is.length; i++) {
    for(let j = 0; j < parseInt(is[i].slice(1)); j++) {
        if(is[i][0] == "U") {
            iss.push([iss[iss.length - 1][0] + 1, iss[iss.length - 1][1]])
        }
        else if(is[i][0] == "D") {
            iss.push([iss[iss.length - 1][0] - 1, iss[iss.length - 1][1]])
        }
        else if(is[i][0] == "R") {
            iss.push([iss[iss.length - 1][0], iss[iss.length - 1][1] + 1])
        }
        else if(is[i][0] == "L") {
            iss.push([iss[iss.length - 1][0], iss[iss.length - 1][1] - 1])
        }
    }
}


for(let i = 0; i < js.length; i++) {
    for(let j = 0; j < parseInt(js[i].slice(1)); j++) {
        if(js[i][0] == "U") {
            jss.push([jss[jss.length - 1][0] + 1, jss[jss.length - 1][1]])
        }
        else if(js[i][0] == "D") {
            jss.push([jss[jss.length - 1][0] - 1, jss[jss.length - 1][1]])
        }
        else if(js[i][0] == "R") {
            jss.push([jss[jss.length - 1][0], jss[jss.length - 1][1] + 1])
        }
        else if(js[i][0] == "L") {
            jss.push([jss[jss.length - 1][0], jss[jss.length - 1][1] - 1])
        }
    }
}

let min = Infinity;
for(let i = 1; i < iss.length; i++) {
    for(let j = 1; j < jss.length; j++) {
        if(iss[i][0] == jss[j][0] && iss[i][1] == jss[j][1] && Math.abs(iss[i][0]) + Math.abs(iss[i][1]) < min) min = Math.abs(iss[i][0]) + Math.abs(iss[i][1])
    }
    if(i % 1000 == 0) console.log(i / iss.length * 100 + "%")
}

console.log(min)

for(let i = 1; i < iss.length; i++) {
    for(let j = 1; j < jss.length; j++) {
        if(iss[i][0] == jss[j][0] && iss[i][1] == jss[j][1] && Math.abs(iss[i][0]) + Math.abs(iss[i][1]) < min) {
            console.log(j + i)
            idkwhatsthefunctionnamebuthemexitidk()
        }
    }
    if(i % 1000 == 0) console.log(i / iss.length * 100 + "%")
}
