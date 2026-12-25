let bts={
    members:["Agi","V","JK","Jin","jimin","RM","Suga","JHope"],
    genres:"KPop",
    year:2013
}
const kpop =(member)=>{
    if(member==1 || member==5 || member==9){
        alert(bts.members[0])
    }else if(member==3){
        alert(bts.members[1])
    }else if(member==7){
        alert(bts.members[2])
    }
} 

