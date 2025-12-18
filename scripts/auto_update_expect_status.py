#!/usr/bin/env python3
import re
from pathlib import Path

root = Path('K6/Scripts')

# Pattern to match expect statements with status, body, or headers
# Captures: response accessor (with optional array index), property type, quote style, message
expect_pattern = re.compile(
    r'expect\((response(?:\[[0-9]+\])?)\.(status|body|headers),\s*([`\'"])(.*?)\3\)'
)

def process_file(path: Path):
    s = path.read_text(encoding='utf-8')
    lines = s.splitlines()
    current_describe = None
    changed = False
    out_lines = []

    describe_re = re.compile(r'describe\s*\(\s*([`\'"])(.*?)\1')

    for line in lines:
        m = describe_re.search(line)
        if m:
            current_describe = m.group(2)

        # Look for expect pattern
        m2 = expect_pattern.search(line)
        if m2:
            response_accessor = m2.group(1)  # e.g., 'response' or 'response[1]'
            property_type = m2.group(2)      # 'status', 'body', or 'headers'
            quote = m2.group(3)              # quote character
            current_msg = m2.group(4)        # current message

            # Make label according to conventions
            if current_describe:
                # According to conventions, do NOT include array/index notation in labels
                new_msg = f"{current_describe} — {property_type}"
            else:
                new_msg = property_type

            # Only update if the message is different
            if current_msg != new_msg:
                # Build new line by replacing the message
                def replacement(match):
                    return f"expect({match.group(1)}.{match.group(2)}, {quote}{new_msg}{quote})"

                new_line = expect_pattern.sub(replacement, line)
                if new_line != line:
                    line = new_line
                    changed = True

        out_lines.append(line)

    if changed:
        path.write_text('\n'.join(out_lines) + '\n', encoding='utf-8')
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
