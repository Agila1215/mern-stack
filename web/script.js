console.log("shine")

let name="Sri"
const ph=12345
var alive=true


console.log("Name= " +name +" Phone= "+ph +" Alive= "+alive + " " +typeof(alive))

let a=10
let b= 20
console.log(a+b)

if(alive){
    console.log("I am Alive")
}
if (a<b) {
    console.log(" B is Big")
}

if (a>=b && alive) {
    console.log("Paravala!!!!")
}else{
    console.log("Thappu")
}

// for(let x=0;x<=a;x++){
//     console.log(x)
// }

function gubri(){
    console.log("My Dear Gubri Chan")
}
gubri()

function add(a,b){
    return a+b
}
console.log(add(5,8))

const add2 =(a,b)=>{
    return a+b
}
console.log(add2(5,6))

let names=["Mohan","Aswiniaa","Anitha","Guru"]
console.log(names[2])

let bts={
    members:["V","JK","Jin","jimin","RM","Suga","JHope"],
    genres:"K-Pop",
    year:2013
}
console.log(bts.members[1],bts.members[0])

const login=()=>{
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    alert(email+" "+password)
}
