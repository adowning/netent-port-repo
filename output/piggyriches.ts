/**
 * Piggy Riches Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/piggyriches
 *
 * NetEnt "Piggy Riches" - 5x3, 15 paylines, Free Spins, Scatter Pays, Wild Multiplier
 *
 * WILD MECHANICS:
 * - Wild symbol substitutes for all symbols except Scatter.
 * - Wins with Wild are multiplied by 3x.
 *
 * FREE SPINS MECHANICS:
 * - Triggered by 3 or more Scatters.
 * - Awards 15 Free Spins (standard mode).
 * - During Free Spins, all wins are multiplied by 3x.
 * - Each Scatter during Free Spins awards 1 extra Free Spin.
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const PIGGYRICHES_SYMBOLS = {
    WILD: 1,
    SCATTER: 2,
    MONEYBAG: 3,
    BANKNOTES: 4,
    KEYS: 5,
    WALLET: 6,
    PIGGYBANK: 7,
    ACE: 8,
    KING: 9,
    QUEEN: 10,
    JACK: 11,
    TEN: 12,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 */
export const PIGGYRICHES_FREESPINS_REG: Record<number, Record<number, number>> = {
    [PIGGYRICHES_SYMBOLS.SCATTER]: { 3: 15, 4: 15, 5: 15 },
};

/**
 * Free spins awarded by match count during BONUS game
 * Each scatter awards 1 extra free spin
 */
export const PIGGYRICHES_FREESPINS_BON: Record<number, Record<number, number>> = {
    [PIGGYRICHES_SYMBOLS.SCATTER]: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    const table = isBonusMode ? PIGGYRICHES_FREESPINS_BON : PIGGYRICHES_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;

    // In Bonus Mode, Scatters award 1 FS per symbol count.
    // The table above assumes matchCount passed is total count.
    return symbolTable[matchCount] || 0;
}

/**
 * Piggy Riches Game Definition
 */
