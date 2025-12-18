#!/usr/bin/env python3
import re
import sys
from pathlib import Path

root = Path('K6/Scripts')
# Capture first arg (for header/index detection) and the message
pattern = re.compile(r'expect\s*\(\s*([^,]+)\s*,\s*([`\'"])(.*?)\2', re.DOTALL)
pass_count = 0
failures = []
for path in root.glob('*.js'):
    s = path.read_text(encoding='utf-8')
    for m in pattern.finditer(s):
        first_arg = m.group(1)
        msg = m.group(3).strip()

        # Rule 1: message must start with describe pattern (e.g., 01_02_Name) OR be a dynamic/backtick template
        is_describe_prefixed = bool(re.match(r'^\d{2}_[0-9]{2}_[A-Za-z0-9_]+', msg))
        is_dynamic = m.group(2) == '`' or bool(re.search(r'\d{2}_[0-9]{2}_', msg))

        if not (is_describe_prefixed or is_dynamic):
            failures.append((str(path), msg, 'label must be prefixed by the describe id (e.g., 01_02_Name — ...)'))
            continue

        # Rule 2: labels must NOT include response array indices like response[1]
        if re.search(r'response\s*\[', msg):
            failures.append((str(path), msg, 'remove array/index notation from the label; use the same describe-based template (e.g., "— status")'))
            continue

        # Rule 3: if first arg mentions headers, the label should include '— headers'
        if re.search(r'\bheaders\b|response\.headers', first_arg):
            if '— headers' not in msg and '—headers' not in msg:
                failures.append((str(path), msg, 'header assertions must use the "— headers" label (e.g., "01_02_Name — headers")'))
                continue

        pass_count += 1

if failures:
    print('Found expect messages that do NOT follow the convention:')
    for item in failures:
        # item is (path, msg) or (path, msg, reason)
        if len(item) == 3:
            p, msg, reason = item
            print(f'- {p}: "{msg}" — {reason}')
        else:
            p, msg = item
            print(f'- {p}: "{msg}"')
    print('\nSee Docs/CONVENTIONS.md for the naming convention.')
    print('If you do not have Python installed locally, run `scripts/install-python.ps1` on Windows or use your OS package manager to install Python 3.10+.')
    sys.exit(1)
else:
    print(f'All {pass_count} expect messages look OK.')
    sys.exit(0)
