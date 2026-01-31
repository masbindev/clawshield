# 🛡️ ClawShield

**Security scanner & hardening tool for OpenClaw / Clawdbot installations.**

One command to audit your setup. One command to fix it.

## Why?

OpenClaw gives an AI agent access to your machine — files, shell, network, APIs. Misconfigured installations can expose API keys, chat logs, and remote command execution to the internet. [Forbes reported](https://www.forbes.com/sites/ronschmelzer/2026/01/30/moltbot-molts-again-and-becomes-openclaw-pushback-and-concerns-grow/) hundreds of exposed control panels.

ClawShield scans your installation, finds vulnerabilities, and fixes them.

## Quick Start

```bash
# Install
git clone https://github.com/masbindev/clawshield.git
cd clawshield
npm install

# Scan your installation
node bin/clawshield.js scan

# Auto-fix critical issues
node bin/clawshield.js fix
```

Or install globally:
```bash
npm install -g clawshield
clawshield scan
clawshield fix
```

## What It Checks

| # | Check | Severity | What it looks for |
|---|-------|----------|-------------------|
| 1 | **Gateway Binding** | 🔴 Critical | Is your gateway exposed on 0.0.0.0 instead of 127.0.0.1? |
| 2 | **API Keys Exposure** | 🔴 Critical | Plaintext API keys/tokens/passwords in config files |
| 3 | **File Permissions** | 🔴 Critical | World-readable config files (should be 600) |
| 4 | **HTTPS/TLS** | 🟡 Warning | Is TLS/SSL configured for the gateway? |
| 5 | **Shell Allowlist** | 🔴 Critical | Is there a command allowlist restricting what the agent can run? |
| 6 | **Sensitive Directories** | 🟡 Warning | Can the agent access ~/.ssh, ~/.gnupg, ~/.aws? |
| 7 | **Webhook Auth** | 🟡 Warning | Are webhook endpoints authenticated? |
| 8 | **Sandbox Isolation** | 🟡 Warning | Is Docker or sandbox isolation enabled? |
| 9 | **Default Credentials** | 🔴 Critical | Default/weak passwords still in use? |
| 10 | **Rate Limiting** | 🟡 Warning | Is rate limiting configured on API endpoints? |

## Sample Output

```
🛡️  ClawShield Security Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Score: 65/100 (D)

🔴 CRITICAL
  └─ No shell command allowlist configured

🟡 WARNING
  ├─ HTTPS/TLS not configured
  ├─ Sensitive directories accessible (~/.ssh, ~/.gnupg)
  ├─ No sandbox/Docker isolation
  └─ No rate limiting configured

🟢 GOOD
  ├─ Gateway bound to 127.0.0.1
  ├─ No plaintext API keys found
  ├─ Config file permissions OK
  ├─ Webhook authentication enabled
  └─ No default credentials detected

Run `clawshield fix` to auto-fix issues.
```

## JSON Output

```bash
clawshield scan --json
```

Returns structured JSON for programmatic use / CI pipelines.

## Auto-Fix

```bash
# Interactive (asks before each fix)
clawshield fix

# Non-interactive
clawshield fix --yes
```

Fixes include:
- Rebind gateway to 127.0.0.1
- Set config file permissions to 600
- Move API keys to `.env`
- Generate shell command allowlist
- Exclude sensitive directories

## Custom Path

```bash
clawshield scan --path /path/to/your/openclaw
clawshield fix --path /path/to/your/openclaw
```

## Requirements

- Node.js 18+
- Linux (tested on Ubuntu)
- Works even if OpenClaw isn't installed (graceful "not found")

## Contributing

PRs welcome! Especially:
- New security checks
- Detection pattern improvements
- Support for more OpenClaw config formats
- macOS / other distro testing

## License

MIT © 2026 ClawShield Contributors
