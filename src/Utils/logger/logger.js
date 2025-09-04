import fs from "fs";
import path from "path";
import morgan from "morgan";

const __dirname = path.resolve();
export function attatchRoutingWithLogger(app , routerpath , router , LoggesFilename) {
    
    const accessLogStream = fs.createWriteStream(path.join(__dirname , "./src/logs" ,LoggesFilename), { flags: 'a' });
    
    app.use(routerpath , morgan(`combined` , {stream: accessLogStream} , router));
}