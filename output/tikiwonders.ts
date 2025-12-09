/**
 * Tiki Wonders Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/tikiwonders
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const TIKIWONDERS_SYMBOLS = {
    WILD: 1,
    SCATTER: 2,
    DOLPHIN: 3,
    GUANA: 4,
    TURTLE: 5,
    PARROT: 6,
    ACE: 7,
    KING: 8,
    QUEEN: 9,
    JACK: 10,
    TEN: 11,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 * Tiki Wonders awards free spins via Scatters.
 */
export const TIKIWONDERS_FREESPINS_REG: Record<number, Record<number, number>> = {};

/**
 * Free spins awarded by match count during BONUS (free spins) game
 */
export const TIKIWONDERS_FREESPINS_BON: Record<number, Record<number, number>> = {};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    return 0;
}

/**
 * Tiki Wonders Game Definition
 */
export const TIKIWONDERS_GAME: NetEntGameDef = {
    id: 'tikiwonders',
    name: 'Tiki Wonders',
    reels: 5,
    rows: 3,

    // 30 paylines (Standard NetEnt 5x3)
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
        [1, 3, 2, 1, 3], // 26
        [3, 1, 2, 3, 1], // 27
        [2, 1, 3, 2, 3], // 28
        [1, 3, 2, 3, 2], // 29
        [3, 2, 1, 1, 2], // 30
    ],

    // Wild symbol substitutes but has no multiplier in Tiki Wonders (mw defaults to 1)
    wildMultiplier: 1,

    features: {
        freeSpinsMultiplier: 3, // All wins tripled during free spins
        scatterPays: true,
    },

    // Symbol definitions with paytables
    symbols: [
        {
            id: TIKIWONDERS_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 2: 5, 3: 200, 4: 2000, 5: 10000 },
            isWild: true,
        },
        {
            id: TIKIWONDERS_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 4, 4: 50, 5: 400 },
            isScatter: true,
            freespins: { 3: 10, 4: 20, 5: 30 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.DOLPHIN,
            name: 'DOLPHIN',
            pays: { 3: 50, 4: 125, 5: 1000 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.GUANA,
            name: 'GUANA',
            pays: { 3: 20, 4: 75, 5: 250 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.TURTLE,
            name: 'TURTLE',
            pays: { 3: 20, 4: 75, 5: 250 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.PARROT,
            name: 'PARROT',
            pays: { 3: 15, 4: 50, 5: 200 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 5, 4: 25, 5: 125 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 25, 5: 100 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 3, 4: 20, 5: 100 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 2, 4: 15, 5: 75 },
        },
        {
            id: TIKIWONDERS_SYMBOLS.TEN,
            name: 'TEN',
            pays: { 3: 2, 4: 15, 5: 75 },
        },
    ],

    // Reel strips for various RTP levels
    reelStrips: {
        // ~90.9% RTP
        90.939814: [
            [9, 11, 5, 10, 9, 1, 6, 3, 5, 4, 8, 7, 11, 2, 3, 8, 5, 10, 11, 7, 6, 10, 4, 7, 9, 6, 8, 4, 3],
            [6, 10, 3, 7, 11, 6, 7, 10, 11, 5, 2, 4, 10, 11, 9, 3, 1, 6, 8, 4, 9, 8, 5, 11, 9, 4, 5, 8, 3, 7],
            [6, 5, 8, 4, 7, 1, 10, 11, 5, 10, 9, 11, 7, 6, 3, 4, 8, 11, 9, 3, 4, 6, 7, 10, 8, 11, 5, 9, 3, 2],
            [8, 6, 3, 9, 11, 7, 6, 9, 11, 6, 4, 3, 9, 5, 10, 11, 7, 3, 1, 4, 5, 11, 8, 10, 2, 8, 10, 4, 5, 7],
            [10, 8, 4, 11, 2, 4, 3, 11, 7, 4, 10, 5, 9, 7, 6, 9, 5, 8, 10, 5, 1, 8, 6, 7, 3, 11, 9, 6, 3, 11],
        ],

        // ~93.3% RTP
        93.347122: [
            [11, 3, 7, 6, 1, 8, 7, 3, 11, 4, 9, 11, 5, 6, 10, 4, 8, 10, 9, 7, 10, 9, 8, 5, 3, 11, 2, 6, 4, 5],
            [6, 10, 3, 7, 11, 6, 7, 10, 11, 5, 2, 4, 10, 11, 9, 3, 1, 6, 8, 4, 9, 8, 5, 11, 9, 4, 5, 8, 3, 7],
            [2, 5, 10, 11, 4, 9, 7, 8, 6, 5, 11, 4, 3, 7, 9, 4, 10, 8, 6, 11, 3, 5, 1, 3, 6, 9, 7, 10, 8],
            [3, 11, 7, 2, 11, 4, 9, 5, 10, 7, 9, 8, 7, 6, 8, 3, 6, 4, 8, 1, 11, 10, 3, 5, 9, 6, 5, 10, 4],
            [4, 10, 6, 4, 5, 9, 8, 10, 1, 5, 10, 7, 11, 8, 9, 6, 11, 3, 8, 2, 7, 3, 9, 7, 4, 6, 3, 5, 11],
        ],

        // ~96.1% RTP
        96.072637: [
            [9, 11, 5, 10, 9, 1, 6, 3, 5, 4, 8, 7, 11, 2, 3, 8, 5, 10, 11, 7, 6, 10, 4, 7, 9, 6, 8, 4, 3],
            [5, 3, 9, 7, 10, 4, 11, 8, 10, 5, 3, 11, 1, 6, 8, 4, 6, 10, 11, 7, 4, 6, 9, 8, 3, 7, 5, 2, 9],
            [2, 5, 10, 11, 4, 9, 7, 8, 6, 5, 11, 4, 3, 7, 9, 4, 10, 8, 6, 11, 3, 5, 1, 3, 6, 9, 7, 10, 8],
            [8, 6, 3, 9, 11, 7, 6, 9, 11, 6, 4, 3, 9, 5, 10, 11, 7, 3, 1, 4, 5, 11, 8, 10, 2, 8, 10, 4, 5, 7],
            [10, 8, 4, 11, 2, 4, 3, 11, 7, 4, 10, 5, 9, 7, 6, 9, 5, 8, 10, 5, 1, 8, 6, 7, 3, 11, 9, 6, 3, 11],
        ],

        // ~98.8% RTP
        98.833928: [
            [9, 11, 5, 10, 9, 1, 6, 3, 5, 4, 8, 7, 11, 2, 3, 8, 5, 10, 11, 7, 6, 10, 4, 7, 9, 6, 8, 4, 3],
            [5, 3, 9, 7, 10, 4, 11, 8, 10, 5, 3, 11, 1, 6, 8, 4, 6, 10, 11, 7, 4, 6, 9, 8, 3, 7, 5, 2, 9],
            [2, 5, 10, 11, 4, 9, 7, 8, 6, 5, 11, 4, 3, 7, 9, 4, 10, 8, 6, 11, 3, 5, 1, 3, 6, 9, 7, 10, 8],
            [3, 11, 7, 2, 11, 4, 9, 5, 10, 7, 9, 8, 7, 6, 8, 3, 6, 4, 8, 1, 11, 10, 3, 5, 9, 6, 5, 10, 4],
            [4, 10, 6, 4, 5, 9, 8, 10, 1, 5, 10, 7, 11, 8, 9, 6, 11, 3, 8, 2, 7, 3, 9, 7, 4, 6, 3, 5, 11],
        ],
    },
};

export const TIKIWONDERS_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'SCATTER',
    3: 'DOLPHIN',
    4: 'GUANA',
    5: 'TURTLE',
    6: 'PARROT',
    7: 'ACE',
    8: 'KING',
    9: 'QUEEN',
    10: 'JACK',
    11: 'TEN',
};
