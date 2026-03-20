#!/usr/bin/env python3
"""Fix absolute paths in Next.js static export for S3 hosting.
Rewrites all HTML files to use relative paths for _next/ assets and internal links."""

import os
import re
from pathlib import Path

OUT_DIR = Path('/home/user/workspace/ai-tools-directory/out')

def get_relative_prefix(html_path):
    """Calculate the relative path prefix from an HTML file back to the root."""
    rel = html_path.relative_to(OUT_DIR)
    depth = len(rel.parts) - 1  # subtract the file itself
    if depth <= 0:
        return './'
    return '../' * depth

def fix_html_file(html_path):
    with open(html_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    prefix = get_relative_prefix(html_path)
    
    # Fix _next/ references (CSS, JS, fonts, images)
    content = re.sub(r'(href|src|as)="/_next/', rf'\1="{prefix}_next/', content)
    content = re.sub(r'(href|src)="/favicon', rf'\1="{prefix}favicon', content)
    
    # Fix internal links (but not external URLs)
    # href="/tool/chatgpt/" -> href="../tool/chatgpt/" etc.
    def fix_internal_link(match):
        attr = match.group(1)
        path = match.group(2)
        # Skip external URLs, anchors, and data URIs
        if path.startswith(('http://', 'https://', '#', 'mailto:', 'data:', 'javascript:')):
            return match.group(0)
        # Skip _next (already handled)
        if path.startswith('/_next/'):
            return match.group(0)
        # Remove leading /
        clean_path = path.lstrip('/')
        return f'{attr}="{prefix}{clean_path}"'
    
    content = re.sub(r'(href)="/([^"]*)"', fix_internal_link, content)
    
    # Fix canonical URLs - leave them as-is (they should be absolute)
    # Fix JSON-LD and meta tags that reference the site
    
    if content != original:
        with open(html_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return True
    return False

def main():
    html_files = list(OUT_DIR.rglob('*.html'))
    print(f"Processing {len(html_files)} HTML files...")
    
    fixed = 0
    for html_file in html_files:
        if fix_html_file(html_file):
            fixed += 1
    
    print(f"Fixed {fixed} / {len(html_files)} files")

if __name__ == '__main__':
    main()
