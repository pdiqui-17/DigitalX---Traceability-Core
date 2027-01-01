"""Sinh dữ liệu mẫu cho trang QR từ các view của lõi (plan v0.5.2 Việc 6).

Nạp schema + trigger + view + seed vào SQLite trong bộ nhớ, đọc v_lot_current, v_lot_status,
v_lot_sources, v_cycle_completeness, v_lot_timeline ⟕ v_record_display_state, rồi làm các bước
của tầng API (bỏ dòng xác minh, đếm dòng private, gộp số đo theo ngày, lấy tên loại hoạt động)
và lọc qua danh sách cột cho phép. Không viết tay file mẫu: sửa seed thì chạy lại script.

Đây là bản sao tạm của logic API (ĐATN): khi có backend, script chuyển sang gọi API.

Ảnh: lõi chỉ giữ đường dẫn file trong kho (evidence.uri) và chưa có ảnh sản phẩm. Dữ liệu mẫu thay chúng bằng ảnh
mẫu theo tools/mock_media.json (ảnh ở apps/qr-web/public/anh-mau/).

Chạy:  python tools/make_mocks.py            (mặc định lùi mọi ngày 12 tháng)
       python tools/make_mocks.py --shift 0  (giữ ngày của seed)
"""
from __future__ import annotations

import argparse
import json
import re
import sqlite3
import sys
from collections import Counter, OrderedDict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DB = ROOT / "db"
OUT = ROOT / "apps" / "qr-web" / "src" / "mocks"
MEDIA = json.loads((ROOT / "tools" / "mock_media.json").read_text(encoding="utf-8"))
MEDIA_DIR = ROOT / "apps" / "qr-web" / "public" / "anh-mau"
MEDIA_URL = "/anh-mau/"
CODES = ["QR-80", "QR-250", "QR-LAC-200"]
LOAD = ["schema.sql", "triggers_sqlite.sql", "views_sqlite.sql", "seed_me.sql", "seed_lac.sql"]
DEMO_DAY = "2027-01-06"  # ngày hội đồng: dữ liệu mẫu không được có mốc sau ngày này

# Danh sách cột cho phép ở mốc 2: bảng của Việc 6, bỏ các cột chỉ có sau Việc 8
# (integrity_state, on_schedule_ratio, verifier_scope). Riêng source_no (Việc 8J) làm sớm (30/12/2026)
# để nhật ký nói được dòng nào của nơi trồng nào.
ALLOW_LOT = ["product_name", "product_image", "quantity", "unit", "packaging_spec", "traced_share",
             "untraceable_share", "complete_share", "verified_share", "undetermined_share", "trace_state",
             "chain_evidence_state"]
# gaps thêm 01/01/2027 (ghi ở plan_v0.5.2_qr.md Việc 6): tên những việc làm vụ trồng chưa đủ bằng chứng và lý do.
ALLOW_SOURCE = ["source_no", "province", "commune", "share", "source_status", "cycle_state", "completeness_ratio",
                "gaps"]
ALLOW_ROW = ["at", "time_precision", "kind", "detail", "source_no", "label_code", "label_text", "verifier_role",
             "verified_at"]
# Thêm 31/12/2026 (ghi ở plan_v0.5.2_qr.md Việc 6): bằng chứng của dòng hoạt động và dòng sự kiện lô có yêu cầu
# bằng chứng: loại file, số yêu cầu, số đã nộp, ngày nộp và đường dẫn xem file. Không trả uri trong kho, sha256,
# người nộp (uri của seed còn chứa mã nông hộ); đường dẫn xem file của dữ liệu mẫu là ảnh mẫu. Ảnh sản phẩm
# (product_image) cũng thêm cùng ngày, lõi chưa có nên dữ liệu mẫu lấy ảnh mẫu theo tên sản phẩm.
ALLOW_EVIDENCE_ROW = ALLOW_ROW + ["evidence"]
ALLOW_PRIVATE = ["kind", "label_code", "count"]
ALLOW_OBS = ["at", "kind", "detail", "source_no", "count"]

