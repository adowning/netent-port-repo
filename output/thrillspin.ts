/**
 * Thrill Spin Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/thrillspin
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const THRILLSPIN_SYMBOLS = {
    WILD: 1,
    SCATTER: 2,
    HOUSE: 3,
    BIGWHEEL: 4,
    CAROUSEL: 5,
    PEPSI: 6,
    ICECREAM: 7,
    ACE: 8,
    KING: 9,
    QUEEN: 10,
    JACK: 11,
    TEN: 12,
    NINE: 13,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 * Thrill Spin awards free spins via Scatters, not line wins.
 */
export const THRILLSPIN_FREESPINS_REG: Record<number, Record<number, number>> = {};

/**
 * Free spins awarded by match count during BONUS (free spins) game
 */
export const THRILLSPIN_FREESPINS_BON: Record<number, Record<number, number>> = {};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    // Free spins in Thrill Spin are awarded by Scatters, which is handled via symbol definition
    return 0;
}

/**
 * Thrill Spin Game Definition
 */
export const THRILLSPIN_GAME: NetEntGameDef = {
    id: 'thrillspin',
    name: 'Thrill Spin',
    reels: 5,
    rows: 3,

    // 15 paylines (Standard NetEnt 5x3 subset)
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

    // Wild symbol has 2x multiplier on all wins
    wildMultiplier: 2,

    features: {
        freeSpinsMultiplier: 3, // All wins tripled during free spins
        scatterPays: true,
    },

    // Symbol definitions with paytables
    symbols: [
        {
            id: THRILLSPIN_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 2: 10, 3: 250, 4: 2500, 5: 10000 },
            isWild: true,
        },
        {
            id: THRILLSPIN_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 5, 4: 25, 5: 500 },
            isScatter: true,
            freespins: { 3: 15, 4: 15, 5: 15 },
        },
        {
            id: THRILLSPIN_SYMBOLS.HOUSE,
            name: 'HOUSE',
            pays: { 2: 3, 3: 25, 4: 100, 5: 1000 },
        },
        {
            id: THRILLSPIN_SYMBOLS.BIGWHEEL,
            name: 'BIGWHEEL',
            pays: { 2: 2, 3: 25, 4: 100, 5: 750 },
        },
        {
            id: THRILLSPIN_SYMBOLS.CAROUSEL,
            name: 'CAROUSEL',
            pays: { 3: 15, 4: 100, 5: 500 },
        },
        {
            id: THRILLSPIN_SYMBOLS.PEPSI,
            name: 'PEPSI',
            pays: { 3: 10, 4: 75, 5: 250 },
        },
        {
            id: THRILLSPIN_SYMBOLS.ICECREAM,
            name: 'ICECREAM',
            pays: { 3: 10, 4: 50, 5: 250 },
        },
        {
            id: THRILLSPIN_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 10, 4: 50, 5: 150 },
        },
        {
            id: THRILLSPIN_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 50, 5: 150 },
        },
        {
            id: THRILLSPIN_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 25, 5: 100 },
        },
        {
            id: THRILLSPIN_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 25, 5: 100 },
        },
        {
            id: THRILLSPIN_SYMBOLS.TEN,
            name: 'TEN',
            pays: { 3: 5, 4: 25, 5: 100 },
        },
        {
            id: THRILLSPIN_SYMBOLS.NINE,
            name: 'NINE',
            pays: { 2: 2, 3: 5, 4: 25, 5: 100 },
        },
    ],

    // Reel strips for various RTP levels
    reelStrips: {
        // ~95.1% RTP
        95.127304: [
            [13, 4, 5, 10, 12, 1, 11, 6, 7, 8, 11, 3, 4, 9, 8, 5, 9, 10, 12, 8, 6, 5, 11, 4, 7, 12, 10, 13, 6, 3, 13, 9, 7, 3, 2],
            [5, 8, 13, 12, 7, 13, 10, 2, 4, 3, 1, 6, 7, 3, 6, 11, 5, 9, 12, 8, 11, 9, 5, 6, 13, 9, 7, 4, 12, 10, 8, 4, 11, 3, 10],
            [5, 3, 6, 11, 8, 9, 4, 7, 9, 2, 13, 10, 6, 1, 11, 9, 7, 8, 13, 7, 12, 8, 5, 13, 3, 4, 5, 10, 11, 13, 12, 10, 4, 6, 12],
            [13, 9, 8, 11, 12, 6, 9, 4, 5, 3, 12, 13, 7, 6, 10, 5, 7, 8, 13, 7, 11, 5, 10, 13, 9, 6, 4, 1, 10, 4, 8, 12, 2, 11, 3],
            [13, 6, 12, 4, 10, 8, 2, 7, 13, 11, 4, 9, 6, 12, 11, 8, 13, 5, 6, 4, 7, 1, 10, 9, 3, 7, 10, 3, 8, 12, 5, 13, 9, 11, 5],
        ],

        // ~97.2% RTP
        97.160658: [
            [13, 4, 5, 10, 12, 1, 11, 6, 7, 8, 11, 3, 4, 9, 8, 5, 9, 10, 12, 8, 6, 5, 11, 4, 7, 12, 10, 13, 6, 3, 13, 9, 7, 3, 2],
            [5, 8, 13, 12, 7, 13, 10, 2, 4, 3, 1, 6, 7, 3, 6, 11, 5, 9, 12, 8, 11, 9, 5, 6, 13, 9, 7, 4, 12, 10, 8, 4, 11, 3, 10],
            [13, 11, 8, 12, 2, 5, 11, 7, 9, 1, 10, 6, 13, 7, 8, 9, 4, 5, 12, 3, 6, 5, 10, 4, 3, 12, 11, 7, 9, 13, 3, 6, 4, 10, 8],
            [13, 9, 8, 11, 12, 6, 9, 4, 5, 3, 12, 13, 7, 6, 10, 5, 7, 8, 13, 7, 11, 5, 10, 13, 9, 6, 4, 1, 10, 4, 8, 12, 2, 11, 3],
            [13, 6, 12, 4, 10, 8, 2, 7, 13, 11, 4, 9, 6, 12, 11, 8, 13, 5, 6, 4, 7, 1, 10, 9, 3, 7, 10, 3, 8, 12, 5, 13, 9, 11, 5],
        ],

        // ~98.3% RTP
        98.250001: [
            [13, 4, 5, 10, 12, 1, 11, 6, 7, 8, 11, 3, 4, 9, 8, 5, 9, 10, 12, 8, 6, 5, 11, 4, 7, 12, 10, 13, 6, 3, 13, 9, 7, 3, 2],
            [5, 8, 13, 12, 7, 13, 10, 2, 4, 3, 1, 6, 7, 3, 6, 11, 5, 9, 12, 8, 11, 9, 5, 6, 13, 9, 7, 4, 12, 10, 8, 4, 11, 3, 10],
            [13, 11, 8, 12, 2, 5, 11, 7, 9, 1, 10, 6, 13, 7, 8, 9, 4, 5, 12, 3, 6, 5, 10, 4, 3, 12, 11, 7, 9, 13, 3, 6, 4, 10, 8],
            [11, 9, 4, 5, 8, 4, 6, 13, 7, 5, 1, 10, 8, 12, 5, 10, 13, 6, 2, 13, 12, 11, 10, 3, 11, 7, 9, 3, 8, 4, 7, 12, 9, 3, 6],
            [13, 6, 12, 4, 10, 8, 2, 7, 13, 11, 4, 9, 6, 12, 11, 8, 13, 5, 6, 4, 7, 1, 10, 9, 3, 7, 10, 3, 8, 12, 5, 13, 9, 11, 5],
        ],

        // ~94.1% RTP
        94.086102: [
            [13, 11, 6, 8, 7, 4, 10, 12, 9, 13, 7, 8, 10, 1, 5, 6, 3, 13, 8, 7, 10, 11, 9, 4, 12, 9, 5, 13, 3, 2, 12, 4, 11, 6, 5],
            [5, 8, 13, 12, 7, 13, 10, 2, 4, 3, 1, 6, 7, 3, 6, 11, 5, 9, 12, 8, 11, 9, 5, 6, 13, 9, 7, 4, 12, 10, 8, 4, 11, 3, 10],
            [5, 3, 6, 11, 8, 9, 4, 7, 9, 2, 13, 10, 6, 1, 11, 9, 7, 8, 13, 7, 12, 8, 5, 13, 3, 4, 5, 10, 11, 13, 12, 10, 4, 6, 12],
            [11, 9, 4, 5, 8, 4, 6, 13, 7, 5, 1, 10, 8, 12, 5, 10, 13, 6, 2, 13, 12, 11, 10, 3, 11, 7, 9, 3, 8, 4, 7, 12, 9, 3, 6],
            [13, 10, 2, 5, 9, 12, 8, 11, 12, 8, 3, 10, 4, 7, 9, 4, 7, 10, 4, 12, 1, 9, 6, 13, 3, 6, 5, 7, 8, 11, 13, 6, 11, 5, 3],
        ],
    },
};

export const THRILLSPIN_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'SCATTER',
    3: 'HOUSE',
    4: 'BIGWHEEL',
    5: 'CAROUSEL',
    6: 'PEPSI',
    7: 'ICECREAM',
    8: 'ACE',
    9: 'KING',
    10: 'QUEEN',
    11: 'JACK',
    12: 'TEN',
    13: 'NINE',
};
