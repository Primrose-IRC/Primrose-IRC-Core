
module.exports = {
    handle({client, command}) {
        const { protocol } = require("../protocolHandlerMain")

        if(command.params.length && command.params[0] == "LS") {
            client.send(protocol.buildIRC({
                prefix: protocol.config.serverName,
                name: "CAP",
                params: ['*', 'LS', '']
            }));
    
        }
    }
}