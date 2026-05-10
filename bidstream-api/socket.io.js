const { Server } = require('socket.io');
let io;

exports.socketConnection = (server) => {
  const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
  io = new Server(server, {
    cors: {
      origin: clientOrigin,
      methods: ['GET', 'POST'],
    },
  });
  io.on('connection', () => {});
};

exports.sendMessage = (type, args) => io.emit(type, args);
