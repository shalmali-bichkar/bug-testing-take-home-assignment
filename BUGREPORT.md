# BUG REPORT

## Overview

Multiple issues were found using Jest unit tests and Supertest integration tests. The following bugs were fixed.

---

## 1. Pagination Bug

### Problem
Page 1 skipped initial records.

### Fix
Changed offset from:

```js
page * limit

to:

(page - 1) * limit
-
-------------------------------------------------------------------------------------------------------------------------------------------------

## 2. Status Filter Bug

### Problem
Used partial matching with .includes().

### Fix
Changed to exact match:

t.status === status

-------------------------------------------------------------------------------------------------------------------------------------------------

3. Priority Reset on Complete

### Problem
Completing a task reset priority to "medium".

### Fix
Preserved original priority.

-------------------------------------------------------------------------------------------------------------------------------------------------

4. completedAt Overwrite

### Problem
Re-completing task changed old timestamp.

###Fix
Keep original completedAt if already set.

-------------------------------------------------------------------------------------------------------------------------------------------------

## 5. Unsafe Update Bug

### Problem
PUT request could overwrite:
id
createdAt
completedAt

### Fix
Restricted updates to safe fields only.

-------------------------------------------------------------------------------------------------------------------------------------------------

## 6. Status Change Bug

### Problem
Updating status to "done" did not set completedAt.

###Fix
Auto-set timestamp when marked done.

-------------------------------------------------------------------------------------------------------------------------------------------------

## 7. Reopen Task Bug

### Problem
Changing done → todo kept old completedAt.

### Fix
Clear completedAt when reopened.

-------------------------------------------------------------------------------------------------------------------------------------------------

## 8. New Feature Added

PATCH /tasks/:id/assign

Implemented endpoint to assign tasks.

Stores assignee
404 if task missing
400 for invalid input

-------------------------------------------------------------------------------------------------------------------------------------------------


### All issues were identified through automated tests.