# Bộ mẫu chỉ để kiểm thử giao diện (không in QR): tên → (mã gốc, câu SQL thêm vào sau seed)
VARIANTS = {
    # K4 trong db/run_scenarios.py: lần phun thuốc của hộ A bị từ chối
    "k4": ("QR-80", """
        INSERT INTO verification (verification_id, activity_revision_id, lot_revision_id, lot_event_id,
          verifier_id, result, method, note, supersedes_verification_id, supersede_reason, verified_at, recorded_at)
        VALUES ('ver_ph_a_rej', 'ph_a_r1', NULL, NULL, 'u_ktv', 'rejected', 'field_visit',
          'Ảnh không rõ, không xác định đúng thuốc', NULL, NULL, '2027-02-20T09:00:00', '2027-02-20T09:00:00');"""),
    # Một phần nguyên liệu không rõ nguồn được gộp vào (giống ca R1 của smoke_test): chuỗi riêng QR-T1
    "untraceable": ("QR-T1", """
        INSERT INTO lot VALUES ('lot_unk', 'P-UNK', 'commingled', NULL, 'u_fns', '2027-02-11T09:00:00', 'app', NULL);
        INSERT INTO lot_revision VALUES ('lot_unk_r1', 'lot_unk', 1, 'Hạt mè mua ngoài', 600, 'kg', NULL, NULL,
          'u_fns', '2027-02-11T09:00:00', NULL);
        INSERT INTO lot VALUES ('lot_t1', 'QR-T1', 'commingled', NULL, 'u_fns', '2027-02-14T09:00:00', 'app', NULL);
        INSERT INTO lot_revision VALUES ('lot_t1_r1', 'lot_t1', 1, 'Hạt mè rang', 1000, 'kg', NULL, NULL,
          'u_fns', '2027-02-14T09:00:00', NULL);
        INSERT INTO lot_event VALUES ('ev_t1', 'commingling', 'lot_t1', NULL, '2027-02-14T09:00:00', 'minute',
          'fac_tm', 'u_fns', 'u_fns', '2027-02-14T09:00:00', 'app', NULL);
        INSERT INTO lot_input VALUES ('ev_t1', 'lot_ha', 400, 'kg', 'u_fns', '2027-02-14T09:00:00');
        INSERT INTO lot_input VALUES ('ev_t1', 'lot_unk', 600, 'kg', 'u_fns', '2027-02-14T09:00:00');"""),
}

DATE_RE = re.compile(r"^(\d{4})(-\d{2}-\d{2}.*)$")


def load(extra_sql: str | None = None) -> sqlite3.Connection:
    con = sqlite3.connect(":memory:")
    con.execute("PRAGMA foreign_keys = ON")
    for f in LOAD:
        con.executescript((DB / f).read_text(encoding="utf-8"))
    if extra_sql:
        con.executescript(extra_sql)
    con.row_factory = sqlite3.Row
    return con


def pick(row: dict, cols: list[str]) -> OrderedDict:
    return OrderedDict((c, row.get(c)) for c in cols)


def shift(value, months: int):
    if months == 0 or not isinstance(value, str):
        return value
    m = DATE_RE.match(value)
    if not m:
        return value
    assert months % 12 == 0, "chỉ hỗ trợ lùi theo năm tròn"
    return f"{int(m.group(1)) - months // 12}{m.group(2)}"


def media_url(name: str | None) -> str | None:
    return MEDIA_URL + name if name else None


