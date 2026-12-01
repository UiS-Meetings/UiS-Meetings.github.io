#!/usr/bin/env bash
# Run from any directory. Press Ctrl+C to stop the local preview.
set -eu
cd -- "$(dirname -- "$0")"
python3 - "${1:-8000}" <<'PY'
import errno
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
from urllib.request import urlopen

try:
    port = int(sys.argv[1])
    if not 1 <= port <= 65535:
        raise ValueError
except ValueError:
    sys.exit("Please use a port number between 1 and 65535, e.g. bash start.sh 8001")

address = f"http://127.0.0.1:{port}"
try:
    server = ThreadingHTTPServer(("127.0.0.1", port), SimpleHTTPRequestHandler)
except OSError as error:
    if error.errno != errno.EADDRINUSE:
        sys.exit(f"Could not start the preview: {error.strerror}")
    try:
        with urlopen(address, timeout=2) as response:
            same_site = response.read() == Path("index.html").read_bytes()
    except OSError:
        same_site = False
    if same_site:
        print(f"Your website is already running. Open {address}")
        print("No need to start it again. Save your edits and refresh your browser.")
        sys.exit(0)
    sys.exit(f"Port {port} is being used by another service.\nTry a different port: bash start.sh {8001 if port == 65535 else port + 1}")

print(f"Open {address} in your browser. Press Ctrl+C to stop.", flush=True)
with server:
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nPreview stopped.")
PY
