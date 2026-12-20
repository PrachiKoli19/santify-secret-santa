# Winter Hacks — submission and judging alignment

Based on the published Winter Hacks page and rules (WeMakeDevs, 17–20 December 2026).

## Event requirements to verify
- Eligible university student in India, age 18+.
- WeMakeDevs account and AWS Builder Center profile.
- University enrolment verification on AWS Builder Center is mandatory (can be completed before or after submission, per event page).
- Solo or team of up to four; each member registers individually.
- Project work must begin after the hackathon opens. Do not submit a pre-existing project as newly built.
- Project must use AWS services or an AWS open-source project, and the demo must visibly show AWS usage.
- AI coding tools used must be listed in the write-up.
- Credit external assets/code and use compatible licences.

## Required submission package
1. Public GitHub repository.
2. YouTube demo video, public or unlisted, under 3 minutes; test while signed out.
3. Short write-up describing the problem, solution/build and AWS usage.
4. Submit through the Winter Hacks submission form before the event deadline.

Published deadline: Sunday, 20 December 2026, midnight IST. Confirm the live submission page for any last-minute updates.

## Judging criteria and Santify evidence
### 1. Idea and impact
Problem: friends in different cities struggle to coordinate a fair Secret Santa, particularly with exclusion rules and late withdrawals.
Evidence: run an exchange with participants in different cities, set a budget, add wishlists and exclusions, and complete a draw.

### 2. Built on AWS
Show actual deployed usage, not just logos:
- Amazon Cognito: register/sign in and authenticate.
- API Gateway + AWS Lambda: call the backend matching and event APIs.
- Amazon DynamoDB: persist event, participants, preferences and draw versions.
- AWS Amplify: host the frontend (or demonstrate the deployed Amplify app).
In the demo, show the AWS console resources or browser network requests and explain the data flow.

### 3. Design and usability
Show the full flow from landing/dashboard → create event → join → wishlist/restrictions → reveal. Test on a phone-sized viewport.

### 4. Execution
Show that valid matching works, impossible matching is detected, private assignments are enforced, and a dropout invalidates the old draw and permits a new draw. Do not claim a feature works unless the deployed build demonstrates it.

### 5. Demo video
Keep the recording below 3 minutes:
- 0:00–0:20: Problem and product.
- 0:20–0:50: Create event and join participants.
- 0:50–1:25: Wishlist, exclusions and valid draw.
- 1:25–1:55: Private assignment reveal.
- 1:55–2:25: Dropout and redraw.
- 2:25–2:50: AWS architecture/resources and impact.
Leave a few seconds of margin; target 2:50.

## Suggested write-up
**Problem:** Secret Santa coordination is difficult across cities and becomes fragile when participants have pairing restrictions or withdraw late.

**Solution:** Santify is a privacy-first gift exchange app. It combines private wishlists, directional exclusions, mathematically valid matching and versioned redraws.

**Technical implementation:** React frontend hosted on AWS Amplify; Amazon Cognito authentication; API Gateway routes to AWS Lambda; Lambda validates participant permissions and executes randomized bipartite matching; Amazon DynamoDB stores event state and draw versions.

**What is different:** Santify detects impossible restriction sets rather than returning invalid assignments. On withdrawal, the previous draw is superseded and a replacement draw is generated for the active participants. Assignment retrieval is scoped to the authenticated giver.

**AI tools:** List the actual AI tools used by your team, with their role. Do not claim tools you did not use.

## Official links
- Event: https://www.wemakedevs.org/aws/winter
- Rules: https://www.wemakedevs.org/aws/winter/rules
- Judges/criteria: https://www.wemakedevs.org/aws/winter/judges
