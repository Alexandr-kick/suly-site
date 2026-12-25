#!/usr/bin/env python3
import base64
import json
import os
import uuid
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, urlparse
from urllib.request import Request, urlopen

ROOT = os.path.dirname(os.path.abspath(__file__))
PAYMENTS = {}


def load_env():
    path = os.path.join(ROOT, "payment.env")
    if not os.path.exists(path):
        return
    with open(path, encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip())


def yookassa_enabled():
    return bool(os.environ.get("YOOKASSA_SHOP_ID") and os.environ.get("YOOKASSA_SECRET_KEY"))


def yookassa_request(method, path, payload=None, idempotence=None):
    shop_id = os.environ["YOOKASSA_SHOP_ID"]
    secret = os.environ["YOOKASSA_SECRET_KEY"]
    token = base64.b64encode(f"{shop_id}:{secret}".encode()).decode()
    data = None if payload is None else json.dumps(payload).encode()
    request = Request(
        f"https://api.yookassa.ru/v3{path}",
        data=data,
        method=method,
        headers={
            "Authorization": f"Basic {token}",
            "Content-Type": "application/json",
            "Idempotence-Key": idempotence or str(uuid.uuid4()),
        },
    )
    with urlopen(request, timeout=20) as response:
        return json.loads(response.read().decode())


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def _json(self, code, payload):
        body = json.dumps(payload).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.path != "/api/create-payment":
            self._json(404, {"error": "not_found"})
            return
        length = int(self.headers.get("Content-Length", "0"))
        order = json.loads(self.rfile.read(length).decode() or "{}")
        total = float(order.get("total") or 0)
        if total <= 0:
            self._json(400, {"error": "empty_order"})
            return

        origin = self.headers.get("Origin") or f"http://{self.headers.get('Host')}"
        method = "sbp" if order.get("method") == "sbp" else "bank_card"

        if not yookassa_enabled():
            payment_id = f"test-{uuid.uuid4()}"
            PAYMENTS[payment_id] = {"status": "pending", "orderId": order.get("id")}
            self._json(
                200,
                {
                    "id": payment_id,
                    "test": True,
                    "confirmationUrl": f"{origin}/pay.html?method={method}",
                },
            )
            return

        try:
            payment = yookassa_request(
                "POST",
                "/payments",
                {
                    "amount": {"value": f"{total:.2f}", "currency": "RUB"},
                    "capture": True,
                    "description": f"Заказ SuLy {order.get('id', '')}",
                    "payment_method_data": {"type": method},
                    "confirmation": {
                        "type": "redirect",
                        "return_url": f"{origin}/success.html",
                    },
                    "metadata": {"orderId": order.get("id", "")},
                },
            )
        except (HTTPError, URLError, TimeoutError) as error:
            self._json(502, {"error": "payment_create_failed", "detail": str(error)})
            return

        payment_id = payment.get("id")
        PAYMENTS[payment_id] = payment
        confirmation = payment.get("confirmation") or {}
        return_url = f"{origin}/success.html?payment={payment_id}"
        self._json(
            200,
            {
                "id": payment_id,
                "test": payment.get("test", False),
                "confirmationUrl": confirmation.get("confirmation_url"),
                "returnUrl": return_url,
            },
        )

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/payment-status":
            return super().do_GET()
        payment_id = (parse_qs(parsed.query).get("id") or [""])[0]
        if not payment_id:
            self._json(400, {"error": "missing_id"})
            return
        if payment_id.startswith("test-"):
            self._json(200, {"id": payment_id, "status": "succeeded", "test": True})
            return
        if not yookassa_enabled():
            self._json(400, {"error": "payments_not_configured"})
            return
        try:
            payment = yookassa_request("GET", f"/payments/{payment_id}")
        except (HTTPError, URLError, TimeoutError) as error:
            self._json(502, {"error": "payment_status_failed", "detail": str(error)})
            return
        self._json(200, {"id": payment_id, "status": payment.get("status"), "paid": payment.get("paid")})


if __name__ == "__main__":
    load_env()
    port = int(os.environ.get("PORT", "8080"))
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"SuLy: http://127.0.0.1:{port}/")
    print("YooKassa:", "connected" if yookassa_enabled() else "test mode")
    server.serve_forever()
