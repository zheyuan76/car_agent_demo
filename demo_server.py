#!/usr/bin/env python3
"""
Demo 服务器：静态文件 + 图片反向代理
访问 /img-proxy?url=<encoded_url> 时，用正确 Referer 获取图片后转发
"""
import os
import sys
import urllib.request
import urllib.parse
import ssl
from http.server import HTTPServer, SimpleHTTPRequestHandler

DEMO_DIR = os.path.join(os.path.dirname(__file__), "demo")

# 需要代理的域名（403 hotlink 保护）
PROXY_DOMAINS = {
    "pics0.baidu.com", "pics1.baidu.com", "pics2.baidu.com",
    "pics3.baidu.com", "pics4.baidu.com", "pics5.baidu.com",
    "pics6.baidu.com", "pics7.baidu.com", "f7.baidu.com",
    "club1.autoimg.cn", "club2.autoimg.cn", "car1.autoimg.cn",
    "bkimg.cdn.bcebos.com", "iknow-pic.cdn.bcebos.com",
    "i0.hdslb.com", "i1.hdslb.com", "i2.hdslb.com",
    "vd3.bdstatic.com", "u5.iqiyipic.com",
    "p3-sign.toutiaoimg.com",
    "ww1.sinaimg.cn", "ww2.sinaimg.cn", "ww3.sinaimg.cn", "ww4.sinaimg.cn",
}

SSL_CTX = ssl.create_default_context()
SSL_CTX.check_hostname = False
SSL_CTX.verify_mode = ssl.CERT_NONE


class DemoHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DEMO_DIR, **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/img-proxy":
            self._handle_proxy(parsed)
        else:
            super().do_GET()

    def _handle_proxy(self, parsed):
        params = urllib.parse.parse_qs(parsed.query)
        url_list = params.get("url", [])
        if not url_list:
            self.send_error(400, "Missing url param")
            return

        target_url = urllib.parse.unquote(url_list[0])

        try:
            req = urllib.request.Request(
                target_url,
                headers={
                    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                                  "AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
                    "Referer": "https://www.baidu.com/",
                    "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
                },
            )
            with urllib.request.urlopen(req, timeout=10, context=SSL_CTX) as resp:
                data = resp.read()
                content_type = resp.headers.get("Content-Type", "image/jpeg")

            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "public, max-age=3600")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(data)

        except Exception as e:
            self.send_error(502, f"Proxy error: {e}")

    def log_message(self, format, *args):
        # 过滤图片代理日志，保持终端整洁
        if "/img-proxy" not in args[0]:
            super().log_message(format, *args)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    server = HTTPServer(("", port), DemoHandler)
    print(f"Demo server: http://localhost:{port}/")
    print(f"Proxying {len(PROXY_DOMAINS)} blocked domains via /img-proxy")
    server.serve_forever()
