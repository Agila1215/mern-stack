const fs=require("fs")
// fs.writeFileSync( "test1.txt","Gubri")
const data=fs.readFileSync("test1.txt","utf8")


setTimeout(() => {
    console.log(data)
}, 2000);

