# 01 · 图片 → 物体检测 → 物品清单

**P0 的第一个能跑的东西。**

## 装

```bash
pip install ultralytics opencv-python-headless
```

（ultralytics 会连带装 torch，第一次较大 ≈ 1GB，耐心等）

## 跑

```bash
python detect.py 你的图片.jpg -o out.jpg --json items.json
```

输出示例：

```
图: living-room.jpg
共 7 个物体，4 类

  chair        x3
  bottle       x2
  book         x1
  cup          x1

  - chair  (0.88)
  - book   (0.91)
  ...
```

- `-o out.jpg`   画框图（每类一个框 + 置信度）
- `--json items.json`  存清单 JSON（`counts` + `items` 带坐标）
- `--conf 0.25`  置信度阈值（越调越高越严格）

## 说明

- 用 **YOLOv8n**（最小的预训练模型），首次运行自动下载 ~6MB，**完全本地、图片不上传**
- 这是「识别」这一环的最小验证——**不是最终方案**（后面要接：物体 3D 位置、整理方案、买什么）
- 下一步：把清单喂给大模型 → 出「整理方案」

## 没图片怎么办

拿手机随便拍一张客厅、书桌就行；也可以用 `../assets` 里那张示意（可能识别不准，因为它本来是生成图）。
