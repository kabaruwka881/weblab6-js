const sizeMatrix = 8
const trueKeyNumberOne = [
  [false, false, true, true, true, false, true, true],
  [true, true, true, false, true, false, true, true],
  [true, true, true, true, true, true, true, true],
  [true, false, true, false, true, false, true, false],
  [true, true, true, true, true, true, true, false],
  [false, true, true, false, true, false, true, true],
  [true, false, true, true, true, false, true, false],
  [true, true, true, true, true, true, true, true],
];

const trueKeyNumberTwo = [
  [false, false, true, true, true, false, true, true],
  [true, true, true, true, false, true, false, true],
  [true, true, true, true, true, false, true, false],
  [true, true, true, true, false, false, false, true],
  [false, true, true, true, true, false, true, true],
  [true, false, true, true, true, true, true, true],
  [true, true, false, true, true, true, true, false],
  [true, true, true, false, true, true, true, true]
];

const trueKeyNumberThree = [
  [true, true, true, true, true, false, true, false],
  [false, true, false, true, true, true, false, false],
  [true, true, true, true, true, false, true, true],
  [true, true, false, true, false, false, true, false],
  [true, false, true, true, true, true, false, false],
  [true, true, true, true, true, true, false, true],
  [true, true, true, true, true, true, true, true],
  [true, true, true, true, true, false, true, true]
];

const trueKeyNumberFour = [
  [true, false, true, true, false, true, true, false],
  [true, true, true, true, true, false, false, true],
  [false, true, true, false, true, true, true, false],
  [true, true, true, true, true, true, false, true],
  [true, true, true, true, false, false, false, true],
  [true, false, false, true, true, true, true, true],
  [true, true, true, true, true, true, true, true],
  [true, false, true, true, false, true, true, true]
];

const trueKeyNumberFive = [
  [true, false, true, true, true, true, true, false],
  [true, true, true, true, true, true, true, true],
  [true, true, true, false, true, false, true, true],
  [false, false, true, true, true, true, true, true],
  [false, false, true, false, true, false, true, true],
  [false, false, true, true, true, true, false, false],
  [true, false, true, true, true, true, true, false],
  [true, true, true, true, true, true, true, true]
];

const trueKeyNumberSix = [
  [true, true, true, true, true, true, true, true],
  [true, true, false, true, true, false, false, false],
  [false, true, false, true, true, true, true, true],
  [false, true, true, true, true, false, true, true],
  [true, true, true, true, false, false, false, true],
  [true, true, true, true, true, true, true, true],
  [true, true, true, true, false, true, true, false],
  [false, true, true, true, false, false, true, true]
];

const trueNumbers = [trueKeyNumberOne, trueKeyNumberTwo, trueKeyNumberThree, trueKeyNumberFour, trueKeyNumberFive, trueKeyNumberSix]

function createNewMatrix(currentSymbol) {
    let newMatrix = []
    for (let i = 0; i < sizeMatrix; i++) {
        newMatrix[i] = []
        for (let j = 0; j < sizeMatrix; j++) {
            newMatrix[i].push(currentSymbol)
        }
    }
    return newMatrix
}


function degreesLeftMatrix(currentMatrix) {
    let newMatrix = createNewMatrix('')
    for (let i = 0; i < sizeMatrix; i++) {
        for (let j = 0; j < sizeMatrix; j++) {
            newMatrix[j][sizeMatrix - 1 - i] = currentMatrix[i][j]
        }
    }
    return newMatrix
}

function getNewStringOneLoop(matrix, keyMatrix) {
    let degreesMatrix = keyMatrix
    let s = 0 
    let res = ''
    for (let rotation = 0; rotation < 4; rotation++) {
        for (let i = 0; i < sizeMatrix; i++) {
            for (let j = 0; j < sizeMatrix; j++) {
                if (!degreesMatrix[i][j]) {
                    res += matrix[i][j]
                    s++
                }
            }
        }
        degreesMatrix = degreesLeftMatrix(degreesMatrix)
    }

    return res
}

function fillInMatrix(str) {
    let matrix = createNewMatrix('')
    let counter = 0
    for (let i = 0; i < sizeMatrix; i++) {
        for (let j = 0; j < sizeMatrix; j++) {
            matrix[i][j] = str[counter++]
        }
    }
    return matrix
}

function splitString(str, currentMaxSymbols = 64) {
    let allStrings = []
    for (let i = 0; i < str.length; i += currentMaxSymbols) {
        let newStr = str.substring(i, i + currentMaxSymbols)
        if (newStr.length < currentMaxSymbols) {
            while (newStr.length != currentMaxSymbols) {
                newStr += "_"
            }
        }
        allStrings.push(newStr)
    }
    return allStrings
}

let str = 'ЧЕ_Н_ЛССЩВИООВХИТА_НМОВЫСЕХК__Д_ЛИЕТЙС_ПРОМОИДНИЯУИ_БКТТЕРОУЮМ_О'
let splitedStrings = splitString(str)

splitedStrings.forEach(function(v, i) {
    let matrix = fillInMatrix(splitedStrings[i])
    console.log(`Splited string ${i + 1}: `)
    trueNumbers.forEach(function(v, i) {
        let result = getNewStringOneLoop(matrix, trueNumbers[i])
        console.log(result.replaceAll('_', ' '))
    })
})