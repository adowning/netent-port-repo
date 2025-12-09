NetEnt Game Porting Instructions for Jules Agents
Overview
You are tasked with porting NetEnt slot game data from Go (slotopol-server) to TypeScript. Each game is independent - you can work in parallel without conflicts.

Your Mission
Convert one or more NetEnt game definitions from Go source code + YAML data files into TypeScript modules that follow the exact structure of the template file.

Source Files (What You're Converting FROM)
For each game, you'll find these files in source/netent/{gamename}/:

File Purpose
{gamename}\_rule.go Paytable, symbol IDs, wild/scatter definitions, win scanning logic
{gamename}\_data.yaml Reel strips for multiple RTP levels
Key Information to Extract from
\_rule.go
:
Symbol IDs - Look for
const
declarations like const wild = 1
LinePay - The paytable array, e.g., var LinePay = [11][5]float64{...}
LineFreespinReg - Free spins awarded in regular game
LineFreespinBon - Free spins awarded in bonus/free spins mode
Wild multiplier - Look in
ScanLined()
for mw = 2 (means 2x wild multiplier)
Bonus mode multiplier - Look for mm = 2 (means 2x during free spins)
Number of paylines - Usually 15 or 30
Key Information to Extract from
\_data.yaml
:
Reel strips - Arrays of symbol IDs for each reel at different RTP levels
RTP values - The keys (e.g., 95.805206:) indicate the theoretical RTP
Template File (What You're Creating)
Use template/fruitshop.ts as your exact template. Your output file must follow this structure precisely.

Structure of a Game Definition File:
/\*\*

- {GameName} Game Definition
-
- Ported from slotopol-server (Go) to TypeScript.
- Original: https://github.com/slotopol/server/tree/main/game/slot/netent/{gamename}
  \*/
  import type { NetEntGameDef } from '../adapters/netent';
  // 1. SYMBOL IDS (1-indexed to match slotopol)
  export const {GAMENAME}\_SYMBOLS = {
  WILD: 1,
  // ... other symbols
  } as const;
  // 2. FRUIT/SPECIAL SYMBOLS (if applicable)
  export const {GAMENAME}\_FRUIT_SYMBOLS = [...];
  // 3. FREE SPINS TABLES (if game has free spins)
  export const {GAMENAME}\_FREESPINS_REG: Record<number, Record<number, number>> = {...};
  export const {GAMENAME}\_FREESPINS_BON: Record<number, Record<number, number>> = {...};
  // 4. FREE SPINS CALCULATOR FUNCTION
  export function calculateFreeSpins(symbolId: number, matchCount: number, isBonusMode: boolean): number {...}
  // 5. GAME DEFINITION
  export const {GAMENAME}\_GAME: NetEntGameDef = {
  id: '{gamename}',
  name: '{Game Name}',
  reels: 5,
  rows: 3,
  paylines: [...], // Copy from fruitshop or use different count
  wildMultiplier: 2, // From \_rule.go (mw = 2)
  symbols: [...], // Convert from LinePay
  features: {...},
  reelStrips: {...}, // Convert from \_data.yaml
  };
  // 6. SYMBOL NAMES LOOKUP
  export const {GAMENAME}\_SYMBOL_NAMES: Record<number, string> = {...};
  Step-by-Step Conversion Process
  Step 1: Extract Symbol Information
  From {gamename}\_rule.go, find the
  LinePay
  array. Each row is a symbol:

var LinePay = [11][5]float64{
{}, // 1 wild (no pay)
{0, 5, 25, 300, 2000}, // 2 cherry
{0, 0, 25, 150, 1000}, // 3 plum
// ...
}
Convert to TypeScript format:

symbols: [
{ id: 1, name: 'WILD', pays: undefined, isWild: true },
{ id: 2, name: 'CHERRY', pays: { 2: 5, 3: 25, 4: 300, 5: 2000 } },
{ id: 3, name: 'PLUM', pays: { 3: 25, 4: 150, 5: 1000 } },
// Skip zeros (no pay at that match count)
]
Step 2: Extract Free Spins Tables
From {gamename}\_rule.go:

var LineFreespinReg = [11][5]int{
{}, // 1 wild
{0, 1, 1, 2, 5}, // 2 cherry
// ...
}
Convert to TypeScript:

export const {GAMENAME}\_FREESPINS_REG: Record<number, Record<number, number>> = {
1: {}, // WILD - no free spins
2: { 2: 1, 3: 1, 4: 2, 5: 5 }, // CHERRY
// ...
};
Step 3: Convert Reel Strips
From {gamename}\_data.yaml:

95.805206:

- [9, 11, 8, 7, 4, ...] # Reel 1
- [8, 9, 5, 8, 4, ...] # Reel 2

# ...

Convert to TypeScript (keep the exact values):

reelStrips: {
95.805206: [
[9, 11, 8, 7, 4, ...], // Reel 1
[8, 9, 5, 8, 4, ...], // Reel 2
// ...
],
}
Step 4: Determine Game Features
Look in
ScanLined()
for:

mw = 2 → wildMultiplier: 2
mm = 2 → features: { freeSpinsMultiplier: 2 }
Scatter logic → isScatter: true on symbol
Games to Port
Game Folder Display Name Notes
arabiannights Arabian Nights Has progressive jackpot scatter
diamonddogs Diamond Dogs May have special scatter
flowers Flowers Has doubled symbols (e.g., RED + RED2)
gonzosquest Gonzo's Quest CASCADE/AVALANCHE - special mechanic
groovysixties Groovy Sixties Standard
piggyriches Piggy Riches Standard
reelsteal Reel Steal Standard
simsalabim Simsalabim May have bonus game
spellcast Spellcast Standard
thrillspin Thrill Spin Standard
tikiwonders Tiki Wonders Standard
trolls Trolls Standard
⚠️ Special Cases
Gonzo's Quest: Uses cascade/avalanche mechanics (symbols fall when matches are made). This requires additional logic beyond the standard template. You may need to add a cascade property or note that this game needs special handling.

Flowers: Has paired symbols (e.g., RED and RED2). Handle these as separate symbols in the paytable.

Output Requirements
File location: Save as output/{gamename}.ts
File name: Use lowercase with no spaces (e.g., arabiannights.ts)
Exports: Follow the naming convention {GAMENAME}\_GAME, {GAMENAME}\_SYMBOLS, etc.
Validation: Verify symbol count matches between
LinePay
and your symbols array
Validation Checklist
Before completing, verify:

Symbol count matches
LinePay
row count
All non-zero payouts are captured in pays
Free spins tables match source (regular vs bonus difference)
At least 3 RTP reel strip variants included
Wild symbol has isWild: true and pays: undefined
Scatter symbol (if any) has isScatter: true
wildMultiplier matches source (mw value in
ScanLined
)
Game name and ID are correct
Reference: Payline Definitions
Most NetEnt games use 15 or 30 paylines. Use these from template/netent.ts:

// For 15-line games (like Fruit Shop)
paylines: NETENT_PAYLINES_5X3.slice(0, 15)
// For 30-line games
paylines: NETENT_PAYLINES_5X3
Or copy the payline arrays directly from the template.

Example Commit Message
feat: port {GameName} from slotopol-server

- Converted paytable from \_rule.go
- Extracted reel strips for RTP levels: 92%, 94%, 96%, 98%
- Added free spins tables (regular + bonus)
- Wild multiplier: 2x
  Questions?
  If you encounter:

Unknown symbol types → Check game comments in source
Missing free spins logic → Game may not have free spins feature
Non-standard mechanics → Note in file comments, implement what you can
Good luck! 🎰
