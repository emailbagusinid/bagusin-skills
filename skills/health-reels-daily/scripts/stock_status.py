"""Cek stok reels kesehatan. Usage: python stock_status.py [path/ke/queue.json]
Mencetak JSON: jumlah stok siap (rendered/approved/scheduled bertanggal masa depan), kekurangan, dan topik backlog berikutnya."""
import json, sys, re, datetime as dt
Q = sys.argv[1] if len(sys.argv) > 1 else "D:/AI WORKSPACE/bagusin Claude Video Editor/content/health-reels/queue.json"
B = Q.replace("queue.json", "backlog.md")
q = json.load(open(Q, encoding="utf8")); st = q["settings"]
now = dt.datetime.now(dt.timezone(dt.timedelta(hours=7)))
today = now.date()
ready, sched, used = [], [], 0
for it in q["items"]:
    s = it["status"]
    if s in ("rendered", "approved"): ready.append(it["id"])
    elif s == "scheduled":
        d = it.get("scheduledFor")
        if d and dt.date.fromisoformat(d[:10]) > today: sched.append(it["id"])
need = st["stockDays"] * st["perDay"]
have = len(ready) + len(sched)
deficit = max(0, need - have)
nxt = []
try:
    done = {it["topic"] for it in q["items"]} | {it["id"] for it in q["items"]}
    for ln in open(B, encoding="utf8"):
        m = re.match(r"\|\s*(B\d+)\s*\|\s*([^|]+?)\s*\|\s*(\w+)\s*\|\s*([^|]+?)\s*\|\s*backlog\s*\|", ln)
        if m and m.group(2) not in done: nxt.append({"id": m.group(1), "topic": m.group(2), "risk": m.group(3), "style": m.group(4)})
except FileNotFoundError: pass
print(json.dumps({"today_wib": str(today), "stock_needed": need, "ready_unscheduled": ready, "scheduled_future": sched, "deficit": deficit,
                  "next_topics": nxt[:deficit], "approval_required": st["approvalRequired"], "tag": st["accountTag"]}, ensure_ascii=False, indent=1))
