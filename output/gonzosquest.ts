/**
 * Gonzo's Quest Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/gonzosquest
 *
 * NetEnt "Gonzo's Quest" - 5x3, 20 paylines, Free Falls (Free Spins), Avalanche Multipliers
 *
 * AVALANCHE (CASCADE) MECHANICS:
 * - Symbols fall into positions instead of spinning.
 * - Winning bet lines trigger an Avalanche.
 * - Symbols in winning combinations explode and disappear.
 * - An Avalanche continues as long as there are new wins.
 * - The Avalanche Multiplier increases with each new Avalanche:
 *   - Regular Game: x1, x2, x3, x5
 *   - Free Falls: x3, x6, x9, x15
 *
 * FREE FALLS (FREE SPINS) MECHANICS:
 * - Triggered by 3 Free Fall symbols on a bet line.
 * - Awards 10 Free Falls.
 * - Uses increased Avalanche Multipliers.
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const GONZOSQUEST_SYMBOLS = {
    WILD: 1,
    FREEFALL: 2, // Scatter
    MASK1: 3,
    MASK2: 4,
    MASK3: 5,
    MASK4: 6,
    MASK5: 7,
    MASK6: 8,
    MASK7: 9,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 * In Gonzo's Quest, Free Falls are triggered by 3 symbols on a bet line.
 */
export const GONZOSQUEST_FREESPINS_REG: Record<number, Record<number, number>> = {
    [GONZOSQUEST_SYMBOLS.FREEFALL]: { 3: 10 },
};

/**
 * Free spins awarded by match count during BONUS game
 */
export const GONZOSQUEST_FREESPINS_BON: Record<number, Record<number, number>> = {
    [GONZOSQUEST_SYMBOLS.FREEFALL]: { 3: 10 },
};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    const table = isBonusMode ? GONZOSQUEST_FREESPINS_BON : GONZOSQUEST_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

/**
 * Gonzo's Quest Game Definition
 */
