# Changelog

All notable changes to this module will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 1.2.0

### Added

- Starfinder support!
- Added the ability to define a custom list of Brigand exploits.
    - See the README.

### Modified

- Exploiting Attack and Round Out now use a custom Brigand exploit list to offer up options.
- Weapon Bluster and Blustering Legend now state that they upgrade your routine unarmed attack proficiencies as well.
    - They already did so in the Foundry implementation, so this is just a textual clarification.
- Updated Ham-Fisted to its new description.
    - This simply removes the now superfluous clarification that routine unarmed attacks match your simple weapon proficiencies.
- Fixed an issue with Ham-Fisted where it would upgrade d8 unarmed attacks to d10.
- Life of War now makes all weapons in a given group become routine weapons for you.
- Routine Arsenal now makes all relevant advanced routine weapons match the proficiency of your martial routine weapons, and had its Life of War prerequisite removed.

## 1.1.0

### Added

- Added an Exploiting Attack effect, that lets you choose between the potential conditions, and sets the correct duration for itself upon application.
- Added minimal code for the duration-setting mentioned above.
- Added the Life of War feat.
- Added automation for Drive the Point.
- Added automation for Round Out.
- Added automation for Shot in the Dark.
- Added automation for Overcompensating Affront.
- Added automation for Rugged Environmentalist.
- Added automation for Waste Walker... sort of.
    - The difficulty terrain ignoring doesn't work, because the base PF2e code only checks if you ignore every difficult terrain, despite being set up to accept individual terrains. So uh, when that gets automated, this feat will also gain automation automagically.
- Added automation for Watchful Wariness.

### Modified

- Exploiting Attack was changed to apply its Note RE on attack rolls in general, not just weapon attack rolls.
    - This is so it works with Ham-Fisted.
- The Dedication now contains the archetype's condition durations instead of the archetype's Exploiting Attack.
- Updated Simple Solution to its new version.
    - Lifted the routine proficiencies out from Simple Solution to the class itself, as the phrasing of both the class feature and the way routine weapon proficiencies are handled have been changed.
- Updated Weapon Bluster to its new version.
    - Accordingly, rearranged the proficiencies in there (see Simple Solution above).
- Updated Blustering Legend to its new version.
    - Accordingly, rearranged the proficiencies in there (see Simple Solution above).
- Updated Experienced Routine to its new version.
- Updated Ham-Fisted to its new version.
- Updated Routine Arsenal to its new version.
- Rough Endurance was moved to level 7.
- Expert Brigand was moved to level 11.
- All subclasses except Prizetaker were adjusted to expand their routine weapons.
- Prizetaker was updated to its new version, allowing an additional martial weapon pick.
- Hale and Hearty no longer counts as two feats for its own max HP increasing bonus.
- Adriot Exploits -> Adroit Exploits.
- Fixed typo in Rewarding Risk.

### Removed

- The archetype version of Exploiting Attack has been removed, and is merged with the normal Exploiting Attack action.
- Removed `flags.pf2e.brigand.bluster` because the way routine weapon proficiencies are handled have been changed.

## 1.0.0

- First public release!