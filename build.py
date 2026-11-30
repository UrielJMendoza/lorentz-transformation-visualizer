"""Build the standalone GitHub Pages presentation: python build.py."""
import json
from pathlib import Path

from lorentz import states

ROOT = Path(__file__).resolve().parent


def main() -> None:
    template = (ROOT / 'web' / 'presentation.html').read_text(encoding='utf-8')
    data = json.dumps(states(), separators=(',', ':'), allow_nan=False)
    if template.count('__LORENTZ_STATES__') != 1:
        raise ValueError('Template must have exactly one data placeholder.')
    output = ROOT / 'index.html'
    output.write_text(template.replace('__LORENTZ_STATES__', data), encoding='utf-8')
    print(f'Built {output.name}: 199 Python-computed states, {output.stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