def evidence(con: sqlite3.Connection, kind: str, ref_id: str, months: int) -> dict | None:
    """Bằng chứng của một hoạt động (lần ghi hiện tại) hoặc một sự kiện lô, đếm giống v_activity_status và
    v_lot_event_status: hai file cùng sha256 chỉ tính một. None khi loại việc không có yêu cầu bằng chứng."""
    if kind == "activity":
        req_sql = """SELECT er.evidence_kind, er.min_count FROM evidence_requirement er
                     JOIN activity a ON a.activity_type_id = er.activity_type_id WHERE a.activity_id = ?"""
        link = "l.activity_revision_id = (SELECT revision_id FROM v_activity_current WHERE activity_id = ?)"
        type_sql = "SELECT activity_type_id FROM activity WHERE activity_id = ?"
    elif kind == "lot_event":
        req_sql = """SELECT er.evidence_kind, er.min_count FROM evidence_requirement er
                     JOIN lot_event ev ON ev.event_type = er.lot_event_type WHERE ev.event_id = ?"""
        link = "l.lot_event_id = ?"
        type_sql = "SELECT event_type FROM lot_event WHERE event_id = ?"
    else:
        return None
    reqs = con.execute(req_sql + " ORDER BY er.evidence_kind", (ref_id,)).fetchall()
    if not reqs:
        return None
    files = con.execute(f"""
        SELECT e.evidence_kind AS kind, MIN(e.recorded_at) AS at
        FROM evidence_link l JOIN evidence e ON e.evidence_id = l.evidence_id
        WHERE {link}
        GROUP BY e.evidence_kind, COALESCE(LOWER(e.sha256), e.evidence_id)
        ORDER BY at, kind""", (ref_id,)).fetchall()
    have = Counter(f["kind"] for f in files)
    work = con.execute(type_sql, (ref_id,)).fetchone()[0]   # loại việc: chỉ để chọn ảnh mẫu, không trả ra
    return {
        "requirements": [{"kind": k, "required": n, "provided": have[k]} for k, n in reqs],
        "files": [{"kind": f["kind"], "at": shift(f["at"], months),
                   "url": media_url(MEDIA["evidence"].get(f"{work}:{f['kind']}"))} for f in files],
    }


def gaps(con: sqlite3.Connection, cycle_id: str | None) -> list[dict]:
    """Những việc làm một chu kỳ chưa đủ bằng chứng, mỗi việc kèm lý do. Chỉ đọc kết luận lõi đã tính, cùng điều kiện
    với v_cycle_completeness: việc bắt buộc đã đến hạn mà chưa ghi hoặc đã ghi nhưng chưa đủ (v_cycle_expected), và
    việc khác đã ghi mà chưa đủ hoặc bị từ chối (n_other_problem). Việc private chỉ trả lý do, không trả tên."""
    if cycle_id is None:
        return []
    rows = con.execute("""
        SELECT t.name, t.public_level, e.schedule_state, e.evidence_completeness, e.verification_state,
               e.window_start AS at
        FROM v_cycle_expected e JOIN activity_type t ON t.activity_type_id = e.activity_type_id
        WHERE e.cycle_id = :c AND (e.schedule_state = 'not_recorded'
          OR (e.schedule_state IN ('off_schedule', 'on_schedule')
              AND (e.evidence_completeness <> 'complete' OR e.verification_state = 'rejected')))
        UNION ALL
        SELECT t.name, t.public_level, NULL, s.evidence_completeness, s.verification_state, s.performed_at
        FROM v_activity_status s JOIN activity_type t ON t.activity_type_id = s.activity_type_id
        WHERE s.cycle_id = :c AND (s.evidence_completeness <> 'complete' OR s.verification_state = 'rejected')
          AND NOT EXISTS (SELECT 1 FROM v_cycle_expected x WHERE x.cycle_id = s.cycle_id AND x.activity_id = s.activity_id)
        ORDER BY at, 1""", {"c": cycle_id}).fetchall()
    due, done, other = con.execute("""SELECT n_due, n_evidence_complete, n_other_problem FROM v_cycle_completeness
                                      WHERE cycle_id = ?""", (cycle_id,)).fetchone()
    assert len(rows) == due - done + other, f"{cycle_id}: số việc thiếu không khớp v_cycle_completeness"
    def state(r) -> str:
        if r["schedule_state"] == "not_recorded":
            return "not_recorded"
        return "rejected" if r["verification_state"] == "rejected" else r["evidence_completeness"]
    return [{"activity": None if r["public_level"] == "private" else r["name"], "state": state(r)} for r in rows]


