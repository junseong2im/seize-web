# Security Policy

## Local-First Privacy Guarantee

- All AI command, hook, MCP, and file-access inspections in **seize** run locally on loopback (`127.0.0.1`).
- **0 bytes** of your prompts, source code, `.env` files, or API keys are transmitted to external servers by the desktop app.
- Every release binary published on this repository includes a matching `SHA256SUMS.txt` checksum so you can verify file integrity before execution.

## Reporting a Vulnerability or Bypass

If you discover a security vulnerability, detection bypass, or false-negative edge case in **seize**:

1. **Do not** disclose exploitable zero-day details publicly before a fix is available.
2. Open a private report via GitHub Security Advisories on this repository (or start a non-sensitive triage thread in [GitHub Discussions](https://github.com/junseong2im/seize-web/discussions) asking for a private contact channel).
3. Include your OS/architecture, `seize` version (`v0.1.0`), reproduction steps, and observed vs. expected verdict.
