# Santify

Christmas Secret Santa exchange app built with React + Vite. Includes a local demo mode and an AWS serverless backend starter.

## Run locally

```powershell
Copy-Item .env.local.example .env
npm install
npm run dev
```

Open http://localhost:5173. Demo data is stored in localStorage in the current browser profile. Use **Switch demo user** to simulate multiple participants in that same profile. Incognito/other devices do not share localStorage.

## Matching rules

- Minimum two active participants.
- No participant is assigned to themselves.
- A giver's exclusions are respected.
- If a valid one-to-one matching cannot be found, the app reports that the constraints are impossible.
- A participant leaving after a draw invalidates the old draw; the organizer must generate a replacement.

## AWS

See `docs/IMPLEMENTATION_GUIDE.md`. The SAM template is a backend starter; Cognito UI onboarding and public invitation endpoint authorization still require completion and deployment testing before real multi-device use.
