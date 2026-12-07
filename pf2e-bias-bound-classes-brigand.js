Hooks.on("createItem", async (item) => {
    const systemSpecUUID = game.system.id === "sf2e" 
        ? "Compendium.pf2e-bias-bound-classes-brigand.sf2e-" 
        : "Compendium.pf2e-bias-bound-classes-brigand.";

    if (item.sourceId === `${systemSpecUUID}abilities.Item.fusZT9P4aqd63WIh`) {
        updateExploitingAttackDuration(item);
        return;
    }

    if (item.sourceId === `${systemSpecUUID}abilities.Item.b44SKLhOuPGA9Clo`) {
        updateRoundOutDuration(item);
        return;
    }
})

/**
 * Increases the duration of Effect: Exploiting Attack based on how many bonus rounds the PC has.
 * Brigand increases this every 4 levels, the archetype needs to pick up feats for this.
 */
function updateExploitingAttackDuration(item) {
    const bonusRounds = item.origin?.getFlag(game.system.id, "brigand.bonusRounds");
    if (typeof bonusRounds !== "number") return;

    const duration = item.system.duration.value;

    item.update({
        system: {
            duration: {
                value: duration + bonusRounds
            },
        },
    });
}

/**
 * Round Out's effect goes from 2 rounds to 3 at level 16.
 */
function updateRoundOutDuration(item) {
    if (item.origin && item.origin.level >= 16) {
        item.update({
            system: {
                duration: {
                    value: 3
                },
            },
        });
    }
}

Hooks.once("init", () => {
  if (game.system.id === "sf2e") {
    const UUID_REDIRECTS = {
      "Compendium.pf2e-bias-bound-classes-brigand.feats": "Compendium.pf2e-bias-bound-classes-brigand.sf2e-feats",
      "Compendium.pf2e-bias-bound-classes-brigand.abilities": "Compendium.pf2e-bias-bound-classes-brigand.sf2e-abilities",
    };

    for (const [from, to] of Object.entries(UUID_REDIRECTS)) {
      CONFIG.compendium.uuidRedirects[from] = to;
    }
  }

  // Now, you might be wondering why CONFIG.PF2E works here, but then I have to arrange this dork-ass system-specific UUID resolution.
  // Yeah, same.
  const systemSpecUUID = game.system.id === "sf2e" ? "sf2e.conditions" : "pf2e.conditionitems";
  CONFIG.PF2E.brigandExploits ??= [];
  CONFIG.PF2E.brigandExploits.push(
    {
        "value": `Compendium.${systemSpecUUID}.Item.i3OJZU2nk64Df3xm`,
        "predicate": [
            "parent:origin:brigand:exploits:clumsy"
        ]
    },
    {
        "value": `Compendium.${systemSpecUUID}.Item.MIRkyAjyBeXivMa7`,
        "predicate": [
            "parent:origin:brigand:exploits:enfeebled"
        ]
    },
    {
        "value": `Compendium.${systemSpecUUID}.Item.e1XGnhKNSQIm5IXg`,
        "predicate": [
            "parent:origin:brigand:exploits:stupefied"
        ]
    }
  );
});
