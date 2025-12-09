/**
 * Diamond Dogs Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/diamonddogs
 *
 * Note: This game includes a Bonus Game triggered by 3+ Bonus symbols on an active bet line.
 * The Bonus Game logic (selecting celebrities for cash prizes) is not fully represented
 * in this static definition, but the symbol is included.
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const DIAMONDDOGS_SYMBOLS = {
    BOOTH: 1,
    VIP: 2,
    FOOD: 3,
    BELL: 4,
    ACE: 5,
    KING: 6,
    QUEEN: 7,
    JACK: 8,
    BONUS: 9,
    WILD: 10,
    SCATTER: 11,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 * Only Scatter awards free spins in Diamond Dogs
 */
export const DIAMONDDOGS_FREESPINS_REG: Record<number, Record<number, number>> = {
    [DIAMONDDOGS_SYMBOLS.SCATTER]: { 3: 10, 4: 10, 5: 10 },
};

/**
 * Free spins awarded by match count during BONUS (free spins) game
 * Identical to regular game for Diamond Dogs
 */
export const DIAMONDDOGS_FREESPINS_BON: Record<number, Record<number, number>> = {
    [DIAMONDDOGS_SYMBOLS.SCATTER]: { 3: 10, 4: 10, 5: 10 },
};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    const table = isBonusMode ? DIAMONDDOGS_FREESPINS_BON : DIAMONDDOGS_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

/**
 * Diamond Dogs Game Definition
 */
