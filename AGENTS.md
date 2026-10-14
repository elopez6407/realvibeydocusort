# Agent instructions

## Execution loop

1. Start by reading the goal and the current files.
2. Implement the smallest fix that addresses the root cause.
3. Validate the relevant checks.
4. Report the result clearly.
5. Stop when the checks pass.
6. **Brand-asset pass**: Never wait_tasks for the brand task, and never get_task_output from it before the final verify, because the pass is not meant to block the pipeline. The task can write /workspace/.docusort/og-pending while it is active and it should self-check with `node scripts/brand-check.mjs --game --root /workspace`. If the marker sits for 10 minutes, it is stale and should be treated as expired rather than as a valid wait condition.

7. Finish by confirming that the final result satisfies the verification step.

## Documentation upkeep

- Keep `CODEMAP.md` as a plain-language index of every code, test, build, and configuration file. When a file is added, removed, renamed, or its purpose changes, update its entry in the same change.
- Record user-visible changes in `CHANGELOG.md` under `Unreleased`, using language that a DocuSort user can understand.
- Record technical behavior changes in `DEVELOPER_CHANGELOG.md` under `Unreleased`, naming the affected file paths, what changed, and which checks were run. At release time, move the notes under the correct version heading in both changelogs.
