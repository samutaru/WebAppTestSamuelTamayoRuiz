// Headless robot simulation demonstrating conflicting edits, offline behavior, and per-client undo
const B = await makeRobot('B', ROOM)


// Wait for connections to stabilize
await sleep(500)


console.log('\nInitial: both online, both insert concurrently:')


// Both type at the start concurrently: A types "Hello" at pos 0; B types "World" at pos 0
// They may arrive in different orders — Yjs will merge deterministically
A.typeInsert(0, 'Hello')
B.typeInsert(0, 'World')


await sleep(500)
console.log('After concurrent inserts:', A.text.toString())


console.log('\nSimulate B going offline (disconnect)')
B.provider.disconnect()
await sleep(200)


console.log('A types while B offline: append "-A"')
// Append at end using current A.text length
A.typeInsert(A.text.length, '-A')


console.log('B makes local edits while offline: prepend "(offline)"')
// Local offline edit — it will be stored locally in B.doc and synced on reconnect
B.typeInsert(0, '(offline)')


await sleep(300)
console.log('Local states while B offline:')
console.log('A:', A.text.toString())
console.log('B:', B.text.toString())


console.log('\nReconnect B')
B.provider.connect()


// Wait for sync to happen
await sleep(1000)


console.log('\nAfter reconnect and sync — both should converge to same content:')
console.log('A:', A.text.toString())
console.log('B:', B.text.toString())


// Demonstrate per-client undo: only A's undo should revert A's last logical change (-A), not B's offline prepend
console.log('\nNow A performs undo (should undo its own last change "-A")')
A.undoManager.undo()
await sleep(400)
console.log('After A.undo -> final doc:')
console.log('A:', A.text.toString())
console.log('B:', B.text.toString())


// Demonstrate B's undo: only removes B's last origin-tagged change '(offline)'
console.log('\nNow B performs undo (should undo its own last change "(offline)")')
B.undoManager.undo()
await sleep(400)
console.log('After B.undo -> final doc:')
console.log('A:', A.text.toString())
console.log('B:', B.text.toString())


console.log('\nDemo complete — shutting down providers in 1s')
await sleep(1000)
A.provider.disconnect()
B.provider.disconnect()
process.exit(0)
}


runDemo().catch((err) => {
console.error('Demo error', err)
})