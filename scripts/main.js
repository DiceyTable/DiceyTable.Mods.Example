exports.setup = async function setup(api) {
  api.log("Starter Table Pack setup running.");
  api.createObject({
    kind: "deck",
    label: "Example Deck",
    position: { x: -1.5, y: 1.1, z: 0 },
    color: "#7057a6",
    stackCount: 52
  });
  api.createObject({
    kind: "die",
    label: "Example D6",
    position: { x: 1.2, y: 1.1, z: 0 },
    color: "#f2f5f7",
    stackCount: 1
  });
  api.registerAction({ id: "deal-three", label: "Deal 3 Cards" });

  try {
    const previousSavedData = await api.getSavedData();
    const previousRuns = Number.parseInt(previousSavedData || "0", 10);
    const nextRuns = Number.isFinite(previousRuns) ? previousRuns + 1 : 1;
    await api.setSavedData(String(nextRuns));
    api.log(`Saved data run count: ${nextRuns}`);

    const snapshot = await api.getSnapshot();
    api.log(`Snapshot contains ${snapshot?.objects?.length ?? 0} objects.`);

    const decks = await api.listObjects({ kind: "deck" });
    if (decks.length > 0) {
      const targetDeckId = decks[0].id;
      const previousDeckSavedData = await api.getSavedData({ objectId: targetDeckId });
      const previousShuffles = Number.parseInt(previousDeckSavedData || "0", 10);
      const nextShuffles = Number.isFinite(previousShuffles) ? previousShuffles + 1 : 1;
      await api.setSavedData(String(nextShuffles), { objectId: targetDeckId });
      api.log(`Deck ${targetDeckId} scripted shuffle count: ${nextShuffles}`);
      api.objectAction(targetDeckId, "shuffle");
      api.log("Shuffled top-most deck from script.");
    }
  } catch (error) {
    api.log(`World API demo failed: ${error && error.message ? error.message : String(error)}`);
  }

  api.on("onPeerJoined", (payload) => {
    api.log(`Peer joined: ${payload?.displayName || payload?.peerId || "unknown"}`);
  });
  api.on("onPeerLeft", (payload) => {
    api.log(`Peer left: ${payload?.displayName || payload?.peerId || "unknown"}`);
  });
  api.on("onSeatChanged", (payload) => {
    api.log(`Seat changed: ${payload?.peerId || "unknown"} -> ${payload?.seat || "none"}`);
  });
  api.on("onTeamChanged", (payload) => {
    api.log(`Team changed: ${payload?.peerId || "unknown"} -> ${payload?.team || "none"}`);
  });
  api.on("onTurnChanged", (payload) => {
    api.log(`Turn changed to: ${payload?.activePeerId || "none"}`);
  });
};
