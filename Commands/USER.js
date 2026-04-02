
module.exports = {
    handle({client, sessionID, command}) {
        if(client.initialized) return client.kill("Fuck you")

        if(command.params.length < 4) return client.kill("Invalid packet");

        const { protocol } = require("../protocolHandlerMain");

        let username = command.params[0]
        let realname = command.params[3]

        client.username = username;
        client.realname = realname;

        client.initialized = true;

        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "001",
            params: [username, `Welcome to ${protocol.config.serverName}!`]
        }))

        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "002",
            params: [username, `Your host is ${protocol.config.serverName}, running version 0.1-alpha!`]
        }))

        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "003",
            params: [username, `This server was created a long time ago, in a rock floating in space.`]
        }))

        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "004",
            params: [username, protocol.config.serverName, '0.1-alpha', 'io', 'mtov']
            // params: [username, `${protocol.config.serverName} 1.0 io mtov`]
        }))

        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "005",
            params: [username, `NICKLEN=30`, `CHANLEN=50`, `are supported by this server`]
        }))

        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "375",
            params: [username, `${protocol.config.motdHeader}`]
        }))

        for(const line of protocol.config.motdLines) {
            client.send(protocol.buildIRC({
                prefix: protocol.config.serverName,
                name: "372",
                params: [username, `${line}`]
            }))
        }
        
        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "376",
            params: [username, `End of /MOTD command.`]
        }))
    }
}