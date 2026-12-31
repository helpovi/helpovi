# Commit message template (Conventional Commits)

```text
<type>(<scope>): <summary>

<What changed.>
<Why it changed.>
```

Notes:

- Keep the summary imperative, specific and in lower case ("add", "fix", "remove"); commitlint refuses a summary that starts as a sentence.
- Avoid implementation minutiae; focus on behavior and intent.
- If breaking: use `!` in header and/or add `BREAKING CHANGE:` footer.
