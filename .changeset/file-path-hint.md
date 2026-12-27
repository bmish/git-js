---
'@simple-git/argv-parser': patch
'simple-git': patch
---

The error `git.cmd` throws for a value that starts with `-` explains how to use it as a file path: start the path with
`./`, or use `pathspec()`.
