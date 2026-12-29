"""Content security policy of the app page: which code may run, and where the page may load from or send to.
It is switched on by a small script right after the app's template and before the app starts (support.js boots on
DOMContentLoaded). A plain <meta> in the head would come before the template, and the browser would then report every
onClick="{{ … }}" placeholder in it as blocked code. 'wasm-unsafe-eval' only lets the PDF reader and the 3D
viewer start their own WebAssembly parts; text can't be turned into code (since v350 the app's code is a file, app.js)."""
import re

RULES = [
    "default-src 'self'",
    "script-src 'self' 'wasm-unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://i.ytimg.com",
    "font-src 'self' data:",
    "media-src 'self' data: blob: https:",  # Bible audio, and videos the person adds by link
    "connect-src 'self' data: blob: https://openbible.com https://archive.org https://*.archive.org https://docs.google.com https://www.youtube.com",
    "frame-src 'self' https://www.youtube-nocookie.com",  # 'self': the right page of two pages side by side
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
]
SCRIPT = ("<script>(function(){var m=document.createElement('meta');m.httpEquiv='Content-Security-Policy';m.content=\""
          + '; '.join(RULES) + '";document.head.appendChild(m)})();</script>')


def check(html):
    assert html.count(SCRIPT) == 1, 'The content security policy script in index.html must match tools/ci/csp.py'
    at = html.index(SCRIPT)
    data = html.index('<script type="text/x-dc"')
    assert html.index('</x-dc>') < at < data, 'The policy script belongs right after </x-dc>'
    end = html.index('</script>', data) + 9
    assert '<script' not in html[end:], 'An inline script after the policy would be blocked'
