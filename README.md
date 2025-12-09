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

1. Set up GitHub Environments (see [ENVIRONMENT_SETUP_GUIDE.md](./ENVIRONMENT_SETUP_GUIDE.md))
2. Run workflow from Actions tab
3. Select scenario and user configuration
4. View results in artifacts

## Key Files

- **Scripts/Main.js** - Main K6 test script
- **Scripts/ClientCheckin.js** - Client check-in tests
- **Scripts/IRScheckin.js** - IRS check-in tests
- **Tests/TestScenarios.js** - Test scenario configurations
- **Results/** - Test results (git-ignored, created by workflow)

## Documentation

- [GITHUB_ACTIONS_SETUP.md](./GITHUB_ACTIONS_SETUP.md) - Complete workflow documentation
- [ENVIRONMENT_SETUP_GUIDE.md](./ENVIRONMENT_SETUP_GUIDE.md) - Step-by-step environment setup
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues and solutions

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

## Execution Modes

### Local (`k6 run`)
- Runs on GitHub Actions runner
- Results saved to `K6/Results/<date-time>/`
- Artifacts uploaded automatically

### Cloud (`k6 cloud`)
- Runs on K6 Cloud infrastructure
- Real-time monitoring
- Results at https://app.k6.io/runs

## Support

For issues or questions:
1. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. Review workflow logs in Actions tab
3. Verify GitHub Environment configuration
