#!/usr/bin/env python3
"""
unclutterbot · P0 最小样例：图片 -> 物体检测 -> 物品清单

用法：
    python detect.py <图片>                # 打印清单 + 画框
    python detect.py <图片> -o out.jpg     # 指定输出图
    python detect.py <图片> --json out.json # 存 JSON 清单

说明：
    - 用 YOLOv8n（最小的预训练模型，首次运行会下载 ~6MB）
    - 完全本地运行，图片不上传
    - 这里的"物体清单" = 检测到的类别 + 数量 + 位置（相对坐标）
"""
import argparse
import json
import sys

from ultralytics import YOLO

# 轻量模型；首次会自动下载 yolov8n.pt
MODEL = "yolov8n.pt"


def detect(image: str, out_image: str | None = None, conf: float = 0.25):
    model = YOLO(MODEL)
    results = model(image, conf=conf, verbose=False)
    r = results[0]

    items = []
    boxes = []
    for box in r.boxes:
        cls = int(box.cls[0])
        name = model.names.get(cls, str(cls))
        c = float(box.conf[0])
        xyxy = [float(v) for v in box.xyxy[0].tolist()]
        items.append({"class": name, "confidence": round(c, 3), "box_xyxy": xyxy})
        boxes.append((name, c, xyxy))

    # 统计每类数量
    counts = {}
    for it in items:
        counts[it["class"]] = counts.get(it["class"], 0) + 1

    # 画框（如果指定了输出图）
    if out_image:
        import cv2
        img = cv2.imread(image)
        for name, c, (x1, y1, x2, y2) in boxes:
            x1, y1, x2, y2 = int(x1), int(y1), int(x2), int(y2)
            cv2.rectangle(img, (x1, y1), (x2, y2), (200, 120, 50), 2)
            cv2.putText(img, f"{name} {c:.2f}", (x1, max(18, y1 - 6)),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, (200, 120, 50), 2)
        cv2.imwrite(out_image, img)

    return items, counts


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("image", help="输入图片路径")
    ap.add_argument("-o", "--out", default=None, help="输出图片（画框）")
    ap.add_argument("--json", dest="json_path", default=None, help="输出 JSON 清单")
    ap.add_argument("--conf", type=float, default=0.25, help="置信度阈值")
    args = ap.parse_args()

    items, counts = detect(args.image, args.out, args.conf)

    print(f"图: {args.image}")
    print(f"共 {len(items)} 个物体，{len(counts)} 类\n")
    for name, n in sorted(counts.items(), key=lambda kv: -kv[1]):
        print(f"  {name:<12} x{n}")
    print()
    for it in items[:10]:
        print(f"  - {it['class']}  ({it['confidence']})")

    if args.json_path:
        with open(args.json_path, "w", encoding="utf-8") as f:
            json.dump({"image": args.image, "counts": counts, "items": items},
                      f, ensure_ascii=False, indent=2)
        print(f"\nJSON -> {args.json_path}")
    if args.out:
        print(f"画框图 -> {args.out}")


if __name__ == "__main__":
    main()
