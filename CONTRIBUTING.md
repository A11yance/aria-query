# Contributing

## Changing the role data

`src/etc/roles.js` is generated from `scripts/roles.json`. To change a role, edit `scripts/roles.json`, then run:

```bash
node ./scripts/breakUpAriaJSON.js
```

and commit both files.
