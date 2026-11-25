# Spyfall

One phone per player. Everyone in the room shares a secret location and a role, except the spy, who only sees “You are the Spy.” No accounts, no pass-the-phone mode. The classic location pack is fixed.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Next.js prints (usually `http://localhost:3000`). Create a room, then join from other browsers or phones on the same dev server. Your name and a player id are stored in `localStorage`, so a refresh puts you back in the same seat.

Locally, rooms live in the Node process’s memory. That is enough for one `next dev` or `next start` server. It is not enough on Vercel, where each request can be a different instance.

```bash
npm test
```

runs the rules: the deal, a wrong vote (spy wins immediately), a correct accusation, a spy guess either way, the timer forcing a final vote, play again, and rejoin.

## How realtime works

Phones poll `GET /api/rooms/:code` about once a second. The response is only that player’s view: your role, and the location only if you are not the spy. Votes, the timer, and the spy’s guess are `POST`s to the same room.

The countdown is a shared end time, so every phone shows the same clock. Crossing locations off the list, and flipping your card, stay on the device.

Each room is one JSON document. Updates take a short lock so two votes can’t overwrite each other. When `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set (or the older `KV_REST_API_URL` and `KV_REST_API_TOKEN` names), that document is stored in Upstash Redis. Those are the variables the Vercel Marketplace integration injects. The app does not read any other custom variables.

On Vercel, if those variables are missing, the API returns 503 instead of splitting the game across isolated instances.

## Deploy on Vercel

1. Push this project and import it in Vercel. Use the Next.js preset. Don’t add environment variables yourself.
2. In the Vercel project, open **Marketplace** (or **Integrations**) and add **Upstash Redis**. Connect it to this project and accept the defaults. The integration writes `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` into the project.
3. Redeploy so production picks up those variables. Preview deployments need them too.
4. Open the deployment on a phone. One phone per player. Share the room link (it fills in the code) or the 4-character code. The QR code in the lobby points at that link.

No database, no accounts, and no other configuration.

## Rules

The host sets the round length (1–10 minutes, default 8) and whether there is 1 or 2 spies. A game needs at least 3 players. Two spies need at least 4.

- Accusing a spy wins the round for the room.
- Accusing anyone else wins it for the spy immediately.
- The spy may name the location. A correct guess wins for the spy. A wrong guess loses.
- When the timer reaches zero, the room is locked into a final vote.
- **Play again** keeps the same room and players. **New room** sends everyone back to the start.
