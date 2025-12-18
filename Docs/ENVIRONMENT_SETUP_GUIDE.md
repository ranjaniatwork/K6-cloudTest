# GitHub Environment Setup Guide

This guide provides step-by-step instructions for setting up GitHub Environments for the K6 Load Testing workflow.

## Overview

GitHub Environments allow you to securely store configuration and credentials for different test environments. Each user configuration in the workflow corresponds to a GitHub Environment that contains the necessary secrets.

## Prerequisites

- Admin or write access to the GitHub repository
- Access to GitHub repository Settings

## Setup Steps

### 1. Navigate to Environments

1. Go to your GitHub repository
2. Click **Settings** (top navigation bar)
3. In the left sidebar, click **Environments** (under "Code and automation")
4. You should see a page titled "Environments"

### 2. Create Each Environment

You'll need to create **10 environments** total. Follow these steps for each environment listed in the table below:

1. Click the **New environment** button
2. Enter the **exact environment name** (including number prefix, spaces, and dashes)
3. Click **Configure environment**
4. Scroll down to the **Environment secrets** section
5. For each secret in the table, click **Add secret**:
   - Enter the secret **Name**
   - Enter the secret **Value**
   - Click **Add secret**
6. After adding all secrets for that environment, you can move to the next environment

## Environment Configurations

### Environment 0: perfeng02 stage3

**Environment Name**: `0 - perfeng02 stage3`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng02.pl-stage3.com` |
| `USERNAME` | `devops@vasion.com` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `SASS` |
| `TOKEN` | `<redacted>` |
| `TOKENCPA` | `<redacted>` |
| `TREESIZE` | `60k` |

---

### Environment 1: perfeng01 stage3

**Environment Name**: `1 - perfeng01 stage3`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng01.pl-stage3.com` |
| `USERNAME` | `devops@vasion.com` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `SASS` |
| `TOKEN` | `<redacted>` |
| `TREESIZE` | `30k` |

**Note**: This environment does not have a `TOKENCPA` secret.

---

### Environment 2: teceno-va2

**Environment Name**: `2 - teceno-va2`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `teceno-va2.user.pl-labs.com` |
| `USERNAME` | `test1` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `VA` |

**Note**: This environment does not have `TOKEN`, `TOKENCPA`, or `TREESIZE` secrets.

---

### Environment 3: ranjani-va

**Environment Name**: `3 - ranjani-va`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `ranjani-va.user.pl-labs.com` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `VA` |

**Note**: This environment does not have `TOKEN`, `TOKENCPA`, or `TREESIZE` secrets.

---

### Environment 4: ss.redefinedit

**Environment Name**: `4 - ss.redefinedit`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `ss.redefinedit.com` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `VA` |

**Note**: This environment does not have `TOKEN`, `TOKENCPA`, or `TREESIZE` secrets.

---

### Environment 5: perfeng01 srs stage

**Environment Name**: `5 - perfeng01 srs stage`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng01.pl-stage.com` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `SRS_SASS` |
| `TOKEN` | `<redacted>` |
| `TREESIZE` | `30k` |

**Note**: This environment does not have a `TOKENCPA` secret.

---

### Environment 6: perfeng02 srs stage

**Environment Name**: `6 - perfeng02 srs stage`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng02.pl-stage.com` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `SRS_SASS` |
| `TOKEN` | `<redacted>` |
| `TREESIZE` | `60k` |

**Note**: This environment does not have a `TOKENCPA` secret.

---

### Environment 7: perfeng01 srs azure

**Environment Name**: `7 - perfeng01 srs azure`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng01.pl-az-stage.com` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `SRS_AZURE` |
| `TOKEN` | `<redacted>` |
| `TREESIZE` | `30k` |

**Note**: This environment does not have a `TOKENCPA` secret.

---

### Environment 8: perfeng02 srs azure

**Environment Name**: `8 - perfeng02 srs azure`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng02.pl-az-stage.com` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `SRS_AZURE` |
| `TOKEN` | `<redacted>` |
| `TREESIZE` | `60k` |