export const GONZOSQUEST_GAME: NetEntGameDef = {
    id: 'gonzosquest',
    name: "Gonzo's Quest",
    reels: 5,
    rows: 3,

    // 20 Paylines (standard NetEnt 20 lines)
    // Note: Gonzo's Quest typically uses 20 fixed bet lines.
    paylines: [
        [2, 2, 2, 2, 2], // 1
        [1, 1, 1, 1, 1], // 2
        [3, 3, 3, 3, 3], // 3
        [1, 2, 3, 2, 1], // 4
        [3, 2, 1, 2, 3], // 5
        [1, 1, 2, 1, 1], // 6
        [3, 3, 2, 3, 3], // 7
        [2, 3, 3, 3, 2], // 8
        [2, 1, 1, 1, 2], // 9
        [2, 1, 2, 1, 2], // 10
        [2, 3, 2, 3, 2], // 11
        [1, 2, 1, 2, 1], // 12
        [3, 2, 3, 2, 3], // 13
        [2, 2, 1, 2, 2], // 14
        [2, 2, 3, 2, 2], // 15
        [1, 2, 2, 2, 1], // 16
        [3, 2, 2, 2, 3], // 17
        [1, 3, 1, 3, 1], // 18
        [3, 1, 3, 1, 3], // 19
        [1, 3, 3, 3, 1], // 20
    ],

    wildMultiplier: 1, // Wilds do not multiply directly, but Avalanche does

    symbols: [
        {
            id: GONZOSQUEST_SYMBOLS.WILD,
            name: 'WILD',
            pays: undefined,
            isWild: true,
        },
        {
            id: GONZOSQUEST_SYMBOLS.FREEFALL,
            name: 'FREEFALL',
            pays: undefined, // Triggers Free Falls, pays are not multiplier based in standard way usually, or treated as line win?
                             // Code implies it triggers FS but doesn't show line pay in LinePay array.
                             // ScanScatters handles it.
            isScatter: true, // Treated as Scatter in code, though behaves like line symbol in original game.
        },
        {
            id: GONZOSQUEST_SYMBOLS.MASK1,
            name: 'MASK1',
            pays: { 3: 50, 4: 250, 5: 2500 },
        },
        {
            id: GONZOSQUEST_SYMBOLS.MASK2,
            name: 'MASK2',
            pays: { 3: 20, 4: 100, 5: 1000 },
        },
        {
            id: GONZOSQUEST_SYMBOLS.MASK3,
            name: 'MASK3',
            pays: { 3: 15, 4: 50, 5: 500 },
        },
        {
            id: GONZOSQUEST_SYMBOLS.MASK4,
            name: 'MASK4',
            pays: { 3: 10, 4: 25, 5: 200 },
        },
        {
            id: GONZOSQUEST_SYMBOLS.MASK5,
            name: 'MASK5',
            pays: { 3: 5, 4: 20, 5: 100 },
        },
        {
            id: GONZOSQUEST_SYMBOLS.MASK6,
            name: 'MASK6',
            pays: { 3: 4, 4: 15, 5: 75 },
        },
        {
            id: GONZOSQUEST_SYMBOLS.MASK7,
            name: 'MASK7',
            pays: { 3: 3, 4: 10, 5: 50 },
        },
    ],

    features: {
        freeSpinsMultiplier: 3, // Base Free Spins multiplier (Avalanche adds more)
        scatterPays: true, // Uses ScanScatters
        // Custom feature flags for engine
        // avalanche: true,
    },

    reelStrips: {
        // ~92.4% RTP
        92.379724: [
            [6, 5, 7, 6, 9, 5, 2, 6, 9, 8, 6, 7, 9, 6, 8, 4, 5, 7, 3, 9, 8, 3, 7, 9, 6, 7, 8, 5, 7, 2, 8, 9, 4, 8],
            [6, 5, 4, 3, 7, 6, 3, 4, 7, 9, 3, 5, 6, 3, 9, 5, 3, 4, 5, 3, 8, 4, 6, 5, 9, 2, 4, 7, 6, 1, 4, 5, 8, 6, 4, 5, 8],
            [9, 8, 6, 9, 3, 8, 4, 6, 7, 3, 9, 7, 8, 4, 9, 7, 8, 1, 9, 5, 7, 8, 6, 7, 2, 4, 8, 5, 9, 7, 5, 9, 6, 3],
            [5, 6, 8, 3, 9, 4, 3, 9, 8, 5, 4, 3, 5, 6, 8, 9, 4, 3, 7, 6, 5, 7, 6, 4, 3, 5, 4, 3, 5, 6, 4, 5, 1, 7, 6, 4],
            [7, 8, 9, 7, 6, 9, 8, 5, 6, 8, 9, 7, 5, 8, 3, 9, 4, 6, 3, 9, 7, 6, 8, 5, 6, 7, 9, 8, 5, 7, 6, 4],
        ],

        // ~94.1% RTP
        94.124036: [
            [6, 5, 7, 6, 9, 5, 2, 6, 9, 8, 6, 7, 9, 6, 8, 4, 5, 7, 3, 9, 8, 3, 7, 9, 6, 7, 8, 5, 7, 2, 8, 9, 4, 8],
            [6, 5, 4, 3, 7, 6, 3, 4, 7, 9, 3, 5, 6, 3, 9, 5, 3, 4, 5, 3, 8, 4, 6, 5, 9, 2, 4, 7, 6, 1, 4, 5, 8, 6, 4, 5, 8],
            [9, 4, 3, 8, 4, 2, 9, 6, 1, 7, 8, 6, 9, 7, 5, 9, 8, 7, 5, 8, 3, 5, 9, 7, 4, 6, 8, 9, 3, 7, 9, 8, 7, 6],
            [5, 6, 8, 3, 9, 4, 3, 9, 8, 5, 4, 3, 5, 6, 8, 9, 4, 3, 7, 6, 5, 7, 6, 4, 3, 5, 4, 3, 5, 6, 4, 5, 1, 7, 6, 4],
            [7, 8, 9, 7, 6, 9, 8, 5, 6, 8, 9, 7, 5, 8, 3, 9, 4, 6, 3, 9, 7, 6, 8, 5, 6, 7, 9, 8, 5, 7, 6, 4],
        ],

        // ~96.3% RTP
        96.311812: [
            [6, 5, 7, 6, 9, 5, 2, 6, 9, 8, 6, 7, 9, 6, 8, 4, 5, 7, 3, 9, 8, 3, 7, 9, 6, 7, 8, 5, 7, 2, 8, 9, 4, 8],
            [6, 5, 4, 3, 7, 6, 3, 4, 7, 9, 3, 5, 6, 3, 9, 5, 3, 4, 5, 3, 8, 4, 6, 5, 9, 2, 4, 7, 6, 1, 4, 5, 8, 6, 4, 5, 8],
            [6, 7, 9, 8, 3, 9, 5, 7, 9, 8, 7, 9, 6, 7, 5, 8, 4, 2, 9, 6, 5, 8, 7, 9, 1, 3, 7, 6, 8, 4, 9, 8, 3, 4],
            [5, 6, 8, 3, 9, 4, 3, 9, 8, 5, 4, 3, 5, 6, 8, 9, 4, 3, 7, 6, 5, 7, 6, 4, 3, 5, 4, 3, 5, 6, 4, 5, 1, 7, 6, 4],
            [7, 8, 9, 7, 6, 9, 8, 5, 6, 8, 9, 7, 5, 8, 3, 9, 4, 6, 3, 9, 7, 6, 8, 5, 6, 7, 9, 8, 5, 7, 6, 4],
        ],

        // ~98.2% RTP
        98.150771: [
            [6, 5, 7, 6, 9, 5, 2, 6, 9, 8, 6, 7, 9, 6, 8, 4, 5, 7, 3, 9, 8, 3, 7, 9, 6, 7, 8, 5, 7, 2, 8, 9, 4, 8],
            [6, 5, 4, 3, 7, 6, 3, 4, 7, 9, 3, 5, 6, 3, 9, 5, 3, 4, 5, 3, 8, 4, 6, 5, 9, 2, 4, 7, 6, 1, 4, 5, 8, 6, 4, 5, 8],
            [9, 2, 7, 8, 9, 6, 4, 9, 6, 8, 5, 7, 3, 9, 5, 4, 3, 6, 8, 7, 9, 8, 7, 1, 9, 7, 5, 8, 4, 9, 7, 3, 6, 8],
            [5, 6, 8, 3, 9, 4, 3, 9, 8, 5, 4, 3, 5, 6, 8, 9, 4, 3, 7, 6, 5, 7, 6, 4, 3, 5, 4, 3, 5, 6, 4, 5, 1, 7, 6, 4],
            [7, 8, 9, 7, 6, 9, 8, 5, 6, 8, 9, 7, 5, 8, 3, 9, 4, 6, 3, 9, 7, 6, 8, 5, 6, 7, 9, 8, 5, 7, 6, 4],
        ],
    },
};

// Export symbol names for convenience
export const GONZOSQUEST_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'FREEFALL',
    3: 'MASK1',
    4: 'MASK2',
    5: 'MASK3',
    6: 'MASK4',
    7: 'MASK5',
    8: 'MASK6',
    9: 'MASK7',
};
