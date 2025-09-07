import os
import io
import requests
from flask import Flask, request, Response, abort
from flask_cors import CORS


app = Flask(__name__)
CORS(app)  # Cho phép từ mọi origin, đủ dùng dev/local


@app.get("/download")
def proxy_download():
    source_url = request.args.get("url", type=str)
    if not source_url:
        abort(400, description="Missing 'url' parameter")

    try:
        upstream = requests.get(source_url, stream=True, timeout=30)
    except requests.RequestException as exc:
        abort(502, description=f"Upstream request error: {exc}")

    if upstream.status_code >= 400:
        abort(upstream.status_code, description=f"Upstream returned {upstream.status_code}")

    def generate():
        for chunk in upstream.iter_content(chunk_size=1024 * 64):
            if chunk:
                yield chunk

    headers = {
        "Content-Type": upstream.headers.get("Content-Type", "application/pdf"),
        "Content-Disposition": "attachment; filename=\"test.pdf\"",
        "Cache-Control": "no-store",
    }

    return Response(generate(), headers=headers)


@app.get("/")
def root():
    return {
        "status": "ok",
        "usage": "GET /download?url=https://example.com/file.pdf",
    }


if __name__ == "__main__":
    # Chạy trên 0.0.0.0:5000 để frontend localhost:8000 gọi được
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=False)

