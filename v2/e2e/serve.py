"""Menyajikan hasil build untuk tes: python e2e/serve.py <folder build> [port]. Terpisah dari server playtest di 4174."""
import functools, http.server, sys

class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(self, *a): pass
    def end_headers(self): self.send_header('Cache-Control', 'no-store'); super().end_headers()

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 256   # banyak browser membuka halaman bersamaan

Server(('127.0.0.1', int(sys.argv[2]) if len(sys.argv) > 2 else 4181), functools.partial(Handler, directory=sys.argv[1])).serve_forever()
