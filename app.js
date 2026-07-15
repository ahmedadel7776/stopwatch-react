const pro = require("fs");
const http =require("http");
let dido="";
pro.readFile("./products.txt",'utf-8',(error,data) =>{
    if(error){
        console.log("not found");
        return;
    }
    dido=data;
    console.log(dido);
});
const server =http.createServer((req,res)=>{
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(dido);
    return;
})
server.listen(3000,()=>{
    console.log("open http://localhost:3000");
})
