module.exports = {
    handle: ({command, client, sessionID})=>{
        if(command.params.length < 1) {
            client.kill("Invalid packet")
            return;
        }
        client.nick = command.params[0];
        console.log(`${sessionID} set their nickname to ${command.params[0]}`)
    }
}