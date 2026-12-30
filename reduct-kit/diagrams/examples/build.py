# Regenerate with: python3 build.py
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.parent))
from blogkit import Diagram  # noqa: E402


def edge_to_cloud():
    d = Diagram()

    d.zone(0, 0, 330, 412, "Edge")
    for x, name, how in ((18, "Robot", "ROS 2"), (119, "PLC", "MQTT"), (220, "Host", "metrics")):
        d.item(x, 44, 92, 58, name, how)
        d.arrow((x + 46, 102), (x + 46, 136))
    d.item(18, 140, 294, 52, "ReductBridge", accent=True)
    d.arrow((165, 192), (165, 226))
    d.item(65, 230, 200, 62, "ReductStore", "one per device", brand=True)
    d.line((165, 292), (165, 330), dashed=True)
    d.item(65, 330, 200, 62, "Local disk", "FIFO quota", accent=True)

    d.arrow((265, 261), (491, 261))
    d.text(380, 250, "replicate", "text-label-strong")
    d.text(380, 280, "by label", "text-label")

    d.zone(430, 0, 330, 412, "Cloud")
    for x, name, how in (
        (448, "Console", "browse"),
        (549, "Grafana", "charts"),
        (650, "SDKs", "your code"),
    ):
        d.item(x, 44, 92, 58, name, how)
        d.arrow((595, 230), (595, 166), (x + 46, 166), (x + 46, 106))
    d.item(495, 230, 200, 62, "ReductStore", "all devices", brand=True)
    d.line((595, 292), (595, 330), dashed=True)
    d.item(495, 330, 200, 62, "S3 or Azure", "storage backend", accent=True)
    return d


def edge_to_cloud_phone():
    """The same story from top to bottom, 330 wide, for phones."""
    d = Diagram()

    d.zone(0, 0, 330, 312, "Edge")
    for x, name, how in ((18, "Robot", "ROS 2"), (119, "PLC", "MQTT"), (220, "Host", "metrics")):
        d.item(x, 44, 92, 58, name, how)
        d.arrow((x + 46, 102), (x + 46, 136))
    d.item(18, 140, 294, 52, "ReductBridge", accent=True)
    d.arrow((165, 192), (165, 226))
    d.item(65, 230, 200, 62, "ReductStore", "on local disk", brand=True)

    d.arrow((165, 292), (165, 410))
    d.text(177, 350, "replicate by label", "text-label-strong", anchor="start")

    d.zone(0, 370, 330, 230, "Cloud")
    d.item(65, 414, 200, 62, "ReductStore", "on S3 or Azure", brand=True)
    for x, name, how in (
        (18, "Console", "browse"),
        (119, "Grafana", "charts"),
        (220, "SDKs", "your code"),
    ):
        d.item(x, 526, 92, 58, name, how)
        d.arrow((165, 476), (165, 499), (x + 46, 499), (x + 46, 522))
    return d


def hot_standby():
    """The high availability figure of the docs, with no line through a label."""
    d = Diagram()
    d.card(256, 0, 240, 66, "Load balancer", "GET /api/v1/ready")

    d.panel(0, 140, 332, 152, "Primary node", "RS_INSTANCE_ROLE=PRIMARY", anchor="start")
    d.item(36, 206, 228, 64, "ReductStore", "active writer", brand=True)
    d.panel(420, 140, 332, 152, "Secondary node", "RS_INSTANCE_ROLE=SECONDARY", anchor="start")
    d.item(488, 206, 228, 64, "ReductStore", "standby", brand=True)

    d.arrow((358, 66), (358, 238), (268, 238))
    d.text(346, 108, "traffic", anchor="end")
    d.arrow((394, 66), (394, 238), (484, 238), dashed=True)
    d.text(406, 108, "health check", anchor="start")

    d.card(226, 368, 300, 66, "Shared storage", "data and lock file", accent=True, mono_sub=False)
    d.arrow((150, 274), (150, 401), (222, 401), both=True)
    d.text(162, 338, "writes, refreshes lock", anchor="start")
    d.arrow((602, 274), (602, 401), (530, 401), dashed=True, both=True)
    d.text(590, 338, "watches the lock", anchor="end")
    return d


if __name__ == "__main__":
    for name, figure in (
        ("edge-to-cloud", edge_to_cloud),
        ("edge-to-cloud-phone", edge_to_cloud_phone),
        ("hot-standby", hot_standby),
    ):
        figure().save(HERE / f"{name}.svg")
