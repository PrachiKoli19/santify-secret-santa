# Santify — 3-minute demo script

**0:00–0:20 — Problem**
"Secret Santa sounds simple until friends live in different cities, some pairs cannot be matched, or someone drops out after the draw. Santify solves those coordination and privacy problems."

**0:20–0:45 — Create and invite**
"An organiser creates an exchange, sets the gift budget and deadline, then shares a private invitation link. Participants join from their own accounts."

**0:45–1:15 — Preferences**
"Each participant adds a wishlist and private exclusion preferences. Restrictions are directional: if A excludes B, A cannot be assigned B."

**1:15–1:45 — Matching and reveal**
"Lambda builds an allowed-pair graph and finds a perfect bipartite matching. It rejects impossible configurations. Each signed-in participant can retrieve only their own recipient."

**1:45–2:15 — Dropout**
"If someone withdraws after the draw, the old draw is superseded. Santify creates a new version for the remaining participants. The organiser never receives the complete assignment list."

**2:15–2:45 — AWS**
"Amplify hosts the web app, Cognito authenticates participants, API Gateway routes requests to Lambda, and DynamoDB stores event and draw state."

**2:45–2:55 — Close**
"Santify: everyone gets a Santa, nobody gets themselves, and the surprise stays a secret."
