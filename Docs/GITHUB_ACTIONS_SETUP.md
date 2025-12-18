# GitHub Actions Setup Guide for K6 Load Tests

## Overview

This repository includes a GitHub Actions workflow that allows you to run K6 load tests with configurable inputs for scenario selection and user credentials.

## GitHub Environment Configuration

The workflow uses **GitHub Environments** to securely store user-specific configurations. Each user selection corresponds to a GitHub Environment with the same name.

**📋 Quick Start**: See [ENVIRONMENT_SETUP_GUIDE.md](./ENVIRONMENT_SETUP_GUIDE.md) for step-by-step setup instructions with all values.

### Setting Up GitHub Environments

1. Navigate to your repository on GitHub
2. Go to **Settings** → **Environments**
3. Click **New environment**
4. Create an environment with the exact name from the user selection (e.g., `0 - perfeng02 stage3`)
5. Add environment secrets for each configuration

### Required Environment Secrets

Each environment needs these secrets configured:

| Secret Name | Description | Example Value |
|------------|-------------|---------------|
| `ENVURL` | Target environment URL | `perfeng02.pl-stage3.com` |
| `USERNAME` | Username for authentication | `devops@vasion.com` |
| `PASSWORD` | Password for authentication | `<redacted>` |
| `ENV` | Environment type | `SASS`, `VA`, `SRS_SASS`, `SRS_AZURE` |
| `TOKEN` | API token (if applicable) | `<redacted>` |
| `TOKENCPA` | CPA token (if applicable) | `<redacted>` |
| `TREESIZE` | Test data size | `30k` or `60k` |

### Environment Setup Example

**Environment Name**: `0 - perfeng02 stage3`

**Secrets**:
```
ENVURL=perfeng02.pl-stage3.com
USERNAME=devops@vasion.com
PASSWORD=<redacted>
ENV=SASS
TOKEN=<redacted>
TOKENCPA=<redacted>
TREESIZE=60k
```

### Available User Configurations

Create these GitHub Environments with their respective secrets:

| Environment Name | Description | Env Type | Tree Size |
|------------------|-------------|----------|-----------|
| `0 - perfeng02 stage3` | perfeng02 stage3 | SASS | 60k |
| `1 - perfeng01 stage3` | perfeng01 stage3 | SASS | 30k |
| `2 - teceno-va2` | teceno-va2 | VA | - |
| `3 - ranjani-va` | ranjani-va | VA | - |
| `4 - ss.redefinedit` | ss.redefinedit | VA | - |
| `5 - perfeng01 srs stage` | perfeng01 srs stage | SRS_SASS | 30k |
| `6 - perfeng02 srs stage` | perfeng02 srs stage | SRS_SASS | 60k |
| `7 - perfeng01 srs azure` | perfeng01 srs azure | SRS_AZURE | 30k |
| `8 - perfeng02 srs azure` | perfeng02 srs azure | SRS_AZURE | 60k |
| `9 - perfeng01 fedramp prod` | perfeng01 fedramp prod | FedRampProd | 30k |
| `10 - perfeng01 fedramp stage` | perfeng01 fedramp stage | FedRampStage | 30k |

**Note**: Environment names must match exactly (including the number prefix and spaces).

### Optional Repository Secrets

For K6 Cloud execution, add this repository-level secret:

**Settings** → **Secrets and variables** → **Actions** → **Repository secrets**

| Secret Name | Description | Example Value |
|------------|-------------|---------------|
| `K6_CLOUD_TOKEN` | K6 Cloud API token | `your-k6-cloud-token` |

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

| Option | Description | Details |
|--------|-------------|---------|
| `0 - Load Test` | Full load testing | 60min ramping test with Create, Modify, Delete, ClientCheckin scenarios |
| `1 - Smoke Test` | Quick validation | 5 iterations each of Create, Modify, Delete, ClientCheckin |
| `2 - Create Data` | Data generation | 1000 iterations of Create scenario (for test data setup) |
| `3 - Debug` | Debug mode | 5 iterations of Create and Modify (default) |

**How it works**: The selected index (0-3) is written to `scenarioSelector` in Main.js, which loads the corresponding scenario configuration from `TestScenarios.js`.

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
- `8 - perfeng02 srs azure`
- `9 - perfeng01 fedramp prod`
- `10 - perfeng01 fedramp stage`

#### Optional Custom Configuration

You can provide a **Custom Configuration JSON** to override the GitHub Environment secrets for ad-hoc testing:

