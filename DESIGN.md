# kiwif-uuid-v5-tool design notes

These design notes explain why kiwif-uuid-v5-tool keeps its uuid v5 report sorted, small and free of runtime dependencies.

Goal: uuid v5 for UUIDs and IDs. Non-goals: anything beyond that.

- Results sorted before printing.
- Works offline; nothing to install.
- Some systems store UUIDs with braces or without hyphens, so this case is handled explicitly.
