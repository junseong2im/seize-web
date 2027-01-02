# seize

**Local-First AI Agent & Prompt Security Desktop App**  
*AI는 자유롭게, 위험만 조용히 걸러냅니다.*

**[Download Free Trial (Windows · macOS)](https://seize-security.web.app)** · **[Releases](https://github.com/junseong2im/seize-web/releases/tag/v0.1.0)** · **[Discussions & Feedback](https://github.com/junseong2im/seize-web/discussions)**

---

## What is seize?

**seize** sits locally (`127.0.0.1`) in front of your AI coding agents and web AI workflows (**Claude Code**, **Cursor**, **Google Antigravity**, **OpenAI Codex / MCP**, **ChatGPT & Claude Web**) to stop secret leaks, destructive commands, infostealers, and malicious skills in **~2.64 ms (P50)** — without sending your prompts, code, or keys to any external server (**0 bytes telemetry**).

> **Distribution Model**: `seize` is a **free-to-use proprietary desktop application** (Freemium Personal Edition), similar to desktop AI utilities like Aside or Cursor. Core inspection binaries are distributed via compiled releases while the core engine repository remains private.

---

## Starter · Free Personal Edition (`$0`, No Credit Card)

- **Zero Admin / Zero Root CA Prompts**: Runs entirely in user space on Free tier (no root CA prompts, no UAC popups, no silent startup registry edits; only the standard 1-time unsigned beta SmartScreen/Gatekeeper notice may appear on first launch).
- **2.64ms Local Pre-Execution Guard**: Real-time hooks for **Claude Code**, **Cursor** (`beforeShellExecution` / `beforeMCPExecution`), and **Google Antigravity** (`PreToolUse`), plus MCP Commander integration.
- **10-Second Summary Approval (Fail-Closed)**: Suspicious commands pause for 10s with a 3-line summary (`Enter` allow once / `Esc` block / auto-block on timeout).
- **17 Infostealer & Secret Leak Defenses**: Blocks `.env` exfiltration, API key leaks, browser credential/cookie dumps, Wi-Fi `key=clear`, and CLI token theft.
- **Always-Visible Desktop Alerts & 4 Unified Security Packs**: Instant corner alert overlay on block/hold even under Focus Assist.
- **SHA-256 Tamper-Evident Audit Log & 100% Rollback**: Every block/allow decision is hash-chained locally and every agent hook change is cleanly reversible.

*(Pro / Team / Enterprise tiers — Zero-Secret OS Keyring Vault, AppContainer Kernel Isolation, Host EDR Watchdog, Local CA Web AI Body Filter, OS Pinpoint Firewall — are locked in-app until paid billing launches.)*

---

## Download & Verify (`v0.1.0`)

Official download portal (**server-enforced Google Sign-In required**): **[https://seize-security.web.app](https://seize-security.web.app)**

*(Installers are served exclusively via authenticated short-lived tickets after Google email verification; GitHub Release `v0.1.0` publishes `SHA256SUMS.txt` only for independent checksum verification.)*

### SHA-256 Checksums (`v0.1.0` · Build `83fda05`)

| Platform | File | SHA-256 |
|---|---|---|
| Windows 64-bit (Recommended) | `Seize-Setup-0.1.0-x64.exe` | `623838717a81556566cc35dc365f631f033b53bca0efcb73bf1a7433eee8b063` |
| Windows 32-bit | `Seize-Setup-0.1.0-x86.exe` | `16bfc0c048daf9823cfff40b35c03f1ce7d45ef995e46375755f2727bc6e5f65` |
| macOS Apple Silicon (M1–M4) | `Seize-0.1.0-arm64.dmg` | `eec7142037e6b9574b301d952836a718ddfcc8d6cfc6c54c3846738cd36b0fb6` |
| macOS Intel | `Seize-0.1.0-x64.dmg` | `b0c394f5c9dcb27dff5ef2aa5f64fac3048475e740ac3bd90b1c3edb4a9c1e59` |

Verify locally:
```powershell
# Windows (PowerShell)
Get-FileHash .\Seize-Setup-0.1.0-x64.exe -Algorithm SHA256
```
```bash
# macOS
shasum -a 256 ./Seize-0.1.0-arm64.dmg
```

### Beta First-Run Notice (Unsigned Beta Build)

Public v0.1.0 beta builds are distributed prior to EV Authenticode / Apple Developer ID notarization:
- **Windows**: On SmartScreen ("Windows protected your PC"), click **More info → Run anyway** (`추가 정보 → 실행`).
- **macOS**: Drag `Seize.app` into `/Applications`, then **Right-click → Open** (`우클릭 → 열기`).

---

## Community, Bugs & Feature Requests

- Bug reports, bypass tests, and feature ideas: **[GitHub Discussions](https://github.com/junseong2im/seize-web/discussions)**
- Security vulnerability reports: see [SECURITY.md](./SECURITY.md)
