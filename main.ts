const fs=require('node:fs'),{MAKEFUN_INPUT_DIR:src='/input',MAKEFUN_OUTPUT_DIR:dst='/output'}=process.env,[name]=fs.readdirSync(src)
fs.writeFileSync(dst+'/'+name.slice(0,-2)+'out',(fs.readFileSync(src+'/'+name).map(c=>(c|32)-97>>>0<26?c^32:c)+'').replace(/\n?$/,'\n'))
