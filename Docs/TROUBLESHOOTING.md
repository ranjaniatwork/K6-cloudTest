# K6 GitHub Actions Troubleshooting Guide

## Exit Code 107 - Module Not Found

### Problem
```
level=error msg="could not initialize 'Main.js': could not load JS test 'file:///.../Main.js':
The moduleSpecifier \"./ClientCheckin.js\" couldn't be found on local disk."
Error: Process completed with exit code 107.
```

### Root Cause
**Case Sensitivity Differences Between Operating Systems**

- **Windows**: File system is case-insensitive
  - `ClientCheckin.js` and `clientcheckin.js` are treated as the same file
  - Code works locally on Windows

- **Linux (GitHub Actions)**: File system is case-sensitive
  - `ClientCheckin.js` and `clientcheckin.js` are different files
  - Import fails if case doesn't match exactly

### Solution

#### Option 1: Fixed in Workflow (Current Implementation)
The GitHub Actions workflow automatically fixes case sensitivity issues:

```yaml
# Fix case-sensitive import issues for Linux
sed -i "s|'./ClientCheckin.js'|'./clientcheckin.js'|g" Main.js
```

This ensures the workflow runs correctly on Linux regardless of local file naming.

#### Option 2: Fix Local Files (Recommended)
Rename files to match import statements exactly:

**Before:**
```
K6/Scripts/
├── clientcheckin.js  ❌ (lowercase c)
├── IRScheckin.js
└── Main.js
```

**After:**
```
K6/Scripts/
├── ClientCheckin.js  ✅ (uppercase C)
├── IRScheckin.js
└── Main.js
```

**Command:**
```bash
cd K6/Scripts
mv clientcheckin.js ClientCheckin.js
```

### Prevention

1. **Match Import Case**: Always ensure file names match import statements exactly:
   ```javascript
   // Main.js
   import { CheckIn } from './ClientCheckin.js'  // Must match file name exactly
   ```

2. **Test on Linux**: Before committing, test on a case-sensitive file system or use GitHub Actions

3. **Use Consistent Naming**: Follow a naming convention:
   - **PascalCase** for classes/components: `ClientCheckin.js`
   - **camelCase** for utilities: `userHelpers.js`
   - **kebab-case** for configs: `test-scenarios.js`

## Other Common Issues

### Missing Dependencies

**Error:**
```
The moduleSpecifier "../../Utility.js" couldn't be found
```

**Solution:**
Ensure all imported files exist:
- `../../Utility.js`
- `../Tests/TestScenarios.js`

**Note on users.js:**
The workflow automatically creates a stub `users.js` file:
```javascript
export const users = null;
```

This allows Main.js to import users.js without error, and Main.js will fall back to environment variables:
```javascript
envURL = users ? users[user].envUrl : __ENV.ENVURL
```

When `users` is null, it uses the environment variables we set from GitHub Environment secrets.

### Environment Variables Not Set

**Error:**
```
ReferenceError: USERNAME is not defined
```
or
```
Error: Environment not found
```

**Solution:**
The workflow uses GitHub Environment secrets. Each user selection requires a corresponding GitHub Environment.

**Check:**
1. Go to **Settings** → **Environments** in your repository
2. Verify an environment exists with the exact name you selected (e.g., `0 - perfeng02 stage3`)
3. Click on the environment and verify all required secrets are configured:
   - `ENVURL`
   - `USERNAME`
   - `PASSWORD`
   - `ENV`
   - `TOKEN` (if applicable)
   - `TOKENCPA` (if applicable)
   - `TREESIZE` (if applicable)
4. Ensure secret names match exactly (case-sensitive)
5. Check the workflow logs for "Loading configuration from GitHub Environment"

**Creating a Missing Environment:**
```
1. Settings → Environments → New environment
2. Name it exactly as shown in the dropdown (e.g., "0 - perfeng02 stage3")
3. Add all required secrets with values from your configuration
```

### Results Directory Issues

**Error:**
```
ERRO[0000] open ../Results/2025-12-09_14-30-45/test-results.json: no such file or directory
```

**Solution:**
The workflow creates this automatically. If you see this error:
1. Check the "Create results directory" step completed successfully
2. Verify paths in k6 command are correct (`../Results/...`)

## Debugging Tips

### Enable Verbose Logging
The workflow includes `--verbose` flag for detailed k6 output.

### Check File Existence
The workflow includes a "Verify script dependencies" step that shows:
- Which files exist
- Directory structure
- Environment variables

### Manual Testing
Test the script locally before pushing:

```bash
# On Linux/Mac
cd K6/Scripts
k6 run Main.js --out json=test-results.json

# Check for case sensitivity issues
ls -la | grep -i checkin
```

## Getting Help

1. Review the workflow logs in GitHub Actions
2. Check the "Verify script dependencies" output
3. Look for specific error messages from k6
4. See the main documentation: [GITHUB_ACTIONS_SETUP.md](./GITHUB_ACTIONS_SETUP.md)
