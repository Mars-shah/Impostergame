# Impostor • After Dark

3–20 players. Run `node server.mjs` with Node 24 and open http://localhost:3000. Run `node test.mjs` for probability simulations and API tests. No packages or keys required.

Choose One device for private handoffs or Host a room to share a five-character code. Use separate tabs or phones, keep the host tab open, and speak clues aloud. A tied vote lets the impostor escape. The starter is uniformly random. After two consecutive impostor draws the player's weight falls from 4 to 1 until another player is chosen.

Both modes require a connection. The standalone server uses one SQLite file (DB_PATH, default rooms.sqlite). Rooms expire six hours after the last action and are cleaned up on room creation. The hosted Worker uses D1 binding DB. Build with node build.mjs. Hosted releases are separate from GitHub pushes.
