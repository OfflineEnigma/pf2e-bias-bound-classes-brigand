# pf2e-bias-bound-classes-brigand
-
Foundry VTT support for Bias-Bound Classes Volume 1: The Brigand, a PF2E supplement by Sasha Laranoa Harving

## Custom Brigand Exploits

Brigand exploits are stored in `CONFIG.PF2E.brigandExploits`. This array gets copied wholesale into the ChoiceSet choices for both the Exploiting Attack effect and the Round Out effect.

If you wish to add a new Brigand exploit, simply push a new element into this array. The most basic element is added like this:

```js
CONFIG.PF2E.brigandExploits.push({ 
    "value" : "Compendium.pf2e.conditionitems.Item.TBSHQspnbcqxsmjL"
})
```

This allows a Brigand to apply Frightened in addition to its normal exploits. However, every default exploit is defined like so in the array:

```js
CONFIG.PF2E.brigandExploits.push({ 
    "value" : "Compendium.pf2e.conditionitems.Item.TBSHQspnbcqxsmjL",
    "predicate" : [
        "parent:origin:brigand:exploits:frightened"
    ]
})
```

This limits the Frightened exploit to only those Brigands who fit the predicate. Brigands fit the predicate for the default three exploits because the Exploiting Attack action defines a roll option for each for the Brigand, like so:

```json
{
  "key": "RollOption",
  "domain": "all",
  "option": "self:brigand:exploits:frightened"
}
```

If you wanted to limit when a Brigand can apply Frightened during an Exploiting Attack, you would define the exploit with a predicate, then make the Brigand fulfill said predicate, like in the above examples.

This is technically just the most basic predicate -- you *should* be able to reach most normal roll options, so you can use some more involved logic.

## Known Issues
* None :\)

**Add other problems WITH THE FOUNDRY IMPLEMENTATION as issues to this Github.**