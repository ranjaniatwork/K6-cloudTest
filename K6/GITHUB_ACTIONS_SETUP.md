# GitHub Actions Setup Guide for K6 Load Tests

## Overview

This repository includes a GitHub Actions workflow that allows you to run K6 load tests with configurable inputs for scenario selection and user credentials.

## Required GitHub Secrets

Before running the workflow, you need to configure the following secrets in your GitHub repository:

### How to Add Secrets

1. Navigate to your repository on GitHub
2. Go to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add each of the following secrets:

### Secret Configuration

| Secret Name | Description | Example Value | Required For |
|------------|-------------|---------------|--------------|
| `K6_USER_PASSWORD` | Default password for test users | `your-password-here` | All executions |
| `K6_TOKEN` | API token for authentication | `your-token-here` | All executions |
| `K6_TREESIZE` | Tree size configuration | `30k` or `60k` as needed | All executions |
| `K6_ENV` | Environment type | `SASS`, `VA`, `AZURE` | All executions |
| `K6_CLOUD_TOKEN` | K6 Cloud API token | `your-k6-cloud-token` | Cloud execution only |

**Note**: The `K6_CLOUD_TOKEN` is only required if you plan to use `k6 cloud` execution mode. You can obtain this token from your [K6 Cloud account settings](https://app.k6.io/account/api-token).

## Running the Workflow

### Method 1: Using GitHub UI

1. Go to **Actions** tab in your repository
2. Select **K6 Load Test** workflow from the left sidebar
3. Click **Run workflow** button
4. Fill in the required inputs:

#### Execution Mode
Choose how to execute the test:
- `local - k6 run` - Run tests locally on GitHub Actions runner (default)
  - Results saved as artifacts
  - Full control over output formats
  - No additional costs
- `cloud - k6 cloud` - Run tests on K6 Cloud infrastructure
  - Distributed load generation
  - Real-time monitoring and dashboards
  - Requires K6 Cloud token
  - Results viewable at https://app.k6.io/runs

#### Scenario Selector
Choose the test scenario to run:
- `0 - Load Test` - Full load testing scenario
- `1 - Smoke Test` - Quick smoke test
- `2 - Create Data` - Data creation scenario
- `3 - Debug` - Debug mode (default)

#### User Configuration
Select the user profile to use:
- `0 - perfeng02 stage3` (default)
- `1 - perfeng01 stage3`
- `2 - teceno-va2`
- `3 - ranjani-va`
- `4 - ss.redefinedit`
- `5 - perfeng01 srs stage`
- `6 - perfeng02 srs stage`
- `7 - perfeng01 srs azure`
- `8 - perfeng01 srs azure`

#### Optional Custom Inputs
- **Custom Environment URL**: Override the default environment URL
- **Custom Username**: Use a different username (overrides user selection)
- **Custom Password**: Use a different password (use with custom username)

5. Click **Run workflow**

### Method 2: Using GitHub CLI

Local execution:

```bash
gh workflow run k6-load-test.yml \
  -f executionMode="local - k6 run" \
  -f scenarioSelector="0 - Load Test" \
  -f user="0 - perfeng02 stage3"
```

Cloud execution:

```bash
gh workflow run k6-load-test.yml \
  -f executionMode="cloud - k6 cloud" \
  -f scenarioSelector="0 - Load Test" \
  -f user="0 - perfeng02 stage3"
```

With custom credentials:

```bash
gh workflow run k6-load-test.yml \
  -f executionMode="local - k6 run" \
  -f scenarioSelector="1 - Smoke Test" \
  -f user="0 - perfeng02 stage3" \
  -f customEnvUrl="custom.example.com" \
  -f customUsername="testuser" \
  -f customPassword="custompass"
```

## Workflow Features

### Automatic Configuration
- The workflow automatically modifies `Main.js` with your selected `scenarioSelector` and `user` values
- No need to commit changes - modifications happen during workflow execution

### Test Results

#### Local Execution (`k6 run`)
- Test results are automatically saved to `K6/Results/<date-time>/`
  - Date format: `YYYY-MM-DD_HH-MM-SS` (e.g., `2025-12-09_14-30-45`)
- Results include:
  - `test-results.json` - Detailed test metrics in JSON format
  - `summary.json` - Summary statistics
- Results are automatically uploaded as GitHub Actions artifacts
- Artifacts are named: `k6-results-<ScenarioName>-<date-time>`
- Summary statistics displayed in the GitHub Actions summary
- The `Results/` folder is ignored by git (see `.gitignore`)

#### Cloud Execution (`k6 cloud`)
- Tests run on K6 Cloud infrastructure
- No local artifacts generated
- Results available in real-time at https://app.k6.io/runs
- GitHub Actions summary includes link to cloud dashboard
- Test configuration (from Main.js options.cloud):
  - Project ID: 3789495
  - Static IPs enabled
  - Named based on environment and scenario

### Summary Output
- After each run, a summary is displayed in the GitHub Actions interface
- Shows execution mode, scenario, and user configuration
- Local runs include summary statistics
- Cloud runs include link to K6 Cloud dashboard

## Security Notes

1. **Never commit passwords or tokens** to the repository
2. Use GitHub Secrets for all sensitive data
3. Custom password input should only be used for testing with non-production credentials
4. Review who has access to run workflows in your repository settings

## Troubleshooting

### Workflow fails with "secret not found"
- Ensure all required secrets are configured in repository settings
- Check that secret names match exactly (case-sensitive)

### Main.js not being modified correctly
- Verify the file path in the workflow matches your repository structure
- Check that sed commands are compatible with your Main.js format

### K6 tests failing
- Review the test logs in the Actions tab
- Check that the environment URL is accessible from GitHub Actions runners
- Verify user credentials are correct

### Cloud execution fails with authentication error
- Ensure `K6_CLOUD_TOKEN` secret is configured
- Verify the token is valid by logging into https://app.k6.io/
- Check that the K6 Cloud project exists (Project ID: 3789495)

### Cloud execution succeeds but no results visible
- Check the K6 Cloud dashboard at https://app.k6.io/runs
- Verify you're logged into the correct K6 Cloud account
- Look for tests with the naming pattern: `{ENV}_{ScenarioName}_{TreeSize}`

## File Structure

```
Mercury/  (Repository Root)
├── K6/
│   ├── Scripts/
│   │   └── Main.js                     # Main K6 test script
│   ├── Results/                        # Test results (git-ignored)
│   │   └── YYYY-MM-DD_HH-MM-SS/       # Date-stamped test run
│   │       ├── test-results.json       # Detailed metrics
│   │       └── summary.json            # Summary statistics
│   ├── .gitignore                      # Ignores Results folder
│   └── GITHUB_ACTIONS_SETUP.md         # This file
└── .github/
    └── workflows/
        └── k6-load-test.yml            # GitHub Actions workflow
```

## Additional Resources

- [K6 Documentation](https://k6.io/docs/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Secrets Documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [Troubleshooting Guide](./TROUBLESHOOTING.md) - Common issues and solutions