def build(con: sqlite3.Connection, code: str, months: int) -> dict:
    lot_id = con.execute("SELECT lot_id FROM lot WHERE public_code = ?", (code,)).fetchone()
    if lot_id is None:
        raise SystemExit(f"không có lô {code}")
    lot_id = lot_id[0]

    status = dict(con.execute("SELECT * FROM v_lot_status WHERE lot_id = ?", (lot_id,)).fetchone())
    current = dict(con.execute("SELECT * FROM v_lot_current WHERE lot_id = ?", (lot_id,)).fetchone())
    current["product_image"] = media_url(MEDIA["products"].get(current["product_name"]))
    lot = pick({**current, **status}, ALLOW_LOT)

    # Nguồn: sắp theo tỷ lệ góp giảm dần, hòa thì theo source_lot_id (chỉ để sắp, không trả ra).
    # source_no: số thứ tự 1, 2, 3… của các nguồn truy được theo đúng thứ tự này (Việc 8J); nguồn không
    # truy được thì NULL. Chu kỳ nguồn → source_no dùng để gắn nguồn cho dòng nhật ký; một chu kỳ góp
    # nhiều lô thu hoạch thì lấy số nhỏ nhất.
    sources, cycle_no = [], {}
    for r in con.execute("""
        SELECT s.source_lot_id, s.cycle_id, s.share, s.source_status, f.province, f.commune,
               cc.cycle_state, cc.completeness_ratio
        FROM v_lot_sources s
        LEFT JOIN cultivation_cycle c ON c.cycle_id = s.cycle_id
        LEFT JOIN plot p              ON p.plot_id = c.plot_id
        LEFT JOIN farm f              ON f.farm_id = p.farm_id
        LEFT JOIN v_cycle_completeness cc ON cc.cycle_id = s.cycle_id
        WHERE s.root_lot_id = ?
        ORDER BY s.share DESC, s.source_lot_id""", (lot_id,)):
        r = dict(r)
        r["source_no"] = None
        if r["source_status"] == "harvest":
            r["source_no"] = sum(1 for x in sources if x["source_no"] is not None) + 1
            cycle_no.setdefault(r["cycle_id"], r["source_no"])
        r["gaps"] = gaps(con, r["cycle_id"])
        sources.append(pick(r, ALLOW_SOURCE))

    # Nhật ký
    rows, private, obs = [], Counter(), Counter()
    for r in con.execute("""
        SELECT t.at, t.time_precision, t.kind, t.detail, t.kind_rank, t.cycle_id, t.ref_id,
               d.label_code, d.label_text, d.verifier_role, d.verified_at, d.public_level,
               at2.name AS activity_name
        FROM v_lot_timeline t
        LEFT JOIN v_record_display_state d ON d.record_kind = t.kind AND d.record_id = t.ref_id
        LEFT JOIN activity a       ON t.kind = 'activity' AND a.activity_id = t.ref_id
        LEFT JOIN activity_type at2 ON at2.activity_type_id = a.activity_type_id
        WHERE t.root_lot_id = ?
        ORDER BY t.at, t.kind_rank""", (lot_id,)):
        r = dict(r)
        kind = r["kind"]
        r["source_no"] = cycle_no.get(r["cycle_id"])      # NULL với dòng của chuỗi lô
        if kind == "verification":
            continue                                    # lịch sử xác minh là thông tin nội bộ
        if kind == "activity" and r["public_level"] == "private":
            private[r["label_code"]] += 1               # chỉ trả số đếm theo nhãn
            continue
        if kind == "observation":
            obs[(r["at"][:10], r["detail"], r["source_no"])] += 1   # gộp theo ngày, loại cảm biến, nguồn
            continue
        if kind == "cycle_anchor":
            r["detail"] = None                          # detail đang là cycle_id (khóa nội bộ)
        if kind == "activity":
            r["detail"] = r["activity_name"]            # mã loại hoạt động là nội bộ; trả tên
        if kind in ("activity", "lot_event"):
            r["evidence"] = evidence(con, kind, r["ref_id"], months)
            rows.append((r["at"], r["kind_rank"], pick(r, ALLOW_EVIDENCE_ROW)))
        else:
            rows.append((r["at"], r["kind_rank"], pick(r, ALLOW_ROW)))
    for (day, sensor, no), n in obs.items():
        rows.append((day, 3, pick({"at": day, "kind": "observation", "detail": sensor, "source_no": no, "count": n},
                                  ALLOW_OBS)))
    rows.sort(key=lambda x: (x[0], x[1], x[2].get("source_no") or 0))
    timeline = [x[2] for x in rows]
    timeline += [pick({"kind": "private", "label_code": k, "count": n}, ALLOW_PRIVATE)
                 for k, n in sorted(private.items(), key=lambda kv: str(kv[0]))]

    for row in timeline:
        for k in ("at", "verified_at"):
            if k in row:
                row[k] = shift(row[k], months)
    return {"code": code, "lot": lot, "sources": sources, "timeline": timeline}


