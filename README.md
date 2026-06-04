# Starter Table Pack Notes

This folder demonstrates a v1 mod package shape:

- `diceytable.mod.json` defines metadata and capabilities.
- `setup.json` defines initial table objects.
- `scripts/main.js` runs in the sandboxed runtime API.

## Saved Data Scopes (`saved-data` capability)

Use global saved data for mod-wide state:

```js
const runs = Number.parseInt((await api.getSavedData()) || "0", 10) || 0;
await api.setSavedData(String(runs + 1));
```

Use object-scoped saved data for per-object state:

```js
const deckId = "object-id";
const count = Number.parseInt((await api.getSavedData({ objectId: deckId })) || "0", 10) || 0;
await api.setSavedData(String(count + 1), { objectId: deckId });
```

Object-scoped entries persist in snapshots and are removed automatically when the referenced object is no longer present.
