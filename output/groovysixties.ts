/**
 * Groovy Sixties Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/groovysixties
 *
 * Note: This is a 5-reel, 4-row game with 40 paylines.
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const GROOVYSIXTIES_SYMBOLS = {
    WILD: 1,
    SCATTER: 2,
    CAR: 3,
    TV: 4,
    RECORDER: 5,
    PROJECTOR: 6,
    BOOTS: 7,
    LAVALAMP: 8,
    ACE: 9,
    KING: 10,
    QUEEN: 11,
    JACK: 12,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 * 3+ Scatters award 5 Free Spins
 */
export const GROOVYSIXTIES_FREESPINS_REG: Record<number, Record<number, number>> = {
    [GROOVYSIXTIES_SYMBOLS.SCATTER]: { 3: 5, 4: 5, 5: 5 },
};

/**
 * Free spins awarded by match count during BONUS (free spins) game
 * Identical to regular game for Groovy Sixties
 */
export const GROOVYSIXTIES_FREESPINS_BON: Record<number, Record<number, number>> = {
    [GROOVYSIXTIES_SYMBOLS.SCATTER]: { 3: 5, 4: 5, 5: 5 },
};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    const table = isBonusMode ? GROOVYSIXTIES_FREESPINS_BON : GROOVYSIXTIES_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

/**
 * Groovy Sixties Game Definition
 */
