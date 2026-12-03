# Changelog

All notable changes are documented here. Format based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Server-side trust score recomputation in the ingest API on span batches carrying an
  `agentreplay.fail`/`agentreplay.halt` signal and on result uploads for active regression cases.
- Open-source readiness: contributing guide, code of conduct, issue/PR templates,
  security policy, secret scanning, CodeQL, DCO check, and complete `.env.example`
  files for the SDK, ingest API and web viewer.

### Changed
- CI pinned to `ubuntu-24.04` (Python 3.9 is unavailable on `ubuntu-latest`).
