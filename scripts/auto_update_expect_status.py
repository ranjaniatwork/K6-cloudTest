#!/usr/bin/env python3
import re
from pathlib import Path

root = Path('K6/Scripts')
expect_status_pattern = re.compile(r"expect\((response(?:\[[0-9]+\])?\.status),\s*([`'"])(.*?)\2\)\s*\.to\.equal\(([0-9]{3})\)")

def process_file(path: Path):
    s = path.read_text()
    lines = s.splitlines()
    current_describe = None
    changed = False
    out_lines = []

    describe_re = re.compile(r"describe\s*\(\s*([`'"])(.*?)\1")

    for i, line in enumerate(lines):
        m = describe_re.search(line)
        if m:
            current_describe = m.group(2)
        # look for expect status pattern
        m2 = expect_status_pattern.search(line)
        if m2:
            status_expr = m2.group(1)  # e.g., response or response[1].status
            quote = m2.group(2)
            # make label
            if current_describe:
                if '[' in status_expr:
                    # response[1].status -> response[1] status
                    idx = status_expr.find(']')
                    arr_part = status_expr[:idx+1]
                    new_msg = f"{current_describe} — {arr_part} status"
                else:
                    new_msg = f"{current_describe} — status"
            else:
                new_msg = "status"
            # build new line replacing the message but keeping .to.equal(code)
            new_line = expect_status_pattern.sub(lambda mm: f"expect({mm.group(1)}, {quote}{new_msg}{quote}).to.equal({mm.group(4)})", line)
            if new_line != line:
                line = new_line
                changed = True
        out_lines.append(line)

    if changed:
        path.write_text('\n'.join(out_lines) + '\n')
    return changed

if __name__ == '__main__':
    changed_files = []
    for path in sorted(root.glob('*.js')):
        if process_file(path):
            changed_files.append(str(path))
    if changed_files:
        print('Updated files:')
        for f in changed_files:
            print(f'- {f}')
    else:
        print('No changes needed.')
