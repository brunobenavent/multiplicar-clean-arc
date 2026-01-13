import fs from 'fs';

let outputMessage: string= ''
const base: number = 5

const headerMessager: string = `
=============================
  Tabla del ${base}
=============================\n
`

for (let i = 1; i <=10 ; i++) {
    outputMessage += (`${base} x ${i} = ${ base * i}\n`)
}

const outputPath: string = `output`
outputMessage = headerMessager + outputMessage
console.log( outputMessage )
fs.mkdirSync( outputPath, { recursive: true } )
fs.writeFileSync( `${outputPath}/tabla-${base}.txt`, outputMessage )
