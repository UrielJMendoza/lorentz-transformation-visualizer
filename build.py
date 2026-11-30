"""Build the standalone GitHub Pages presentation: python build.py."""
import json
from pathlib import Path

from lorentz import states

ROOT = Path(__file__).resolve().parent


def main() -> None:
    template = (ROOT / 'web' / 'presentation.html').read_text(encoding='utf-8')
    replacements = {
        '__LORENTZ_STATES__': json.dumps(states(), separators=(',', ':'), allow_nan=False),
        '__PRESENTATION_CSS__': (ROOT / 'web' / 'presentation.css').read_text(encoding='utf-8'),
        '__DIAGRAM_JS__': (ROOT / 'web' / 'diagram.js').read_text(encoding='utf-8'),
    }
    for placeholder, content in replacements.items():
        if template.count(placeholder) != 1:
            raise ValueError(f'Template must contain exactly one {placeholder} placeholder.')
        template = template.replace(placeholder, content)
    output = ROOT / 'index.html'
    output.write_text(template, encoding='utf-8')
    print(f'Built {output.name}: 199 Python-computed states, {output.stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
