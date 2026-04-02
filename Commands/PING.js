
module.exports = {
    handle({client, command}) {
        const { protocol } = require("../protocolHandlerMain");

        if(command.params.length < 1) return;

        client.send(protocol.buildIRC({
            prefix: protocol.config.serverName,
            name: "PONG",
            params: [protocol.config.serverName, command.params[0]]
        }))
    }
}