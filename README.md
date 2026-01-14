# K6 Load Testing with GitHub Actions

This directory contains K6 load testing scripts and GitHub Actions workflow configuration.

## Quick Start

### Local Development

1. Ensure `users.js` exists in the repository root with your test configurations
2. Run tests locally:
   ```bash
   cd K6/Scripts
   k6 run Main.js
   ```

### GitHub Actions

1. Set up GitHub Environments (see [ENVIRONMENT_SETUP_GUIDE.md](./Docs/ENVIRONMENT_SETUP_GUIDE.md))
2. Run workflow from Actions tab
3. Select scenario and user configuration
4. (Optional) Provide custom configuration JSON for ad-hoc testing
5. View results in artifacts

#### Custom Configuration

You can override environment secrets by providing a custom configuration JSON object in the workflow input:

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

**Use cases:**
- Quick ad-hoc testing without setting up a GitHub Environment
- Testing against temporary environments
- One-off test runs with specific credentials

**Important JSON syntax requirements:**
- Use **double quotes** `"` for all strings (not single quotes `'`)
- All fields are optional - omitted fields use GitHub Environment secret values
- Can be formatted with whitespace or on a single line

## Key Files

- **K6/Scripts/Main.js** - Main K6 test script
- **K6/Scripts/ClientCheckin.js** - Client check-in tests
- **K6/Scripts/IRScheckin.js** - IRS check-in tests
- **K6/Scripts/Snmp.js** -  Snmp tests
- **K6/Tests/TestScenarios.js** - Test scenario configurations
- **Results/** - Test results (git-ignored, created by workflow)
- **scripts/check_expect_names.py** - Validates naming conventions in K6 scripts
- **scripts/auto_update_expect_status.py** - Automatically updates expect messages

## Code Conventions

This project follows specific naming conventions for K6 assertions. These conventions help ensure consistent test logs and simplify failure analysis. See [CONVENTIONS.md](./Docs/CONVENTIONS.md) for details.

To validate or update your code against these conventions:
1. Run `python scripts/check_expect_names.py` to check for naming violations
2. Run `python scripts/auto_update_expect_status.py` to automatically fix status assertions

## Documentation

- [GITHUB_ACTIONS_SETUP.md](./Docs/GITHUB_ACTIONS_SETUP.md) - Complete workflow documentation
- [ENVIRONMENT_SETUP_GUIDE.md](./Docs/ENVIRONMENT_SETUP_GUIDE.md) - Step-by-step environment setup
- [TROUBLESHOOTING.md](./Docs/TROUBLESHOOTING.md) - Common issues and solutions
- [CONVENTIONS.md](./Docs/CONVENTIONS.md) - Naming conventions for K6 expect assertions

## users.js Handling

### Local Development
Keep `users.js` in the repository root with your test configurations. It's git-ignored to prevent committing credentials.

### GitHub Actions
The workflow creates a stub `users.js`:
```javascript
export const users = null;
```

Main.js detects this and falls back to environment variables:
```javascript
envURL = users ? users[user].envUrl : __ENV.ENVURL
```

Environment variables are populated from GitHub Environment secrets based on your user selection.

## Security

- ✅ `users.js` is git-ignored (never commit it)
- ✅ GitHub Environment secrets store credentials securely
- ✅ Secrets are masked in logs automatically
- ✅ Each environment is isolated

## Python Scripts

This project includes two Python scripts to help maintain code quality and consistency in K6 tests:

### check_expect_names.py
- **Purpose**: Validates that all `expect()` assertions in K6 scripts follow the naming conventions
- **Usage**:
  ```bash
  cd scripts
  python check_expect_names.py
  ```
- **Behavior**: 
  - Checks all K6 script files for compliance with naming conventions defined in [CONVENTIONS.md](./Docs/CONVENTIONS.md)
  - Reports any violations with details about what needs to be fixed
  - Returns exit code 1 if any violations are found (useful for CI integration)

### auto_update_expect_status.py
- **Purpose**: Automatically updates status assertions to follow naming conventions
- **Usage**:
  ```bash
  cd scripts
  python auto_update_expect_status.py
  ```
- **Behavior**:
  - Finds all `expect(response.status, ...)` statements in K6 scripts
  - Updates the assertion messages to follow the standardized format from [CONVENTIONS.md](./Docs/CONVENTIONS.md)
  - Reports which files were updated
  - Particularly useful when updating many files to a new convention format

## Execution Modes

### Local (`k6 run`)
- Runs on GitHub Actions runner
- Results saved to `K6/Results/<date-time>/`
- Artifacts uploaded automatically

### Cloud (`k6 cloud`)
- Runs on K6 Cloud infrastructure
- Real-time monitoring
- Results at https://vasion.grafana.net/a/k6-app/projects/3789495

## Support

For issues or questions:
1. Check [TROUBLESHOOTING.md](./Docs/TROUBLESHOOTING.md)
2. Review workflow logs in Actions tab
3. Verify GitHub Environment configuration
