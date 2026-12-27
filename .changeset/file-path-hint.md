---
'@simple-git/argv-parser': patch
'simple-git': patch
---

Errors `git.cmd` throws for values that would be read as an option have a shorter message, and an `explanation` property
that describes why the value was rejected and how to change the command.

`git.cmd` also rejects a `pathspec()` that starts with `-` when an option may take the `--` before it as its value, for
example ``git.cmd`commit -m ${pathspec('--no-verify')}` ``.