export const GROOVYSIXTIES_GAME: NetEntGameDef = {
    id: 'groovysixties',
    name: 'Groovy Sixties',
    reels: 5,
    rows: 4,

    // 40 Paylines for 5x4 (1-indexed for NetEnt adapter)
    paylines: [
        [2, 2, 2, 2, 2], // 1
        [3, 3, 3, 3, 3], // 2
        [1, 1, 1, 1, 1], // 3
        [4, 4, 4, 4, 4], // 4
        [2, 3, 4, 3, 2], // 5
        [3, 2, 1, 2, 3], // 6
        [1, 1, 2, 3, 4], // 7
        [4, 4, 3, 2, 1], // 8
        [2, 1, 1, 1, 2], // 9
        [3, 4, 4, 4, 3], // 10
        [1, 2, 3, 4, 4], // 11
        [4, 3, 2, 1, 1], // 12
        [2, 1, 2, 3, 2], // 13
        [3, 4, 3, 2, 3], // 14
        [1, 2, 1, 2, 1], // 15
        [4, 3, 4, 3, 4], // 16
        [2, 3, 2, 1, 2], // 17
        [3, 2, 3, 4, 3], // 18
        [1, 2, 2, 2, 1], // 19
        [4, 3, 3, 3, 4], // 20
        [2, 2, 3, 4, 4], // 21
        [3, 3, 2, 1, 1], // 22
        [2, 2, 1, 2, 2], // 23
        [3, 3, 4, 3, 3], // 24
        [2, 3, 3, 3, 4], // 25
        [3, 2, 2, 2, 1], // 26
        [1, 1, 2, 1, 1], // 27
        [4, 4, 3, 4, 4], // 28
        [1, 2, 3, 3, 4], // 29
        [4, 3, 2, 2, 1], // 30
        [1, 1, 1, 2, 3], // 31
        [4, 4, 4, 3, 2], // 32
        [2, 1, 1, 2, 3], // 33
        [3, 4, 4, 3, 2], // 34
        [1, 2, 2, 3, 4], // 35
        [4, 3, 3, 2, 1], // 36
        [2, 1, 2, 3, 4], // 37
        [3, 4, 3, 2, 1], // 38
        [1, 2, 3, 4, 3], // 39
        [4, 3, 2, 1, 2], // 40
    ],

    // Wild symbol in Groovy Sixties has 1x multiplier (standard)
    wildMultiplier: 1,

    // Symbol definitions with paytables
    symbols: [
        {
            id: GROOVYSIXTIES_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 3: 50, 4: 200, 5: 1000 },
            isWild: true,
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 3: 2, 4: 2, 5: 2 }, // Pays 2x total bet for 3+ scatters
            isScatter: true,
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.CAR,
            name: 'CAR',
            pays: { 3: 25, 4: 100, 5: 400 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.TV,
            name: 'TV',
            pays: { 3: 25, 4: 100, 5: 400 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.RECORDER,
            name: 'RECORDER',
            pays: { 3: 20, 4: 75, 5: 250 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.PROJECTOR,
            name: 'PROJECTOR',
            pays: { 3: 20, 4: 75, 5: 250 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.BOOTS,
            name: 'BOOTS',
            pays: { 3: 5, 4: 50, 5: 150 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.LAVALAMP, // "Column" in source
            name: 'LAVALAMP',
            pays: { 3: 5, 4: 50, 5: 150 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 5, 4: 20, 5: 100 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 20, 5: 100 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 20, 5: 100 },
        },
        {
            id: GROOVYSIXTIES_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 20, 5: 100 },
        },
    ],

    features: {
        freeSpinsMultiplier: 2, // All wins doubled during free spins
        scatterPays: true,
    },

    // Reel strips for various RTP levels
    reelStrips: {
        // ~95.5% RTP
        95.524304: [
            [1, 1, 1, 1, 5, 8, 11, 4, 6, 12, 11, 9, 10, 3, 12, 7, 10, 9, 4, 6, 10, 12, 3, 7, 9, 12, 6, 10, 8, 4, 11, 10, 9, 7, 5, 3, 10, 11, 12, 5, 9, 8, 6, 5, 3, 11, 7, 8, 12, 4, 11, 9],
            [1, 1, 1, 1, 6, 7, 2, 3, 12, 11, 2, 3, 5, 12, 6, 2, 9, 8, 3, 12, 9, 7, 10, 5, 8, 3, 10, 11, 4, 6, 9, 11, 10, 6, 12, 4, 10, 5, 12, 7, 10, 11, 8, 4, 9, 10, 11, 12, 7, 5, 9, 11, 4, 8],
            [1, 1, 1, 1, 3, 8, 5, 6, 12, 9, 11, 10, 7, 6, 12, 2, 10, 11, 7, 9, 3, 10, 11, 9, 7, 8, 4, 11, 12, 5, 6, 2, 4, 8, 11, 10, 2, 5, 3, 9, 10, 12, 2, 11, 6, 12, 4, 7, 8, 5, 4, 3, 10, 12, 9],
            [1, 1, 1, 1, 12, 9, 2, 8, 4, 6, 12, 8, 7, 6, 11, 3, 9, 7, 10, 2, 12, 4, 9, 10, 12, 11, 6, 10, 8, 7, 9, 3, 10, 5, 8, 11, 4, 7, 10, 3, 5, 4, 11, 12, 10, 5, 2, 12, 6, 11, 9, 3, 5, 11],
            [1, 1, 1, 1, 9, 8, 6, 12, 10, 5, 8, 9, 11, 5, 7, 9, 10, 3, 6, 12, 10, 5, 6, 7, 3, 12, 11, 9, 4, 3, 11, 10, 9, 12, 6, 11, 10, 12, 8, 11, 7, 10, 4, 5, 3, 9, 4, 8, 7, 11, 4, 12],
        ],

        // ~96.2% RTP
        96.248956: [
            [1, 1, 1, 1, 5, 8, 11, 4, 6, 12, 11, 9, 10, 3, 12, 7, 10, 9, 4, 6, 10, 12, 3, 7, 9, 12, 6, 10, 8, 4, 11, 10, 9, 7, 5, 3, 10, 11, 12, 5, 9, 8, 6, 5, 3, 11, 7, 8, 12, 4, 11, 9],
            [1, 1, 1, 1, 10, 6, 4, 12, 9, 2, 5, 8, 12, 7, 10, 9, 11, 5, 3, 10, 12, 11, 9, 3, 10, 6, 8, 4, 2, 12, 8, 7, 11, 5, 10, 2, 6, 9, 3, 11, 4, 12, 7, 9, 11, 12, 7, 8, 11, 4, 6, 5, 3],
            [1, 1, 1, 1, 11, 2, 8, 12, 4, 6, 3, 5, 9, 10, 7, 2, 4, 10, 12, 11, 9, 10, 5, 11, 2, 8, 5, 9, 11, 6, 12, 10, 3, 9, 11, 2, 3, 7, 9, 12, 6, 7, 4, 8, 3, 9, 7, 12, 8, 6, 10, 11, 5, 12, 4, 10],
            [1, 1, 1, 1, 8, 11, 12, 2, 8, 10, 11, 7, 3, 6, 5, 9, 12, 7, 4, 10, 11, 6, 12, 5, 11, 4, 9, 3, 7, 10, 12, 8, 2, 10, 9, 8, 12, 5, 6, 4, 10, 3, 11, 12, 9, 5, 11, 2, 6, 7, 3, 4, 9],
            [1, 1, 1, 1, 9, 8, 6, 12, 10, 5, 8, 9, 11, 5, 7, 9, 10, 3, 6, 12, 10, 5, 6, 7, 3, 12, 11, 9, 4, 3, 11, 10, 9, 12, 6, 11, 10, 12, 8, 11, 7, 10, 4, 5, 3, 9, 4, 8, 7, 11, 4, 12],
        ],

        // ~97.6% RTP
        97.561265: [
            [1, 1, 1, 1, 5, 8, 11, 4, 6, 12, 11, 9, 10, 3, 12, 7, 10, 9, 4, 6, 10, 12, 3, 7, 9, 12, 6, 10, 8, 4, 11, 10, 9, 7, 5, 3, 10, 11, 12, 5, 9, 8, 6, 5, 3, 11, 7, 8, 12, 4, 11, 9],
            [1, 1, 1, 1, 10, 6, 4, 12, 9, 2, 5, 8, 12, 7, 10, 9, 11, 5, 3, 10, 12, 11, 9, 3, 10, 6, 8, 4, 2, 12, 8, 7, 11, 5, 10, 2, 6, 9, 3, 11, 4, 12, 7, 9, 11, 12, 7, 8, 11, 4, 6, 5, 3],
            [1, 1, 1, 1, 3, 8, 5, 6, 12, 9, 11, 10, 7, 6, 12, 2, 10, 11, 7, 9, 3, 10, 11, 9, 7, 8, 4, 11, 12, 5, 6, 2, 4, 8, 11, 10, 2, 5, 3, 9, 10, 12, 2, 11, 6, 12, 4, 7, 8, 5, 4, 3, 10, 12, 9],
            [1, 1, 1, 1, 8, 11, 12, 2, 8, 10, 11, 7, 3, 6, 5, 9, 12, 7, 4, 10, 11, 6, 12, 5, 11, 4, 9, 3, 7, 10, 12, 8, 2, 10, 9, 8, 12, 5, 6, 4, 10, 3, 11, 12, 9, 5, 11, 2, 6, 7, 3, 4, 9],
            [1, 1, 1, 1, 9, 8, 6, 12, 10, 5, 8, 9, 11, 5, 7, 9, 10, 3, 6, 12, 10, 5, 6, 7, 3, 12, 11, 9, 4, 3, 11, 10, 9, 12, 6, 11, 10, 12, 8, 11, 7, 10, 4, 5, 3, 9, 4, 8, 7, 11, 4, 12],
        ],
    },
};

// Export symbol names for convenience
export const GROOVYSIXTIES_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'SCATTER',
    3: 'CAR',
    4: 'TV',
    5: 'RECORDER',
    6: 'PROJECTOR',
    7: 'BOOTS',
    8: 'LAVALAMP',
    9: 'ACE',
    10: 'KING',
    11: 'QUEEN',
    12: 'JACK',
};
