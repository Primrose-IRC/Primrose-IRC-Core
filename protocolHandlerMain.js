const crypto = require('crypto')
const fs = require('fs');

class ProtoHandler {
    constructor() {
        this.clients = {};
        this.commands = {};
        this.config = {
            serverName: "primrose",
            motdHeader: "-=-=-=- Primrose IRC -=-=-=-",
            motdLines: [
                "Welcome to the most hellish IRC implementation! Have a good time :3"
            ]
        }

        let commands = fs.readdirSync('./Commands')
        
        for(const command of commands) {
            let data = require(`./Commands/${command}`);
            let commandName = command.split('.')[0];
            this.commands[commandName] = data;
            console.log(`Registering command: ${commandName}`)
        }
    }
    registerClient(client) {
        this.clients[client.sessionID] = client;
        this.clients[client.sessionID].protohandler = this;
    }
    deregisterClient(sessionID) {
        delete this.clients[sessionID]
    }
    handleCommand(sessionID, command) {
        let client = this.clients[sessionID]
        if(this.commands[command.name]) this.commands[command.name].handle({client, sessionID, command, srvconf: this.config})
    }
    parseIRC(line) {
        let prefix = null;
        let trailing = null;
        
        line = line.trim();
      
        if (line.startsWith(':')) {
          const spaceIdx = line.indexOf(' ');
          prefix = line.slice(1, spaceIdx);
          line = line.slice(spaceIdx + 1);
        }
      
        const trailingIdx = line.indexOf(' :');
        if (trailingIdx !== -1) {
          trailing = line.slice(trailingIdx + 2);
          line = line.slice(0, trailingIdx);
        }
      
        const parts = line.split(' ');
        const command = parts[0].toUpperCase();
        const params = parts.slice(1).filter(Boolean);
      
        if (trailing !== null) params.push(trailing);
      
        return { prefix, name: command, params };
    }
    buildIRC({ prefix = null, name, params = [] }) {
        let line = '';
      
        if (prefix) line += `:${prefix} `;
      
        line += name;
      
        if (params.length > 0) {
            const middle = params.slice(0, -1);
            const last = params[params.length - 1];

            for (const param of middle) {
                line += ` ${param}`;
            }

            if (last.includes(' ') || last.startsWith(':')) {
                line += ` :${last}`;
            } else {
                line += ` ${last}`;
            }
        }
      
        return line + '\r\n';
    }
}
module.exports.Client = class {
    constructor() {
        this.sessionID = crypto.randomUUID();
        this.initialized = false;
        this.username = "/";
        this.realname = "/";
        this.nick = "";
        this.isValid = true;
        this.protohandler = null;
    }

    endSession() {} // overridden by class instances.

    send() {}

    kill(reason) {
        if(!this.isValid) return;
        console.log(`${this.sessionID} killed for ${reason}`)
        this.endSession()
        this.isValid = false;

        if(this.protohandler) this.protohandler.deregisterClient(this.sessionID)
    }
}
module.exports.protocol = new ProtoHandler();