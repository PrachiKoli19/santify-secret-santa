# Architecture

```text
Browser (React + Vite)
       |
       | Amplify Hosting
       v
Web application
       |
       | Cognito JWT
       v
API Gateway (Cognito authorizer)
       |
       v
AWS Lambda (Node.js)
  |      |       |
  |      |       +-- assignment access control
  |      +---------- constraint matching
  +----------------- event / participant workflows
       |
       v
DynamoDB
  Events | Participants | Wishlists | Exclusions | Draw versions | Assignments
```

## Trust boundaries
- Browser is untrusted.
- Cognito JWT is validated by API Gateway.
- Lambda reads the authenticated subject from authorizer claims.
- Lambda checks event membership and role before data access.
- Browser never receives the full assignment map.
