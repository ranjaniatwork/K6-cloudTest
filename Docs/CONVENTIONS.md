K6 Expect Naming Conventions

Purpose:
- Make `expect(...)` messages traceable to their parent `describe(...)` block for clearer logs and aggregated reports.

Templates:
- Status assertions: `<DescribeName> — status`
  - e.g., `01_01_Printerlogic_OpenApp_SASS — status`
- Body contains: `<DescribeName> — body`
  - e.g., `02_01_Printerlogic_ClientCheckin — body`
- Action success: `<DescribeName> — successful`
  - e.g., `01_07_Printerlogic_DeleteFolder — successful`
- Header checks: `<DescribeName> — headers`
  - e.g., `01_02_Printerlogic_Login_SASS — headers` (used for `expect(response.headers, '... — headers').to.have.property('set-cookie')`)

Notes on indexed/batched responses:
- Do **not** include array/index notation (e.g., `response[1]`) in the expect message. Use the same templates as non-indexed calls (e.g., `— status`, `— body`, `— headers`). This keeps labels stable and consistent across runs.

Style:
- Prefix all expect messages with the exact `describe` identifier (e.g., `01_01_Printerlogic_OpenApp_SASS`).
- Keep messages concise; avoid duplicating token text or numeric codes inside the label (the assertion should check the token/content, the label should remain brief).
- Do **not** include response array indices or implementation details (e.g., `response[1]`) in the label.
- Use TitleCase for `Describe` names; expect messages should be short sentence fragments (e.g., `— status`, `— body`, `— headers`).

Checklist:
- Update existing `expect(...)` messages in `K6/Scripts/*` to follow these templates.
- Fix typos and standardize casing.
- Replace any labels containing `response[<i>]` with the describe-based templates (`— status`, `— body`, `— headers`).
- Add CI check to validate `expect` messages start with the `describe` pattern.

Suggested CI check (grep with regex):
- Regex (POSIX/grep -E):
  - `expect\([^,]+,\s*['\"]\d{2}_[0-9]{2}_[A-Za-z0-9_]+` 
- Example command:
  - `grep -R -n -E "expect\\([^,]+,\\s*['\"]\\d{2}_[0-9]{2}_[A-Za-z0-9_]+" K6/Scripts || true`

Migration note:
- Prefer batch changes in a single PR and include a short note pointing to `K6/CONVENTIONS.md` for reviewers.