**Note**: This environment does not have a `TOKENCPA` secret.

---

### Environment 9: perfeng01 fedramp prod

**Environment Name**: `9 - perfeng01 fedramp prod`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng01.printercloud-fed.us` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `FedRampProd` |
| `TOKEN` | `<redacted>` |
| `TREESIZE` | `30k` |

**Note**: This environment does not have a `TOKENCPA` secret.

---

### Environment 10: perfeng01 fedramp stage

**Environment Name**: `10 - perfeng01 fedramp stage`

**Secrets to add**:

| Secret Name | Value |
|------------|-------|
| `ENVURL` | `perfeng01.pl-gov-stage.com` |
| `USERNAME` | `root` |
| `PASSWORD` | `<redacted>` |
| `ENV` | `FedRampStage` |
| `TOKEN` | `<redacted>` |
| `TREESIZE` | `30k` |

**Note**: This environment does not have a `TOKENCPA` secret.

---

## Optional: K6 Cloud Token

If you plan to use K6 Cloud execution mode, you'll need to add a repository-level secret:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click on the **Secrets** tab
3. Click **New repository secret**
4. Add:
   - **Name**: `K6_CLOUD_TOKEN`
   - **Value**: Your K6 Cloud API token (get it from https://app.k6.io/)
5. Click **Add secret**

## Verification

After setting up all environments, verify your configuration:

1. Go to **Settings** → **Environments**
2. You should see 10 environments listed:
   - `0 - perfeng02 stage3`
   - `1 - perfeng01 stage3`
   - `2 - teceno-va2`
   - `3 - ranjani-va`
   - `4 - ss.redefinedit`
   - `5 - perfeng01 srs stage`
   - `6 - perfeng02 srs stage`
   - `7 - perfeng01 srs azure`
   - `8 - perfeng02 srs azure`
   - `9 - perfeng01 fedramp prod`
   - `10 - perfeng01 fedramp stage`

3. Click on each environment to verify that all secrets are present
4. Each environment should have 3-7 secrets depending on the configuration

## Important Notes

### Naming Conventions

- Environment names **must match exactly** (including spaces, dashes, and number prefixes)
- Secret names are **case-sensitive** (use `ENVURL` not `envUrl`)
- Do not add extra spaces or special characters

### Security Best Practices

- Never commit credentials to the repository
- Only share this document with authorized team members
- Rotate credentials periodically
- Review environment access logs regularly
- Use environment protection rules for production environments

### Environment Protection Rules (Optional)

For sensitive environments (like FedRamp Production), you can add protection rules:

1. Go to the environment settings
2. Under **Deployment protection rules**, you can:
   - Add required reviewers (workflow must be approved before running)
   - Set wait timers (delay before workflow can proceed)
   - Restrict deployment branches (only certain branches can use this environment)

See [GitHub's Environments documentation](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment) for more details.

## Troubleshooting

### "Environment not found" error

- Double-check the environment name matches exactly
- Verify you created the environment in the correct repository
- Check for extra spaces or typos

### "Secret not found" error

- Verify the secret name is spelled correctly (case-sensitive)
- Make sure you added the secret to the correct environment
- Check that you didn't accidentally add a space in the secret name

### Workflow can't access secrets

- Verify you have the correct permissions on the repository
- Check that the environment name in the workflow input matches the GitHub Environment name
- Review the workflow logs for specific error messages

## Next Steps

After setting up all environments:

1. Review the [GITHUB_ACTIONS_SETUP.md](./GITHUB_ACTIONS_SETUP.md) for instructions on running the workflow
2. Try running a smoke test to verify your configuration
3. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) if you encounter any issues

## Related Documentation

- [GITHUB_ACTIONS_SETUP.md](./GITHUB_ACTIONS_SETUP.md) - Complete workflow documentation
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues and solutions
- [CONVENTIONS.md](./CONVENTIONS.md) - K6 expect assertion naming conventions
- [README.md](../README.md) - Project overview
