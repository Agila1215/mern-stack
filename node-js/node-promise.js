function data(){
    return new Promise ((resolve)=>{
        setTimeout(() => {
            resolve("Hey Gubri")
        }, 10000);
    })
}
async function showdata() {
    const result=await data()
    console.log(result)
}
showdata()