INTERNAL_KEYS = re.compile(r"_id$")


def check(data: dict, con: sqlite3.Connection) -> None:
    """Kiểm theo tinh thần W-QR5: không khóa nội bộ, không mã nội bộ, không ngày sau ngày demo."""
    internal = {r[0] for r in con.execute(
        "SELECT lot_id FROM lot UNION SELECT cycle_id FROM cultivation_cycle UNION SELECT farm_id FROM farm "
        "UNION SELECT agent_id FROM agent UNION SELECT activity_id FROM activity UNION SELECT code FROM activity_type "
        "UNION SELECT name FROM farm")}
    def walk(x, path):
        if isinstance(x, dict):
            for k, v in x.items():
                assert not INTERNAL_KEYS.search(k), f"{path}.{k}: khóa nội bộ"
                walk(v, f"{path}.{k}")
        elif isinstance(x, list):
            for i, v in enumerate(x):
                walk(v, f"{path}[{i}]")
        elif isinstance(x, str):
            assert x not in internal, f"{path}: giá trị trùng mã nội bộ {x!r}"
    walk(data, data["code"])
    for row in data["timeline"]:
        for k in ("at", "verified_at"):
            v = row.get(k)
            assert v is None or v[:10] <= DEMO_DAY, f"{data['code']}: {k}={v} sau ngày demo {DEMO_DAY}"
        for f in (row.get("evidence") or {}).get("files", []):
            assert f["at"][:10] <= DEMO_DAY, f"{data['code']}: file bằng chứng ngày {f['at']} sau ngày demo"


def check_media() -> None:
    """Mọi ảnh được dùng phải có file và có ghi nguồn (giấy phép của ảnh yêu cầu); mọi file trong thư mục ảnh
    phải được dùng và ghi nguồn."""
    used = set(MEDIA["products"].values()) | set(MEDIA["evidence"].values())
    on_disk = {p.name for p in MEDIA_DIR.iterdir() if p.is_file()}
    credits = MEDIA["credits"]
    assert used <= on_disk, f"thiếu file ảnh: {sorted(used - on_disk)}"
    assert on_disk <= set(credits), f"ảnh chưa ghi nguồn: {sorted(on_disk - set(credits))}"
    assert set(credits) <= used, f"ghi nguồn cho ảnh không dùng: {sorted(set(credits) - used)}"


def write(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--shift", type=int, default=12, help="số tháng lùi ngày (bội của 12; 0 = giữ nguyên)")
    args = ap.parse_args()

    check_media()
    con = load()
    for code in CODES:
        data = build(con, code, args.shift)
        check(data, con)
        write(OUT / f"{code}.json", data)
        print(f"{code}: {len(data['sources'])} nguồn, {len(data['timeline'])} dòng nhật ký")
    for name, (code, sql) in VARIANTS.items():
        vcon = load(sql)
        data = build(vcon, code, args.shift)
        check(data, vcon)
        write(OUT / "test" / f"{name}.json", data)
        print(f"test/{name} ({code}): {len(data['sources'])} nguồn, {len(data['timeline'])} dòng nhật ký")


if __name__ == "__main__":
    main()