export const DIAMONDDOGS_GAME: NetEntGameDef = {
    id: 'diamonddogs',
    name: 'Diamond Dogs',
    reels: 5,
    rows: 3,

    // Use first 25 of standard NetEnt 5x3 paylines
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
        [1, 2, 3, 3, 3], // 18
        [3, 2, 1, 1, 1], // 19
        [1, 3, 1, 3, 1], // 20
        [3, 1, 3, 1, 3], // 21
        [1, 3, 3, 3, 1], // 22
        [3, 1, 1, 1, 3], // 23
        [1, 1, 3, 1, 1], // 24
        [3, 3, 1, 3, 3], // 25
    ],

    // Wild symbol in Diamond Dogs has 1x multiplier (no extra multiplier) in regular game
    wildMultiplier: 1,

    // Symbol definitions with paytables
    symbols: [
        {
            id: DIAMONDDOGS_SYMBOLS.BOOTH,
            name: 'BOOTH',
            pays: { 3: 50, 4: 120, 5: 600 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.VIP,
            name: 'VIP',
            pays: { 3: 15, 4: 90, 5: 240 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.FOOD,
            name: 'FOOD',
            pays: { 3: 15, 4: 90, 5: 240 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.BELL,
            name: 'BELL',
            pays: { 3: 10, 4: 60, 5: 120 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 5, 4: 60, 5: 120 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 30, 5: 90 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 2, 4: 12, 5: 60 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 2, 4: 12, 5: 60 },
        },
        {
            id: DIAMONDDOGS_SYMBOLS.BONUS,
            name: 'BONUS',
            pays: undefined, // Pays handled by bonus game logic (on line win)
        },
        {
            id: DIAMONDDOGS_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 2: 5, 3: 200, 4: 2000, 5: 10000 },
            isWild: true,
        },
        {
            id: DIAMONDDOGS_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 4, 4: 25, 5: 100 },
            isScatter: true,
        },
    ],

    features: {
        freeSpinsMultiplier: 3, // All wins tripled during free spins
        scatterPays: true,
    },

    // Reel strips for various RTP levels
    reelStrips: {
        // ~95.2% RTP
        95.187455: [
            [7, 9, 8, 7, 9, 4, 6, 5, 2, 7, 6, 8, 10, 5, 1, 11, 8, 4, 3, 6, 5, 4, 8, 2, 3, 1, 2, 7, 5, 1, 9, 4, 6, 3],
            [5, 6, 11, 4, 7, 1, 8, 7, 6, 9, 7, 2, 3, 1, 9, 8, 4, 2, 5, 8, 4, 2, 5, 3, 7, 1, 10, 3, 6, 4, 5, 6, 9, 8],
            [4, 7, 5, 1, 8, 11, 6, 4, 5, 9, 2, 7, 3, 6, 2, 1, 8, 5, 7, 3, 6, 4, 9, 1, 8, 10, 2, 7, 6, 8, 7, 5, 3, 8],
            [8, 7, 2, 5, 7, 3, 6, 7, 1, 5, 8, 3, 6, 5, 9, 3, 4, 6, 2, 7, 8, 1, 7, 4, 8, 9, 6, 4, 9, 8, 1, 10, 2, 5, 11],
            [3, 8, 5, 10, 2, 6, 8, 3, 1, 7, 8, 6, 2, 11, 7, 6, 3, 9, 8, 1, 4, 5, 9, 4, 6, 9, 7, 5, 8, 4, 7, 2, 5, 7, 1],
        ],

        // ~96.0% RTP
        96.015333: [
            [7, 9, 8, 7, 9, 4, 6, 5, 2, 7, 6, 8, 10, 5, 1, 11, 8, 4, 3, 6, 5, 4, 8, 2, 3, 1, 2, 7, 5, 1, 9, 4, 6, 3],
            [5, 6, 11, 4, 7, 1, 8, 7, 6, 9, 7, 2, 3, 1, 9, 8, 4, 2, 5, 8, 4, 2, 5, 3, 7, 1, 10, 3, 6, 4, 5, 6, 9, 8],
            [2, 7, 1, 3, 9, 8, 1, 10, 2, 4, 5, 3, 9, 7, 2, 3, 5, 4, 8, 7, 6, 4, 8, 6, 2, 1, 6, 5, 7, 4, 8, 11, 5, 3, 6],
            [2, 7, 3, 4, 6, 10, 5, 6, 2, 5, 8, 4, 7, 1, 5, 3, 11, 4, 1, 7, 3, 6, 8, 1, 6, 8, 2, 7, 9, 4, 8, 7, 9, 8, 5],
            [5, 4, 8, 6, 7, 1, 4, 11, 5, 7, 8, 2, 6, 9, 7, 1, 8, 2, 7, 5, 4, 8, 2, 1, 7, 3, 8, 6, 3, 5, 10, 3, 4, 6, 9],
        ],

        // ~97.3% RTP
        97.330346: [
            [7, 9, 8, 7, 9, 4, 6, 5, 2, 7, 6, 8, 10, 5, 1, 11, 8, 4, 3, 6, 5, 4, 8, 2, 3, 1, 2, 7, 5, 1, 9, 4, 6, 3],
            [5, 6, 11, 4, 7, 1, 8, 7, 6, 9, 7, 2, 3, 1, 9, 8, 4, 2, 5, 8, 4, 2, 5, 3, 7, 1, 10, 3, 6, 4, 5, 6, 9, 8],
            [4, 9, 7, 2, 1, 4, 8, 7, 6, 1, 8, 5, 6, 2, 8, 10, 4, 7, 3, 11, 2, 5, 3, 6, 8, 9, 4, 7, 5, 6, 1, 5, 3],
            [8, 9, 3, 6, 2, 7, 4, 6, 5, 3, 8, 5, 1, 8, 3, 4, 9, 6, 4, 5, 11, 1, 7, 2, 9, 7, 4, 10, 2, 5, 6, 8, 7, 1, 3, 2],
            [1, 11, 2, 5, 6, 9, 4, 8, 2, 6, 3, 4, 5, 8, 3, 5, 1, 7, 8, 6, 10, 3, 7, 5, 2, 9, 4, 1, 3, 9, 7, 4, 6, 8, 7, 2],
        ],
    },
};

// Export symbol names for convenience
export const DIAMONDDOGS_SYMBOL_NAMES: Record<number, string> = {
    1: 'BOOTH',
    2: 'VIP',
    3: 'FOOD',
    4: 'BELL',
    5: 'ACE',
    6: 'KING',
    7: 'QUEEN',
    8: 'JACK',
    9: 'BONUS',
    10: 'WILD',
    11: 'SCATTER',
};
