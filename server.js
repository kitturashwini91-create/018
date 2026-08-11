const http=require("http");
const server=http.createServer((req,resp)=>{resp.writeHead(200,{"content-type":"plain/html"});
resp.end(`<h1>student details</h1> 
    <p>name:ashwini kittur</p>
    <h>reg:018</h>
    <h>college:BLDEA jamakhandi</h>
    `);
});
server.listen(3000,()=>{console.log("server has been started")});