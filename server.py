"""
Sayali's Cutoff Prediction - JEE Mains 2025 Maharashtra
Python backend using only stdlib (no pip install needed)
Run: python server.py
"""

import http.server
import json
import os
import urllib.parse
import webbrowser
from pathlib import Path

PORT = 8080
BASE_DIR = Path(__file__).parent

# Load college data
with open(BASE_DIR / "backend" / "data" / "colleges.json", encoding="utf-8") as f:
    COLLEGES = json.load(f)

class APIHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        params = urllib.parse.parse_qs(parsed.query)

        # Helper to get single param
        def p(key, default=None):
            return params.get(key, [default])[0]

        # API routes
        if path == "/api/colleges":
            city = p("city")
            result = COLLEGES
            if city and city.lower() != "all":
                result = [c for c in result if c["city"].lower() == city.lower()]
            return self._json(result)

        if path.startswith("/api/college/"):
            name = urllib.parse.unquote(path[len("/api/college/"):]).lower()
            college = next((c for c in COLLEGES if name in c["college"].lower()), None)
            if not college:
                return self._json({"error": "College not found"}, 404)
            return self._json(college)

        if path == "/api/filter":
            try:
                rank = int(p("rank", "0"))
            except ValueError:
                return self._json({"error": "Invalid rank"}, 400)

            category = (p("category", "general") or "general").lower()
            city = p("city")
            cutoff_key = "obc_cutoff" if category == "obc" else "general_cutoff"

            filtered = COLLEGES
            if city and city.lower() != "all":
                filtered = [c for c in filtered if c["city"].lower() == city.lower()]

            eligible = []
            for college in filtered:
                matching = [b for b in college.get("branches", []) if b[cutoff_key] >= rank]
                if matching:
                    eligible.append({
                        "college": college["college"],
                        "city": college["city"],
                        "type": college["type"],
                        "branches": matching,
                    })

            eligible.sort(key=lambda c: min(b[cutoff_key] for b in c["branches"]))

            return self._json({
                "rank": rank,
                "category": category,
                "totalColleges": len(eligible),
                "results": eligible,
            })

        if path == "/api/search":
            q = (p("q", "") or "").lower()
            if not q:
                return self._json(COLLEGES)

            results = [
                c for c in COLLEGES
                if q in c["college"].lower()
                or q in c["city"].lower()
                or any(q in b["name"].lower() for b in c.get("branches", []))
            ]
            return self._json(results)

        if path == "/api/cities":
            return self._json(sorted(set(c["city"] for c in COLLEGES)))

        if path == "/api/branches":
            branches = set()
            for c in COLLEGES:
                for b in c.get("branches", []):
                    branches.add(b["name"])
            return self._json(sorted(branches))

        if path == "/api/compare-branch":
            branch = (p("branch", "") or "").lower()
            category = (p("category", "general") or "general").lower()
            city = p("city")

            if not branch:
                return self._json({"error": "Provide branch"}, 400)

            cutoff_key = "obc_cutoff" if category == "obc" else "general_cutoff"

            filtered = COLLEGES
            if city and city.lower() != "all":
                filtered = [c for c in filtered if c["city"].lower() == city.lower()]

            comparisons = []
            for college in filtered:
                br = next((b for b in college.get("branches", []) if branch in b["name"].lower()), None)
                if br:
                    comparisons.append({
                        "college": college["college"],
                        "city": college["city"],
                        "branch": br["name"],
                        "cutoff": br[cutoff_key],
                    })
            comparisons.sort(key=lambda x: x["cutoff"])
            return self._json(comparisons)

        # Serve index.html for root and SPA routes
        if path in ("/", "/predict", "/compare") or not path.startswith("/api"):
            if path == "/" or not os.path.exists(str(BASE_DIR / path.lstrip("/"))):
                self.path = "/index.html"

        return super().do_GET()

    def _json(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        # Quieter logging
        if "/api/" in str(args[0]) if args else False:
            super().log_message(format, *args)

if __name__ == "__main__":
    print("\n" + "=" * 55)
    print(" Sayali's Cutoff Prediction - JEE Mains 2025")
    print(f" {len(COLLEGES)} colleges for Sayali | Pune · Mumbai · Nagpur")
    print("=" * 55)
    print(f"\n Server: http://localhost:{PORT}")
    print(" Press Ctrl+C to stop\n")

    server = http.server.HTTPServer(("", PORT), APIHandler)

    try:
        webbrowser.open(f"http://localhost:{PORT}")
    except Exception:
        pass

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()