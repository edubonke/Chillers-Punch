# Test actual static directory semantics, including 404, without Vite SPA fallback.
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
import os, sys
root=Path(sys.argv[1]).resolve()
base="/Chillers-Punch"
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(root),**kwargs)
    def translate_path(self,path):
        parsed=urlsplit(path)
        if parsed.path==base or parsed.path.startswith(base+"/"):
            return super().translate_path(parsed.path[len(base):] or "/")
        return str(root/"__outside_project__")
    def send_error(self,code,message=None,explain=None):
        if code==404:
            data=(root/"404.html").read_bytes()
            self.send_response(404);self.send_header("Content-Type","text/html; charset=utf-8");self.send_header("Content-Length",str(len(data)));self.end_headers()
            if self.command!="HEAD": self.wfile.write(data)
        else: super().send_error(code,message,explain)
ThreadingHTTPServer(("127.0.0.1",4174),Handler).serve_forever()
