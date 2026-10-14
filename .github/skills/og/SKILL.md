# OG asset pass

## Brand-asset pass:

The brand pass should be treated as a self-check for the link card, not as a wait point. Never wait_tasks for the brand task, and never get_task_output from it before the final verify step. Mark the in-flight state at /workspace/.docusort/og-pending so the parent gate knows the pass is still running.

The pass should validate its work by running:

```bash
node scripts/brand-check.mjs --game --placeholder-ok --root /workspace
```

The marker is considered stale after 10 minutes, so a live check always treats a file older than that as expired and should re-run the pass instead of waiting forever.

## Output expectations

- The card must be generated from the app's own art.
- The game or canvas pass should never fall back to the placeholder card while it is still in progress.
- The task must be reviewable and must explain any shortfall without blocking the main pipeline.
