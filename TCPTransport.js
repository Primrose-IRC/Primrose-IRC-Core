const net = require('net');
const handler = require('./protocolHandlerMain');

module.exports = class {
    constructor() {
        this.server = net.createServer((socket)=>{
            let client = new handler.Client()
            handler.protocol.registerClient(client)

            let buffer = '';

            socket.on('data', (data) => {
                buffer += data.toString();
                const lines = buffer.split('\r\n');
                buffer = lines.pop(); // keep incomplete last line
                for (const line of lines) {
                    if (line.trim() === '') continue;
                    const parsed = handler.protocol.parseIRC(line);
                    console.log(parsed);
                    handler.protocol.handleCommand(client.sessionID, parsed)
                }
            });
            client.endSession = ()=>{
                try {
                    socket.destroy()
                } catch {}
            }
            client.send = (data)=>{
                socket.write(data)
            }
            socket.on('error', (err)=>{
                client.kill("Errored")
            })

            socket.on('end', (err)=>{
                client.kill("Ended")
            })

            socket.on('close', (err)=>{
                client.kill("Closed")
            })

        }).listen(6667)
    }
}