**Format:**
```json
{
  "envUrl": "custom.example.com",
  "user": "testuser",
  "pwd": "password",
  "env": "SASS",
  "token": "your-token",
  "tokenCPA": "your-cpa-token",
  "treeSize": "30k"
}
```

**Fields:**
- `envUrl` - Target environment URL
- `user` - Username for authentication
- `pwd` - Password for authentication
- `env` - Environment type (SASS, VA, SRS_SASS, SRS_AZURE, FedRampProd, FedRampStage)
- `token` - API token (optional)
- `tokenCPA` - CPA token (optional)
- `treeSize` - Test data size (30k or 60k, optional)

**Notes:**
- All fields are optional
- Any field omitted from the JSON will fall back to the GitHub Environment secret value
- Useful for quick testing without setting up a full GitHub Environment
- Values from the JSON take precedence over GitHub Environment secrets

**JSON Syntax Requirements:**
- **IMPORTANT:** Use double quotes `"` for all strings, NOT single quotes `'`
- Example of **invalid** JSON: `"treeSize": '30k'` ❌
- Example of **valid** JSON: `"treeSize": "30k"` ✅
- Can be formatted with whitespace or on a single line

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

With custom configuration JSON:

```bash
gh workflow run k6-load-test.yml \
  -f executionMode="local - k6 run" \
  -f scenarioSelector="1 - Smoke Test" \
  -f user="0 - perfeng02 stage3" \
  -f customConfig='{"envUrl":"custom.example.com","user":"testuser","pwd":"custompass","env":"SASS","treeSize":"30k"}'
```

## Workflow Features

### Automatic Configuration
- The workflow automatically modifies `Main.js` with your selected `scenarioSelector` and `user` values
- No need to commit changes - modifications happen during workflow execution
- Creates a stub `users.js` file to satisfy the import in Main.js
- Main.js automatically falls back to environment variables when users array is null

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

1. **GitHub Environments and Secrets**
   - User credentials are stored securely in GitHub Environment secrets
   - Each environment is isolated with its own set of secrets
   - Secrets are never exposed in logs (automatically masked)
   - Environment secrets are more secure than committing credentials to the repository

2. **Environment Protection Rules** (Optional)
   - You can add required reviewers for specific environments
   - Set wait timers before deployment
   - Restrict which branches can deploy to environments
   - See [GitHub Environments documentation](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)

3. **GitHub Actions security**
   - Sensitive values are automatically masked in logs
   - Review who has access to run workflows in repository settings
   - Environment secrets are only accessible when the environment is selected

4. **Custom configuration JSON**
   - Custom configuration JSON overrides environment secrets
   - Only use custom configuration for testing with non-production credentials
   - Avoid entering production passwords or tokens in the workflow UI
   - Consider using GitHub Environments for sensitive credentials instead

5. **Access control**
   - Limit repository access to authorized team members only
   - Review workflow run history regularly
   - Monitor environment usage in Settings → Environments

## Troubleshooting

### Workflow fails with "secret not found" or environment not found
- Ensure the GitHub Environment name matches exactly (e.g., `0 - perfeng02 stage3`)
- Go to Settings → Environments and verify the environment exists
- Check that all required secrets are configured in the environment
- Secret names are case-sensitive (use `ENVURL` not `envUrl`)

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
│   │   ├── Main.js                     # Main K6 test script
│   │   ├── ClientCheckin.js            # Client check-in tests
│   │   └── IRScheckin.js               # IRS check-in tests
│   ├── Results/                        # Test results (git-ignored)
│   │   └── YYYY-MM-DD_HH-MM-SS/       # Date-stamped test run
│   │       ├── test-results.json       # Detailed metrics
│   │       └── summary.json            # Summary statistics
│   ├── .gitignore                      # Ignores Results folder
│   ├── README.md                       # Quick reference
│   ├── GITHUB_ACTIONS_SETUP.md         # This file
│   ├── ENVIRONMENT_SETUP_GUIDE.md      # Environment setup guide
│   └── TROUBLESHOOTING.md              # Troubleshooting guide
├── users.js                            # Local dev only (git-ignored)
│                                       # Stub created by workflow in GHA
├── .gitignore                          # Ignores users.js and credentials
└── .github/
    └── workflows/
        └── k6-load-test.yml            # GitHub Actions workflow
```

## Additional Resources

- [K6 Documentation](https://k6.io/docs/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Secrets Documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [Troubleshooting Guide](./TROUBLESHOOTING.md) - Common issues and solutions
