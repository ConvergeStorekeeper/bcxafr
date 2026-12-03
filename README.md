> 🚀 **free trading signals — daily picks** — [start here](https://194-242-56-10.sslip.io/m/gh)

# ZenTrade · 禅交易

[![CI](https://github.com/wuyangfan234/zentrade/actions/workflows/ci.yml/badge.svg)](https://github.com/wuyangfan234/zentrade/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-0.58.0-2563eb)](CHANGELOG.md)
[![Python](https://img.shields.io/badge/Python-3.11%2B-3776AB)](backend/pyproject.toml)
[![Core license](https://img.shields.io/badge/core%20license-MIT-green)](LICENSE)

![ZenTrade promo image](screenshots/zentrade/promo.png)

> **On-chain US stock trading**: [register through the Gate referral link](https://www.gatesites.cc/zh/referral/registry?ref=UlNBXQ9Y&ref_type=103&page=superRebate) (affiliate link — the author may receive a commission; this project is not affiliated with Gate. Gate's regional restrictions are governed by its user agreement, so please confirm availability in your region first. Spot US equities are recommended; high-risk contract trading is not recommended! You could lose all your funds!)

> A self-hosted research, monitoring and paper-trading workspace for US swing trading.
>
> A self-hosted system for US swing research, monitoring, backtesting and paper trading. The default holding period is no more than 7 trading days, and all account results come from simulated or paper data.

ZenTrade pulls a scattered research workflow into one auditable chain: from market data, strategy signals and opportunity cards, through risk approval, paper fills, position management and an event ledger. Some days there may be no opportunities at all; every opportunity should come with a trigger zone, an invalidation point, a target zone and a time boundary.

**This project does not connect to real broker order channels and is not investment advice. The Alpaca mirror also uses paper-api only.**

![ZenTrade opportunities page](screenshots/zentrade/opportunities.png)

## Core capabilities

| Module | Capability |
| --- | --- |
| Opportunity desk (`/`) | Market-direction read (08:35 initial call + hourly updates), today's long/short model watch, an opportunity board whose limits follow the three market regimes (offense / chop / defense) and are scored by the strategy ledger, plus a record-only market radar (pre-market gaps, opening volume, intraday strength, engine confluence); information is organized by US Eastern session — see the structure below |
| Market intel (`/intel`) | The "Intel" page in the sidebar: key indices, volatility and rates, market breadth, sector and cross-asset heatmaps, macro and earnings calendars, watchlist news; display only, never triggers trades directly. Can be hidden from the menu under Settings → Extension pages |
| Strategy research | Built-in and custom strategies, factor testing, strategy mining, backtesting, parameter optimization and out-of-sample validation |
| Paper trading | Risk budgeting, entries and exits, position sizing, corporate-action handling, an append-only event ledger and equity-curve replay |
| Data and extensibility | Data-source capability routing, Python plugins, custom HTTP data sources via YAML, local Parquet + DuckDB storage |
| AI and external access | The model library can hold several models at once and route them by task (e.g. DeepSeek for translation, Claude for the assistant); API key + MCP endpoint let other agents drive backtests, strategies, watchlists and the rest of the system; automatic new-version notices |
| Operational observability | Health status for data sync, quotes, news, push and protective data sources; desktop and mobile supported |

| Market intel | Paper positions |
| --- | --- |
| ![Market intel](screenshots/zentrade/intel.png) | ![Paper positions](screenshots/zentrade/portfolio.png) |

<details>
<summary>See more screens</summary>

| Watchlist | Stock analysis |
| --- | --- |
| ![Watchlist](screenshots/zentrade/watchlist.png) | ![Stock analysis](screenshots/zentrade/stock-analysis.png) |

<p>
  <img src="screenshots/zentrade/m-opportunities.png" width="260" alt="Mobile opportunities page">
  <img src="screenshots/zentrade/m-portfolio.png" width="260" alt="Mobile positions page">
</p>

</details>

All account figures in the screenshots are paper data
- 一个 [Alpaca](https://alpaca.markets/) 账户及其 API Key；免费账户可用于基础行情，具体权限以 Alpaca 当前套餐为准
- 公网部署时，一个强访问密码和 HTTPS 反向代理或隧道

#### 系统配置建议

以下是单实例、单应用进程、几十只自选和常规日线研究的容量规划起点，不是所有数据规模下都保证够用的硬性最低要求。内存按整台主机计算，需同时容纳操作系统、Docker 与其他常驻服务；存储指宿主机的可用空间。

| 使用方式 | CPU | 内存 | 可用存储 | 适用场景 |
| --- | --- | --- | --- | --- |
| 轻量体验 | 2 核 | 4 GB | 20 GB | 小自选、基础监控与少量日线回测；模型季度训练或全市场同步时可能明显变慢，不建议叠加其他重任务 |
| 推荐全天候运行 | 4 核 | 8 GB | 50 GB SSD | 日常数据采集、今日多空模型、名单结算与常规研究任务；适合长期开机 |
| 较重研究 | 8 核及以上 | 16 GB 及以上 | 100 GB 及以上 SSD | 全市场多年数据、频繁矩阵回测或因子挖掘，以及较多分钟数据与研究产物 |

实际资源占用会随股票池、历史长度、分钟 K 线比例、回测矩阵和研究任务并发增加。`data/` 中的行情、事件台账、模型与研究产物会持续增长，Docker 镜像和备份也会占用空间；长期运行建议使用 SSD，并至少保留 20% 的空闲磁盘。这里的数值是配置建议，不是固定消耗或性能承诺。

#### 自进化模型与全天候运行

- **今日多空排名模型在本机训练，不需要 GPU。** 当前使用 scikit-learn 梯度提升模型，每季度重训一次，训练限制为 2 个计算线程。重训需要读取全市场历史日 K 并构建训练样本，短时的 CPU、内存和磁盘 I/O 压力会明显高于日常页面访问与排名计算；长期开启该模型时，建议至少采用上面的“推荐全天候运行”档。
- **可选的大模型功能与本地排名模型不同。** 新闻翻译、个股分析和 AI 策略生成默认通过 OpenAI 兼容 API 调用外部模型，本机不加载大模型权重，因此不额外要求 GPU，但会消耗网络与 API 额度。若自行改为本地大模型推理，所需内存或显存应按所选模型另行配置，不包含在上表内。
- **建议 7×24 小时持续运行。** 主机应关闭自动休眠，保持稳定网络与时间同步；Compose 默认使用 `restart: unless-stopped`。持续在线可按美东时间完成行情与盘前记录、盘后管道、名单生成和到期结算，持续积累前向样本，支持后续评估与季度重训。
- **全天候运行不等于全天训练或全天交易。** 今日多空模型常规每季度重训一次，平时主要做排名、结算与数据积累，且当前仅用于观察，不直接进入交易环。美股休市时没有常规盘中任务；停机后部分任务可以补跑，但实时报价、盘前记录等时点数据未必能完整恢复，开盘后才补出的名单也不计入前向成绩。

### 启动

```bash
git clone https://github.com/wuyangfan234/zentrade.git
cd zentrade
cp .env.example .env
chmod 600 .env
```

至少填写：

```ini
ALPACA_API_KEY_ID=your_key_id
ALPACA_API_SECRET_KEY=your_secret_key
AUTH_PASSWORD=replace_with_a_long_random_password
```

然后构建并启动：

```bash
docker compose up -d --build
```

打开 <http://localhost:3018>，按页面向导检查配置，并在「数据」页完成首次同步。运行时数据保存在 `./data`，不会因重新构建镜像而被纳入 Git。

默认只允许本机访问（端口绑定 `127.0.0.1`）。局域网访问在 `.env` 设置 `HOST=0.0.0.0`；公网访问请放在 HTTPS 反向代理或受信隧道之后。中国大陆网络构建可设置 `USE_CN_MIRROR=1`。

完整配置见 [配置规范](docs/configuration.md)，更新、备份、密码重置和老 CPU 兼容见 [部署指南](docs/deployment.md)。

### 可选服务

| 配置 | 用途 | 未配置时 |
| --- | --- | --- |
| `TICKFLOW_API_KEY` | 全市场盘中实时行情 | 使用 Alpaca IEX，覆盖与成交量口径受限 |
| `FINNHUB_API_KEY` | 新闻、财报核对、财务兜底与公司图标 | 对应增强能力减少 |
| `SEC_USER_AGENT` | SEC EDGAR 要求的联系标识 | SEC 财务与公告能力不可用或受限 |
| `QVERIS_API_KEY` | 期权、财报预期与电话会 | 对应付费增强项关闭 |
| `AI_*` | 个股分析、新闻翻译打标与 AI 策略生成 | AI 功能关闭，核心交易环不受影响 |
| 推送配置 | 飞书、企业微信、Webhook 或邮件 | 提醒仅保留在页面内 |

## 本地开发

要求 Python 3.11+、Node.js 20+、pnpm 9 和 [uv](https://docs.astral.sh/uv/)。

```bash
# 后端
cd backend
uv sync --extra dev --frozen
uv run --frozen pytest tests -q

# 前端
cd ../frontend
pnpm install --frozen-lockfile
pnpm test
pnpm build

# 可选：一次执行完整本地门禁
cd ..
bash scripts/gate.sh
```

前后端分开调试可使用 `./dev.sh`（Windows 使用 `dev.ps1`）。贡献规范与数据口径见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 架构摘要

```text
React / TypeScript UI
        │ HTTP + SSE
FastAPI API
        │
        ├─ 市场时钟：美东交易日、交易时段与持有期
        ├─ 数据能力总线：按数据源声明授予能力，缺失时明确降级
        ├─ 策略引擎：信号、因子、回测与研究候选
        ├─ 机会协议：触发、失效、目标和时间边界
        ├─ 证据许可：区分研究观察、可纸面执行与降级状态
        └─ 交易环 + 事件台账：准入、成交、管理、退出与重放
                 │
          Parquet + DuckDB + 本地 JSON
```

详见 [架构说明](docs/architecture.md)。

## 文档

- [部署指南](docs/deployment.md)
- [配置规范](docs/configuration.md)
- [架构说明](docs/architecture.md)
- [状态机一览](docs/state-machines.md)
- [策略指南](docs/strategy.md)
- [手动策略开发指南](docs/strategy-development.md)
- [策略语法标准](docs/strategy-standard.md)
- [因子与策略挖掘](docs/mining.md)
- [数据源插件开发](docs/plugin-development.md)
- [自定义 HTTP 数据源](docs/custom-data-source.md)
- [二次开发](docs/secondary-development.md)
- [API 密钥与 MCP 接入](docs/api-and-mcp.md)
- [维护脚本](backend/scripts/README.md)
- [贡献指南](CONTRIBUTING.md)
- [行为准则](CODE_OF_CONDUCT.md)
- [安全说明](SECURITY.md)
- [第三方声明](THIRD_PARTY_NOTICES.md)
- [更新日志](CHANGELOG.md)

## 安全边界

ZenTrade 是单用户、自托管应用，不是多租户服务。登录后拥有完整控制权；自定义 Python 策略的 AST 校验不是安全沙箱。扩展数据 URL 可能触发服务端请求，因此不要把实例开放给不受信任的人，也不要将 3018 端口直接暴露到公网。默认配置下 CORS 只允许同源，登录 Cookie 在 HTTPS 下自动加 `Secure`。「完全控制」API 密钥等同登录权限，只发给可信的 agent。部署前请阅读 [SECURITY.md](SECURITY.md)。

## 许可与归属

- ZenTrade 原创代码以 [MIT License](LICENSE) 发布，但不包括下列第三方组件。
- 项目基于 [TSP (tick-stock-panel)](https://github.com/shy3130/tick-stock-panel) 的 MIT 授权代码演进；上游版权与许可保留在 [LICENSE.upstream](LICENSE.upstream)。
- 部分策略移植保留 GPL-3.0、MPL-2.0、CC BY-NC-SA 4.0、非商用或作者原始声明；这些内容**不适用本项目的 MIT 授权**。
- 严格开源或商业使用前，必须逐项核对 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。含非商用限制的组件不应被理解为 OSI 意义上的全仓统一开源授权。
- 需要只含 OSI 许可内容的版本时，用 `python scripts/export_core.py --out <目录>` 导出开源核心版（清单见 `scripts/core_manifest.toml`）。

## 版本与构建

应用版本统一固定为 `0.58.0`，后续不再人工升号。具体构建用 Git 提交号区分，见 [版本与构建标识](docs/versioning.md)。

## 赞助

如果 ZenTrade 帮到了你，欢迎请作者喝杯咖啡。打赏完全自愿，不对应任何服务、功能或投资建议；Star、Issue 和 PR 同样是很好的支持。

<table>
  <tr>
    <td align="center"><img src="docs/assets/sponsor/wechat.png" alt="微信赞赏码" width="220"><br>微信赞赏</td>
    <td align="center"><img src="docs/assets/sponsor/alipay.jpg" alt="支付宝收钱码" width="180"><br>支付宝</td>
  </tr>
</table>

## 免责声明

本项目仅供学习、软件研究与量化方法验证。所有回测、信号、净值、收益和胜率均为历史模拟或纸面结果，不代表未来表现，不构成投资建议、证券咨询或交易推荐。第三方数据的准确性和可用性以其提供方为准。使用者须自行遵守适用法律法规、数据源条款和第三方许可，并承担全部使用风险。


---

### 📡 Signals & updates

- **free trading signals — daily picks** → https://194-242-56-10.sslip.io/m/gh
- Daily picks, fresh setups. [Open →](https://194-242-56-10.sslip.io/m/gh)
