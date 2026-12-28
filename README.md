# After Dark • Impostor & Mafia

Impostor supports 3–20 players and Mafia supports 4–20. Run `node server.mjs` with Node 24 and open http://localhost:3000. Run `node test.mjs` for probability simulations and API tests. No packages or keys required.

Choose One device for private handoffs or Host a room to share a five-character code. Use separate tabs or phones, keep the host tab open, and speak clues aloud. A tied vote lets the impostor escape. The starter is uniformly random. After two consecutive impostor draws the player's weight falls from 4 to 1 until another player is chosen.

Both modes require a connection. The standalone server uses one SQLite file (DB_PATH, default rooms.sqlite). Rooms expire six hours after the last action and are cleaned up on room creation. The hosted Worker uses D1 binding DB. Build with node build.mjs. Hosted releases are separate from GitHub pushes.

## Impostor

Select any of 20 topics or use the combined deck. The deck determines only the secret word pool. Independently choose a speaking rule or theme for everyone. For example, a Celebrities deck with Locations only allows “Toronto” for Drake. The group checks compliance aloud. The private card mode (Blank, Hint or Decoy) is independent of this rule.

## Mafia

At four players, each player gets a different role (Mafia, Doctor, Detective or Villager). No narrator required. One in four players (rounded down) joins the Mafia. The leader rotates each night. One Doctor protects a player and one Detective checks a player's allegiance. Everyone else chooses a cover target. Night actions resolve together, then the survivors vote. Ties spare all players. The town wins if all Mafia are out. The Mafia win at parity. The host advances the phases even after elimination.
