#!/usr/bin/env python3
"""
Inject bilingual content into the viewer HTML.

Usage:
    python inject_content.py content.json output.html
    python inject_content.py content.json  # outputs to viewer-output.html
"""

import json
import sys
from pathlib import Path


def inject_content(viewer_path: Path, content_data: dict, output_path: Path):
    """Inject content into viewer HTML"""

    # Read viewer HTML
    viewer_html = viewer_path.read_text(encoding='utf-8')

    # Create injection script
    content_json = json.dumps(content_data, ensure_ascii=False, indent=2)
    injection = f"<script>window.BILINGUAL_CONTENT = {content_json};</script>"

    # Try to insert before </body>, if not found, append at end
    if '</body>' in viewer_html:
        modified_html = viewer_html.replace('</body>', f'{injection}\n</body>')
    else:
        # For minified HTML without </body>, append at the end
        modified_html = viewer_html + f'\n{injection}'

    # Write output
    output_path.write_text(modified_html, encoding='utf-8')
    print(f"✅ Content injected successfully!")
    print(f"📄 Output: {output_path}")
    print(f"📊 Content size: {len(content_json)} bytes")
    print(f"\nTo view: open {output_path}")


def main():
    if len(sys.argv) < 2:
        print("Usage: python inject_content.py <content.json> [output.html]")
        sys.exit(1)

    # Get script directory
    script_dir = Path(__file__).parent
    skill_dir = script_dir.parent

    # Paths
    content_file = Path(sys.argv[1])
    output_file = Path(sys.argv[2]) if len(sys.argv) > 2 else Path('viewer-output.html')
    viewer_file = skill_dir / 'assets' / 'viewer.html'

    # Validate inputs
    if not content_file.exists():
        print(f"❌ Error: Content file not found: {content_file}")
        sys.exit(1)

    if not viewer_file.exists():
        print(f"❌ Error: Viewer file not found: {viewer_file}")
        sys.exit(1)

    # Load content
    try:
        with open(content_file, 'r', encoding='utf-8') as f:
            content_data = json.load(f)
    except json.JSONDecodeError as e:
        print(f"❌ Error: Invalid JSON in {content_file}: {e}")
        sys.exit(1)

    # Inject and save
    inject_content(viewer_file, content_data, output_file)


if __name__ == '__main__':
    main()
