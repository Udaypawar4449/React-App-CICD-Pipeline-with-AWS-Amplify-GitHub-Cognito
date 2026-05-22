# Deployment Guide

## GitHub Secrets Required

Go to **Settings → Secrets and variables → Actions** and add:

| Secret | Description |
|--------|-------------|
| `AWS_ACCESS_KEY_ID` | IAM user access key |
| `AWS_SECRET_ACCESS_KEY` | IAM user secret key |
| `AMPLIFY_APP_ID` | Found in Amplify Console → App Settings |
| `REACT_APP_AWS_REGION` | e.g. `us-east-1` |
| `REACT_APP_USER_POOL_ID` | Cognito User Pool ID |
| `REACT_APP_USER_POOL_CLIENT_ID` | Cognito App Client ID |
| `REACT_APP_IDENTITY_POOL_ID` | Cognito Identity Pool ID |
| `REACT_APP_APPSYNC_ENDPOINT` | AppSync GraphQL URL |
| `REACT_APP_PINPOINT_APP_ID` | Pinpoint App ID |
| `SLACK_WEBHOOK_URL` | (optional) Slack notifications |

## IAM Permissions Required

Create an IAM user with these policies for CI/CD:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "amplify:StartJob",
        "amplify:GetJob",
        "amplify:CreateBranch",
        "amplify:DeleteBranch",
        "amplify:StartDeployment"
      ],
      "Resource": "arn:aws:amplify:*:*:apps/*"
    }
  ]
}
```

## Branch Strategy

| Branch | Environment | Auto-Deploy |
|--------|-------------|-------------|
| `main` | Production | Yes |
| `develop` | Staging | Yes |
| `pr-*` | Preview | Yes (auto-deletes on PR close) |

## First-Time Setup

1. Install Amplify CLI: `npm install -g @aws-amplify/cli`
2. Configure: `amplify configure`
3. Initialize project: `amplify init`
4. Add auth: `amplify add auth`
5. Add API: `amplify add api`
6. Add analytics: `amplify add analytics`
7. Push to AWS: `amplify push`
8. Connect repo in [Amplify Console](https://console.aws.amazon.com/amplify)
9. Add all GitHub secrets listed above
10. Push to `main` — pipeline runs automatically

## Zero-Downtime Deployments

Amplify handles zero-downtime via:
- Atomic deployments (new build goes live only when complete)
- CloudFront CDN cache invalidation post-deploy
- Rollback available in Amplify Console → Job history
