const http=require("http")
const server=http.createServer((req,res)=>{
    res.write("Node Started")
    res.end()
})
server.listen(3000,()=>{
    console.log("Server running in port 3000")
})

