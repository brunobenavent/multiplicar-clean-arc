import fs from 'fs';
import { yarg } from './config/plugins/args.plugin.js';

const { b: base, l:limit, s:showTable } = yarg;
let outputMessage: string= ''

const headerMessager: string = `
=============================
  Tabla del ${base}
=============================\n
`

for (let i = 1; i <= limit ; i++) {
    outputMessage += (`${base} x ${i} = ${ base * i}\n`)
}

const outputPath: string = `output`
outputMessage = headerMessager + outputMessage
showTable && console.log( outputMessage )
console.log( 'File created successfully' )
fs.mkdirSync( outputPath, { recursive: true } )
fs.writeFileSync( `${outputPath}/tabla-${base}.txt`, outputMessage )