export const PIGGYRICHES_GAME: NetEntGameDef = {
    id: 'piggyriches',
    name: 'Piggy Riches',
    reels: 5,
    rows: 3,

    // 15 Paylines (standard NetEnt 15 lines)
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
    ],

    // Wild multiplier is 3x
    wildMultiplier: 3,

    symbols: [
        {
            id: PIGGYRICHES_SYMBOLS.WILD,
            name: 'WILD',
            pays: undefined,
            isWild: true,
        },
        {
            id: PIGGYRICHES_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 4, 4: 15, 5: 100 },
            isScatter: true,
        },
        {
            id: PIGGYRICHES_SYMBOLS.MONEYBAG,
            name: 'MONEYBAG',
            pays: { 2: 5, 3: 25, 4: 300, 5: 2000 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.BANKNOTES,
            name: 'BANKNOTES',
            pays: { 3: 25, 4: 150, 5: 1000 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.KEYS,
            name: 'KEYS',
            pays: { 3: 20, 4: 125, 5: 750 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.WALLET,
            name: 'WALLET',
            pays: { 3: 20, 4: 75, 5: 400 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.PIGGYBANK,
            name: 'PIGGYBANK',
            pays: { 3: 15, 4: 75, 5: 200 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 15, 4: 50, 5: 125 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 10, 4: 25, 5: 100 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 20, 5: 75 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 15, 5: 60 },
        },
        {
            id: PIGGYRICHES_SYMBOLS.TEN,
            name: 'TEN',
            pays: { 3: 5, 4: 10, 5: 50 },
        },
    ],

    features: {
        freeSpinsMultiplier: 3, // All wins tripled during free spins
        scatterPays: true,
    },

    reelStrips: {
        // ~91.7% RTP
        91.653134: [
            [10, 8, 12, 10, 11, 8, 6, 9, 10, 11, 6, 10, 9, 4, 12, 6, 10, 11, 7, 9, 12, 1, 9, 5, 11, 12, 4, 8, 9, 12, 11, 7, 12, 2, 5, 10, 11, 8, 7, 3],
            [9, 10, 12, 5, 8, 9, 5, 12, 11, 9, 8, 7, 9, 12, 11, 6, 8, 10, 12, 11, 10, 1, 7, 11, 6, 12, 10, 3, 2, 4, 10, 11, 12, 9, 10, 8, 4, 6, 11, 7],
            [10, 12, 1, 11, 12, 9, 4, 10, 11, 9, 10, 6, 8, 3, 12, 10, 11, 8, 9, 7, 2, 5, 11, 12, 9, 5, 12, 8, 11, 12, 8, 10, 7, 6, 4, 11, 9, 10, 7, 6],
            [9, 10, 5, 11, 6, 9, 10, 8, 11, 10, 3, 4, 10, 12, 6, 7, 9, 12, 7, 8, 9, 1, 5, 11, 12, 2, 4, 12, 11, 6, 10, 8, 12, 7, 8, 11, 9, 12, 10, 11],
            [11, 9, 12, 11, 10, 8, 9, 12, 10, 1, 3, 12, 8, 6, 10, 11, 4, 5, 11, 8, 7, 2, 12, 10, 9, 7, 5, 11, 6, 4, 9, 10, 12, 6, 9, 8, 11, 10, 7, 12],
        ],

        // ~93.2% RTP
        93.241257: [
            [11, 5, 8, 9, 10, 8, 9, 7, 4, 10, 11, 6, 8, 9, 4, 11, 12, 10, 7, 12, 9, 11, 1, 7, 12, 6, 3, 9, 12, 10, 11, 2, 12, 11, 6, 5, 8, 7, 10, 12],
            [9, 10, 8, 4, 9, 11, 12, 6, 10, 5, 7, 12, 9, 11, 12, 2, 6, 10, 11, 7, 10, 9, 8, 12, 11, 9, 8, 1, 7, 11, 3, 5, 6, 8, 12, 10, 4, 11, 12, 7],
            [9, 11, 3, 12, 5, 10, 12, 6, 7, 2, 6, 10, 9, 11, 1, 4, 8, 12, 9, 6, 11, 5, 9, 11, 7, 12, 11, 7, 12, 10, 9, 8, 12, 10, 8, 4, 10, 11, 7, 8],
            [10, 7, 11, 12, 10, 8, 12, 11, 10, 4, 9, 8, 11, 7, 10, 8, 7, 12, 10, 4, 12, 6, 9, 7, 2, 8, 11, 5, 12, 9, 3, 6, 9, 11, 6, 12, 11, 9, 1, 5],
            [12, 6, 1, 11, 9, 12, 11, 8, 10, 12, 7, 8, 11, 5, 7, 12, 11, 2, 9, 7, 10, 12, 5, 8, 10, 9, 12, 10, 11, 4, 10, 9, 6, 7, 4, 6, 9, 8, 11, 3],
        ],

        // ~96.1% RTP
        96.077223: [
            [4, 12, 11, 10, 6, 9, 8, 12, 11, 5, 12, 9, 7, 3, 8, 2, 12, 6, 10, 9, 11, 8, 4, 10, 9, 11, 12, 10, 11, 6, 12, 1, 8, 9, 7, 10, 11, 5, 7],
            [8, 9, 10, 12, 11, 3, 9, 12, 7, 8, 9, 12, 7, 11, 6, 12, 11, 7, 5, 4, 10, 9, 12, 10, 5, 8, 10, 12, 11, 4, 10, 2, 6, 9, 11, 8, 6, 11, 1],
            [4, 10, 1, 7, 9, 10, 11, 8, 10, 12, 8, 11, 12, 6, 11, 12, 7, 9, 5, 12, 11, 9, 12, 11, 2, 6, 12, 9, 10, 7, 11, 6, 10, 5, 8, 3, 4, 9, 8],
            [12, 7, 11, 8, 12, 3, 10, 9, 5, 7, 9, 4, 8, 11, 7, 10, 12, 6, 8, 11, 1, 6, 12, 2, 11, 10, 6, 5, 9, 4, 10, 9, 12, 10, 11, 9, 12, 11, 8],
            [8, 12, 6, 11, 10, 4, 12, 10, 11, 9, 5, 6, 10, 7, 9, 11, 7, 3, 2, 8, 11, 12, 4, 8, 9, 11, 10, 1, 9, 12, 8, 11, 7, 12, 6, 9, 10, 12, 5],
        ],

        // ~98.2% RTP
        98.199806: [
            [11, 10, 6, 11, 9, 10, 5, 7, 8, 4, 10, 12, 1, 6, 7, 11, 8, 12, 3, 11, 10, 2, 8, 9, 12, 7, 5, 12, 11, 4, 8, 10, 9, 12, 6, 9, 12, 8, 9],
            [8, 9, 10, 12, 11, 3, 9, 12, 7, 8, 9, 12, 7, 11, 6, 12, 11, 7, 5, 4, 10, 9, 12, 10, 5, 8, 10, 12, 11, 4, 10, 2, 6, 9, 11, 8, 6, 11, 1],
            [11, 9, 10, 8, 6, 12, 9, 11, 12, 7, 8, 12, 6, 1, 7, 3, 9, 8, 2, 11, 12, 10, 8, 5, 11, 10, 9, 12, 7, 11, 4, 6, 12, 10, 4, 5, 9, 8, 10],
            [8, 11, 6, 1, 7, 12, 2, 10, 9, 3, 11, 4, 9, 5, 11, 10, 12, 9, 10, 8, 5, 11, 6, 9, 12, 8, 7, 11, 10, 7, 8, 12, 4, 10, 9, 12, 8, 6, 12],
            [8, 12, 6, 11, 10, 4, 12, 10, 11, 9, 5, 6, 10, 7, 9, 11, 7, 3, 2, 8, 11, 12, 4, 8, 9, 11, 10, 1, 9, 12, 8, 11, 7, 12, 6, 9, 10, 12, 5],
        ],
    },
};

// Export symbol names for convenience
export const PIGGYRICHES_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'SCATTER',
    3: 'MONEYBAG',
    4: 'BANKNOTES',
    5: 'KEYS',
    6: 'WALLET',
    7: 'PIGGYBANK',
    8: 'ACE',
    9: 'KING',
    10: 'QUEEN',
    11: 'JACK',
    12: 'TEN',
};
