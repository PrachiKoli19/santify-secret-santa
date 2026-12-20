# Santify: local demo and AWS deployment guide

## Local demo (ready to run)

1. Copy `.env.local.example` to `.env`.
2. Run `npm install` then `npm run dev`.
3. Create an exchange. Use Dashboard → Switch demo user to simulate another participant **in the same browser profile**. Join the invitation URL while registration is open.
4. Add at least two active participants, save preferences, close registration, then generate the draw.
5. Test constraints by adding exclusions before closing registration. A valid draw is a one-to-one assignment with no self-assignment. If no valid assignment exists, the UI displays an error.
6. Use Leave this exchange to simulate a dropout. The existing draw is invalidated and the organizer can generate a replacement after checking the active participants.

Local demo uses localStorage. It is not multi-device storage and is not suitable for real invitations over the internet.

## AWS starter

The SAM template provisions Cognito, API Gateway, Lambda and DynamoDB. Copy `.env.aws.example` to `.env` and fill values from CloudFormation outputs only after deploying. Never put AWS secret access keys in Vite environment variables.

Commands:

```powershell
cd backend
npm install
cd ..
sam build -t amplify/backend/template.yaml
sam deploy --guided --template-file .aws-sam/build/template.yaml
```

Important deployment/integration work before using AWS mode with real people:

- Implement Cognito sign-up/sign-in/confirmation in the frontend and call Amplify `Amplify.configure` with the deployed User Pool values.
- The API currently uses a Cognito authorizer globally. Public invitation preview/join needs an unauthenticated API route or a separate public API; do not disable authorization on private event/assignment routes.
- Ensure the authenticated user profile is created/updated (name/city) before event creation and joining.
- Verify DynamoDB GSI `InvitationIndex` and invite-token lookup in the deployed stack.
- Add conditional writes/idempotency for joining, redraw locking, and concurrent organizer actions; DynamoDB transaction size is limited, so large exchanges need chunking or a versioned manifest design.
- Add rate limiting, email verification, production CORS origins, logging/alarms, and tests before public launch.

The AWS configuration in this project is an integration starter, not a claim that production Cognito onboarding and public invitation flows are already completed. Test the deployed API with Cognito tokens before switching `VITE_APP_MODE=aws`.
