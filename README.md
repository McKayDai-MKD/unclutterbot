# unclutterbot

> 家里乱了，不知道从哪下手？**unclutterbot 先给你方案，再让机器人替你收。**

一个**全开源**的家用收纳系统：拍一段视频 → 认出每个东西 → 给出整理方案（买什么架子/盒子、放哪）→ 小机器人自动收纳。

**🌐 [unclutterbot.com](https://unclutterbot.com)** · 🗺 [Roadmap](ROADMAP.md) · 🤝 [贡献指南](CONTRIBUTING.md) · 📖 [架构](docs/architecture.md)

---

## 它解决什么

家里东西越堆越多，**每周想收一次，但不知道从哪下手，收了也很快又乱**。

unclutterbot 的想法很简单：

1. **看得见** —— 小机器人把房间扫一遍，建出空间地图
2. **说得清** —— 手机补拍细节，系统认出"这是什么、放哪合适"
3. **给方案** —— 分步骤告诉你"今天做什么、要买什么"
4. **有人收** —— 小机器人真的把东西归位

## 怎么工作（四层）

```
感知层   机器人建图 + 手机拍视频 + 摄像头识别
          ↓
空间层   房间地图 + 每个物体的 3D 位置/类别
          ↓
决策层   大模型：整理方案 + 建议买什么
          ↓
执行层   机器人：移动 + 抓取 + 放置
```

## 架构图

**技术架构（分层）**

![技术架构](docs/img/architecture-diagram.png)

**整体技术节点图**

![整体技术节点图](docs/img/node-diagram.png)

**家庭部署与云节点**（左：家里有什么 · 右：云上跑什么，云可关）

![家庭部署与云节点](docs/img/home-deployment-diagram.png)

> 原图（HTML/SVG）：`docs/architecture-diagram.html` · `docs/node-diagram.html` · `docs/home-deployment-diagram.html`
> 网页版：**https://unclutterbot.com/architecture**

## 现在在哪一步

| 阶段 | 做什么 | 状态 |
|---|---|---|
| **P0** | 手机拍视频 → 识别物体 → 出整理方案（纯软件） | 🚧 **物体检测已跑通**（`examples/01-detect/`）；方案生成在做 |
| P1 | 融合：机器人地图 + 手机拍摄自动对齐 | ⬜ 计划中 |
| P2 | 方案可变"可执行动作" | ⬜ 计划中 |
| P3 | 机器人移动 + 抓取 + 放置（**第一版即移动**） | ⬜ 计划中 |
| P4 | 全屋 / 多类物体 / 日常自动整理 | ⬜ 计划中 |

> ⚠️ 实话：**最难的是 P3（抓取）**。我们先做 P0/P1，**先用"顾问"验证需求，再养"机器人"**。

## 快速开始（P0 物体检测 · 已能跑）

```bash
git clone https://github.com/McKayDai-MKD/unclutterbot.git
cd unclutterbot

# 需要 Python 3.10+，装依赖
pip install ultralytics opencv-python-headless

# 跑一张图：物体检测 → 清单
cd examples/01-detect
python detect.py 你的客厅照片.jpg -o out.jpg --json items.json
```

输出（实测 `website/assets/unclutterbot-hero2.jpg` 那张示意）：
```
共 8 个物体，6 类
  potted plant x2   book x2   couch x1
  cup x1            dining table x1  vase x1
```

- `-o out.jpg` 把检测框画出来
- `--json items.json` 存成清单（类别 + 坐标）
- 完全本地跑，图片不上传；首次会自动下载 YOLOv8n 模型（~6MB）

> 下一环：**把这份清单喂给大模型 → 出整理方案**（要做）。

## 项目结构

```
unclutterbot/
├── app/                 手机 App（拍视频/看方案/确认）
├── brain/
│   ├── perception/      识别：检测/分割/3D 感知
│   ├── fusion/          融合：地图 + 物体对齐
│   ├── planner/         方案：整理建议（大模型）
│   └── knowledge/       整理知识库（收纳方法）
├── robot/
│   ├── navigation/      ROS2 建图/导航
│   ├── manipulation/    抓取
│   ├── firmware/        ESP32 / MCU 固件
│   └── hardware/        BOM / 3D打印 / 接线图
├── server/              后端：融合服务、API
├── examples/            **能跑通的样例**（已有一个）
│   └── 01-detect/       图片 → 物体检测 → 清单
├── website/             独立站（unclutterbot.com）
├── docs/                架构 / 用户故事 / 设计
└── ROADMAP.md           公开路线图
```

## 我们想找的人

- **想动手的**：一起做「拍视频 → 出方案」的下半截（清单 → 方案）
- **懂硬件的**：机器人底盘/感知/抓取
- **懂整理的**：把"收纳"这件事讲清楚
- **只是想提需求**：开 issue 说"我家最乱的是这里"

## 许可

- 代码：**MIT**
- 硬件设计：**CERN OHL v2**
- 文档：**CC-BY-SA 4.0**

**全部开源**。欢迎 fork、欢迎抄、欢迎拿去改。

## 链接

- 🌐 网站：**https://unclutterbot.com**（独立站 · 演示 / 路线 / 参与入口）
- 🧩 **解决方案（倒推）**：docs/solution.md
- 🗺 路线图：ROADMAP.md
- 🤝 贡献：CONTRIBUTING.md
- 📖 架构：docs/architecture.md
- 🧭 技术架构图：docs/architecture-diagram.html
- 🕸 整体技术节点图：docs/node-diagram.html
- 🏠 家庭部署与云节点图：docs/home-deployment-diagram.html
- 🧠 用户故事（30 条）：docs/user-stories.md
- 🤖 机器人硬件（3D 打印 + 标准件）：robot/hardware/
- 🦾 抓取（最难一环）：robot/manipulation/
- 🧪 能跑的 demo：[examples/01-detect](examples/01-detect/)
