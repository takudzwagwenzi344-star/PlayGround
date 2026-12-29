#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STATIC_DIR="$PROJECT_DIR/app"
WEB_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/home/runner/work/_temp}/omgithub-web}"
PORT="${PORT:-3000}"

/usr/bin/time -p test -f "$STATIC_DIR/index.html"
/usr/bin/time -p mkdir -p "$WEB_DIR"
/usr/bin/time -p env PROJECT_DIR="$PROJECT_DIR" STATIC_DIR="$STATIC_DIR" WEB_DIR="$WEB_DIR" python3 - "$PORT" <<'PY'
import http.server
import os
import sys

port = int(sys.argv[1])
root = os.environ['STATIC_DIR']
web_dir = os.environ['WEB_DIR']
project = os.environ['PROJECT_DIR']
metadata = os.path.join(web_dir, 'deployment-output.json')
with open(metadata, 'w', encoding='utf-8') as output:
    import json
    json.dump({'project': project, 'directory': os.path.abspath(root)}, output)

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=root, **kwargs)

    def do_GET(self):
        if self.path.split('?', 1)[0] == '/favicon.ico':
            self.send_response(204)
            self.end_headers()
            return
        super().do_GET()

    def do_HEAD(self):
        if self.path.split('?', 1)[0] == '/favicon.ico':
            self.send_response(204)
            self.end_headers()
            return
        super().do_HEAD()

    def log_message(self, fmt, *args):
        print('%s - %s' % (self.address_string(), fmt % args), flush=True)

server = http.server.ThreadingHTTPServer(('0.0.0.0', port), Handler)
server.daemon_threads = True
print(f'Serving {root} on 0.0.0.0:{port}', flush=True)
server.serve_forever()
PY
