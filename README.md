# Take-Home Assignment — The Untested API

## Bugs Found & Fixed
- Fixed pagination offset bug
- Fixed partial status filtering bug
- Preserved priority on completion
- Prevented completedAt overwrite
- Prevented unsafe field overwrite in update
- Set completedAt when status becomes done
- Cleared completedAt when reopening task

Detailed notes available in BUG_REPORT.md.

## New Feature Added
PATCH /tasks/:id/assign
Assigns a task to a user.

Example:

{
  "assignee": "John"
}

Returns updated task.
Validation included:
- Non-empty string required
- 404 if task not found

## If More Time Was Available
- Add validator unit tests
- Add stricter pagination validation
- Add persistent database storage
- Add authentication / authorization
- Add rate limiting and production hardening

## Test Evidence
Coverage/test screenshots included in /screenshots folder.# bug-testing-take-home-assignment
