"""Fills a local ReductStore with the records of the ReductConsole picture.

docker run -p 8391:8383 -e RS_API_TOKEN=my-token reduct/store:latest
pip install reduct-py
python3 reduct-kit/pictures/console_data.py
python3 reduct-kit/pictures/console_shot.py
"""

from pathlib import Path
import asyncio, time, random, json, math
from reduct import Client

P = Path(__file__).resolve().parents[2] / "static/img/playground"


async def m():
    c = Client("http://127.0.0.1:8391", api_token="my-token")
    b = await c.create_bucket("robot", exist_ok=True)
    now = time.time()
    random.seed(4)
    im = [
        (P / f).read_bytes()
        for f in ("orion-camera.jpg", "orion-ir-1.jpg", "orion-ir-2.jpg", "orion-ir-3.jpg")
    ]
    zones = ["dock", "aisle", "ramp", "charger"]
    for i in range(170):
        t = now - 3500 + i * 20 + random.random() * 3
        z = zones[(i // 14) % 4]
        sp = round(abs(math.sin(i / 9)) * 1.2, 2)
        if random.random() < 0.9:
            await b.write(
                "camera/front",
                im[0],
                t,
                content_type="image/jpeg",
                labels={"zone": z, "speed": str(sp), "fault": "true" if i % 37 == 5 else "false"},
            )
        if i % 2:
            await b.write(
                "camera/infrared",
                im[1 + i % 3],
                t,
                content_type="image/jpeg",
                labels={"zone": z, "speed": str(sp)},
            )
        await b.write(
            "telemetry/battery",
            json.dumps(
                {"voltage": round(25.6 - i * 0.01, 2), "current": round(sp * 3, 2)}
            ).encode(),
            t,
            content_type="application/json",
            labels={"zone": z},
        )
        if i % 5 == 0:
            await b.write(
                "logs/navigation",
                f"[INFO] goal reached in zone {z}".encode(),
                t,
                content_type="text/plain",
                labels={"level": "info", "zone": z},
            )


asyncio.run(m())
