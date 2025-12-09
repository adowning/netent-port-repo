/**
 * Arabian Nights Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/arabiannights
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const ARABIANNIGHTS_SYMBOLS = {
    KNIFE: 1,
    SNEAKERS: 2,
    TENT: 3,
    DRUM: 4,
    CAMEL: 5,
    KING: 6,
    QUEEN: 7,
    JACK: 8,
    TEN: 9,
    NINE: 10,
    WILD: 11,
    SCATTER: 12,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 * Only Scatter awards free spins in Arabian Nights
 */
export const ARABIANNIGHTS_FREESPINS_REG: Record<number, Record<number, number>> = {
    [ARABIANNIGHTS_SYMBOLS.SCATTER]: { 3: 15, 4: 15, 5: 15 },
};

/**
 * Free spins awarded by match count during BONUS (free spins) game
 * Identical to regular game for Arabian Nights
 */
export const ARABIANNIGHTS_FREESPINS_BON: Record<number, Record<number, number>> = {
    [ARABIANNIGHTS_SYMBOLS.SCATTER]: { 3: 15, 4: 15, 5: 15 },
};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    const table = isBonusMode ? ARABIANNIGHTS_FREESPINS_BON : ARABIANNIGHTS_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

/**
 * Arabian Nights Game Definition
 */
export const ARABIANNIGHTS_GAME: NetEntGameDef = {
    id: 'arabiannights',
    name: 'Arabian Nights',
    reels: 5,
    rows: 3,

    // Use first 10 of standard NetEnt 5x3 paylines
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
    ],

    // Wild symbol in Arabian Nights has 2x multiplier
    wildMultiplier: 2,

    // Symbol definitions with paytables
    symbols: [
        {
            id: ARABIANNIGHTS_SYMBOLS.KNIFE,
            name: 'KNIFE',
            pays: { 2: 2, 3: 25, 4: 125, 5: 2000 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.SNEAKERS,
            name: 'SNEAKERS',
            pays: { 2: 2, 3: 25, 4: 125, 5: 1000 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.TENT,
            name: 'TENT',
            pays: { 2: 2, 3: 10, 4: 75, 5: 500 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.DRUM,
            name: 'DRUM',
            pays: { 2: 2, 3: 10, 4: 75, 5: 300 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.CAMEL,
            name: 'CAMEL',
            pays: { 3: 5, 4: 30, 5: 150 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 30, 5: 150 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 20, 5: 125 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 20, 5: 125 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.TEN,
            name: 'TEN',
            pays: { 3: 3, 4: 15, 5: 75 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.NINE,
            name: 'NINE',
            pays: { 3: 3, 4: 15, 5: 75 },
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 2: 10, 3: 200, 4: 2500, 5: 10000 },
            isWild: true,
        },
        {
            id: ARABIANNIGHTS_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 5, 4: 20, 5: 500 },
            isScatter: true,
        },
    ],

    features: {
        freeSpinsMultiplier: 3, // All wins tripled during free spins
        scatterPays: true,
    },

    // Reel strips for various RTP levels
    reelStrips: {
        // ~95.9% RTP
        95.897919: [
            [10, 8, 11, 10, 7, 9, 12, 3, 9, 8, 7, 6, 5, 10, 3, 5, 9, 4, 10, 2, 8, 9, 6, 5, 7, 6, 4, 7, 1, 8, 6, 5],
            [6, 7, 9, 10, 8, 3, 12, 6, 7, 10, 5, 7, 8, 9, 3, 6, 11, 5, 4, 9, 5, 10, 4, 6, 9, 2, 7, 8, 5, 10, 1, 8],
            [8, 9, 11, 5, 10, 6, 8, 9, 7, 10, 5, 7, 10, 5, 1, 9, 6, 2, 5, 6, 3, 8, 10, 3, 8, 6, 4, 7, 12, 4, 9, 7],
            [9, 5, 8, 7, 11, 6, 8, 7, 4, 6, 7, 9, 3, 6, 2, 5, 10, 9, 8, 10, 9, 8, 5, 10, 6, 4, 12, 7, 10, 1, 5, 3],
            [6, 2, 9, 8, 7, 9, 3, 10, 4, 5, 7, 8, 5, 7, 10, 9, 6, 11, 5, 8, 6, 5, 4, 6, 1, 10, 9, 7, 12, 8, 3, 10],
        ],

        // ~97.1% RTP
        97.115046: [
            [8, 11, 3, 5, 9, 10, 7, 3, 8, 4, 9, 8, 6, 10, 1, 8, 10, 7, 12, 10, 9, 5, 6, 7, 4, 6, 2, 7, 9, 8, 5, 7],
            [4, 8, 10, 9, 3, 5, 7, 6, 4, 7, 10, 3, 6, 7, 9, 10, 6, 7, 8, 10, 5, 9, 7, 8, 11, 2, 8, 9, 1, 8, 12, 5],
            [8, 9, 11, 5, 10, 6, 8, 9, 7, 10, 5, 7, 10, 5, 1, 9, 6, 2, 5, 6, 3, 8, 10, 3, 8, 6, 4, 7, 12, 4, 9, 7],
            [4, 5, 7, 4, 5, 10, 12, 6, 3, 9, 6, 7, 8, 9, 3, 8, 10, 11, 8, 9, 10, 7, 8, 1, 5, 2, 10, 8, 7, 6, 9, 7],
            [8, 5, 7, 6, 9, 8, 11, 10, 6, 4, 8, 7, 3, 10, 7, 5, 4, 12, 5, 9, 7, 1, 10, 7, 6, 8, 9, 10, 2, 8, 9, 3],
        ],

        // ~92.1% RTP
        92.078880: [
            [6, 10, 9, 8, 5, 9, 2, 10, 5, 4, 10, 9, 7, 8, 1, 9, 8, 10, 3, 9, 7, 11, 6, 4, 10, 3, 6, 5, 7, 8, 12, 7],
            [8, 9, 5, 6, 10, 3, 9, 11, 5, 4, 10, 9, 7, 8, 9, 7, 2, 10, 7, 8, 4, 10, 3, 5, 7, 1, 6, 8, 9, 6, 10, 12],
            [8, 12, 9, 6, 7, 9, 5, 4, 9, 8, 3, 5, 10, 4, 7, 10, 3, 6, 7, 8, 3, 5, 2, 10, 11, 9, 1, 6, 7, 10, 5, 8, 6, 4],
            [7, 10, 9, 6, 10, 9, 7, 4, 6, 5, 2, 9, 6, 8, 3, 7, 10, 1, 8, 10, 3, 8, 5, 11, 7, 9, 4, 5, 9, 12, 10, 8],
            [7, 2, 5, 6, 10, 9, 3, 5, 8, 6, 4, 9, 7, 1, 9, 3, 8, 12, 7, 10, 9, 7, 10, 11, 8, 5, 10, 4, 6, 9, 8, 10],
        ],
    },
};

// Export symbol names for convenience
export const ARABIANNIGHTS_SYMBOL_NAMES: Record<number, string> = {
    1: 'KNIFE',
    2: 'SNEAKERS',
    3: 'TENT',
    4: 'DRUM',
    5: 'CAMEL',
    6: 'KING',
    7: 'QUEEN',
    8: 'JACK',
    9: 'TEN',
    10: 'NINE',
    11: 'WILD',
    12: 'SCATTER',
};
