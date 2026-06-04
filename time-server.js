const net = require('net');

function pad(n) {
    return n < 10 ? '0' + n : n;
}

function getDateTime() {
    const date = new Date();

    return date.getFullYear() + '-' +
        pad(date.getMonth() + 1) + '-' +
        pad(date.getDate()) + ' ' +
        pad(date.getHours()) + ':' +
        pad(date.getMinutes());
}

const server = net.createServer((socket) => {
    socket.end(getDateTime() + '\n');
});

server.listen(process.argv[2]);