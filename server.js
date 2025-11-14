// Minimal y-websocket server
import http from 'http'
import WebSocket from 'ws'
import { setupWSConnection } from 'y-websocket/bin/utils.js'


const port = 1234
const server = http.createServer((req, res) => {
res.writeHead(200)
res.end('y-websocket server')
})


const wss = new WebSocket.Server({ server })


wss.on('connection', (conn, req) => {
// setupWSConnection accepts the connection and request
setupWSConnection(conn, req)
})


server.listen(port)
console.log('y-websocket server running on ws://localhost:' + port)