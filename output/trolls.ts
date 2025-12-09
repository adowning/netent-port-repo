/**
 * Trolls Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/trolls
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const TROLLS_SYMBOLS = {
    TROLL1: 1,
    TROLL2: 2,
    TROLL3: 3,
    TROLL4: 4,
    TROLL5: 5,
    TROLL6: 6,
    ACE: 7,
    KING: 8,
    QUEEN: 9,
    JACK: 10,
    TEN: 11,
    WILD: 12,
    GOLDEN: 13,
    SCATTER: 14,
} as const;

/**
 * Free spins awarded by match count during REGULAR game
 * Trolls awards free spins via Scatters.
 */
export const TROLLS_FREESPINS_REG: Record<number, Record<number, number>> = {};

/**
 * Free spins awarded by match count during BONUS (free spins) game
 */
export const TROLLS_FREESPINS_BON: Record<number, Record<number, number>> = {};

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
 * Trolls Game Definition
 */
export const TROLLS_GAME: NetEntGameDef = {
    id: 'trolls',
    name: 'Trolls',
    reels: 5,
    rows: 3,

    // 20 paylines (Standard NetEnt 5x3 subset)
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
    ],

    // Wild symbol has 2x multiplier (Regular Wild).
    // Note: Golden Wild (Symbol 13) has 4x multiplier in original game,
    // which requires special handling beyond standard wildMultiplier property.
    wildMultiplier: 2,

    features: {
        freeSpinsMultiplier: 3, // All wins tripled during free spins
        scatterPays: true,
    },

    // Symbol definitions with paytables
    symbols: [
        {
            id: TROLLS_SYMBOLS.TROLL1,
            name: 'TROLL1',
            pays: { 2: 3, 3: 25, 4: 100, 5: 750 },
        },
        {
            id: TROLLS_SYMBOLS.TROLL2,
            name: 'TROLL2',
            pays: { 3: 25, 4: 100, 5: 500 },
        },
        {
            id: TROLLS_SYMBOLS.TROLL3,
            name: 'TROLL3',
            pays: { 3: 15, 4: 100, 5: 500 },
        },
        {
            id: TROLLS_SYMBOLS.TROLL4,
            name: 'TROLL4',
            pays: { 3: 10, 4: 75, 5: 250 },
        },
        {
            id: TROLLS_SYMBOLS.TROLL5,
            name: 'TROLL5',
            pays: { 3: 10, 4: 75, 5: 250 },
        },
        {
            id: TROLLS_SYMBOLS.TROLL6,
            name: 'TROLL6',
            pays: { 3: 10, 4: 50, 5: 200 },
        },
        {
            id: TROLLS_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 5, 4: 50, 5: 150 },
        },
        {
            id: TROLLS_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 25, 5: 125 },
        },
        {
            id: TROLLS_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 25, 5: 125 },
        },
        {
            id: TROLLS_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 25, 5: 125 },
        },
        {
            id: TROLLS_SYMBOLS.TEN,
            name: 'TEN',
            pays: { 2: 2, 3: 5, 4: 25, 5: 100 },
        },
        {
            id: TROLLS_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 2: 10, 3: 250, 4: 2500, 5: 10000 },
            isWild: true,
        },
        {
            id: TROLLS_SYMBOLS.GOLDEN,
            name: 'GOLDEN',
            // Golden Wild doesn't have its own paytable in _rule.go (LinePay[13] is empty),
            // but it substitutes for symbols. In original Go code it uses WILD pays if pure wild line.
            // For now, we define it as Wild without direct pays, or reuse WILD pays?
            // Go code: "payw = LinePay[wild1-1][numw-1]" if wild line.
            // So if Golden Wild forms a line, it pays as Regular Wild.
            pays: { 2: 10, 3: 250, 4: 2500, 5: 10000 },
            isWild: true,
        },
        {
            id: TROLLS_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 5, 4: 25, 5: 500 },
            isScatter: true,
            freespins: { 3: 10, 4: 20, 5: 30 },
        },
    ],

    // Reel strips for various RTP levels
    reelStrips: {
        // ~91.9% RTP
        91.925079: [
            [4, 7, 5, 11, 6, 10, 11, 4, 7, 9, 3, 5, 11, 9, 2, 10, 7, 1, 8, 7, 5, 2, 8, 10, 3, 8, 4, 14, 9, 1, 6, 9, 12, 11, 6, 8, 10],
            [4, 5, 10, 1, 7, 5, 2, 10, 14, 3, 8, 11, 7, 9, 8, 3, 11, 6, 10, 4, 9, 11, 12, 8, 9, 7, 2, 11, 4, 9, 6, 5, 1, 10, 7, 8, 6],
            [7, 8, 5, 6, 8, 1, 9, 3, 14, 4, 11, 3, 13, 5, 11, 6, 2, 7, 10, 8, 9, 7, 10, 11, 4, 5, 1, 9, 10, 12, 2, 7, 4, 6, 11, 10, 8, 9],
            [1, 9, 8, 2, 5, 7, 10, 6, 7, 3, 11, 6, 10, 4, 11, 2, 9, 10, 8, 1, 9, 7, 5, 4, 8, 9, 14, 7, 11, 4, 10, 8, 3, 6, 5, 12, 11],
            [7, 11, 2, 8, 9, 3, 10, 6, 14, 2, 9, 4, 12, 3, 6, 7, 9, 1, 5, 11, 9, 5, 7, 11, 10, 8, 4, 7, 8, 10, 11, 1, 10, 5, 4, 6, 8],
        ],

        // ~93.9% RTP
        93.903358: [
            [2, 11, 5, 8, 3, 11, 4, 7, 1, 6, 10, 8, 6, 3, 9, 11, 7, 10, 5, 8, 4, 7, 2, 12, 3, 11, 8, 9, 4, 5, 10, 1, 9, 14, 6, 10, 9],
            [1, 7, 3, 6, 9, 1, 7, 8, 11, 4, 6, 9, 10, 5, 3, 8, 9, 2, 14, 8, 5, 2, 10, 6, 8, 4, 11, 5, 4, 10, 12, 3, 11, 10, 7, 9, 11],
            [8, 1, 11, 10, 5, 4, 6, 10, 9, 4, 7, 13, 11, 6, 1, 10, 5, 3, 9, 7, 2, 10, 11, 9, 3, 8, 11, 2, 8, 14, 4, 7, 8, 12, 9, 5, 6, 3],
            [10, 11, 1, 7, 11, 12, 4, 5, 9, 7, 3, 8, 10, 4, 6, 11, 8, 10, 3, 5, 9, 1, 5, 11, 4, 8, 2, 14, 6, 10, 9, 8, 2, 9, 6, 3, 7],
            [10, 11, 4, 14, 9, 8, 6, 9, 1, 10, 5, 3, 7, 10, 2, 6, 5, 4, 6, 7, 11, 9, 1, 11, 8, 10, 2, 8, 5, 3, 7, 9, 11, 3, 8, 12, 4],
        ],

        // ~95.2% RTP
        95.183523: [
            [2, 11, 5, 8, 3, 11, 4, 7, 1, 6, 10, 8, 6, 3, 9, 11, 7, 10, 5, 8, 4, 7, 2, 12, 3, 11, 8, 9, 4, 5, 10, 1, 9, 14, 6, 10, 9],
            [9, 2, 7, 5, 12, 6, 7, 9, 11, 8, 6, 14, 11, 4, 5, 1, 10, 9, 11, 3, 7, 10, 3, 9, 10, 8, 2, 10, 4, 8, 6, 4, 8, 11, 5, 1],
            [12, 2, 6, 1, 10, 4, 13, 8, 10, 9, 3, 5, 11, 1, 9, 6, 11, 4, 5, 11, 8, 7, 2, 6, 7, 8, 5, 10, 9, 4, 11, 10, 3, 14, 9, 8, 7],
            [6, 5, 14, 9, 3, 7, 11, 4, 8, 2, 7, 4, 8, 2, 9, 8, 5, 4, 6, 9, 1, 10, 9, 11, 6, 7, 5, 10, 11, 1, 10, 12, 8, 3, 10, 11],
            [10, 11, 4, 14, 9, 8, 6, 9, 1, 10, 5, 3, 7, 10, 2, 6, 5, 4, 6, 7, 11, 9, 1, 11, 8, 10, 2, 8, 5, 3, 7, 9, 11, 3, 8, 12, 4],
        ],

        // ~96.6% RTP
        96.648500: [
            [11, 9, 3, 12, 2, 11, 4, 8, 2, 10, 5, 11, 10, 9, 8, 5, 6, 3, 9, 4, 7, 11, 10, 5, 6, 14, 9, 7, 1, 8, 7, 1, 6, 8, 10, 4],
            [9, 2, 7, 5, 12, 6, 7, 9, 11, 8, 6, 14, 11, 4, 5, 1, 10, 9, 11, 3, 7, 10, 3, 9, 10, 8, 2, 10, 4, 8, 6, 4, 8, 11, 5, 1],
            [12, 2, 6, 1, 10, 4, 13, 8, 10, 9, 3, 5, 11, 1, 9, 6, 11, 4, 5, 11, 8, 7, 2, 6, 7, 8, 5, 10, 9, 4, 11, 10, 3, 14, 9, 8, 7],
            [6, 5, 14, 9, 3, 7, 11, 4, 8, 2, 7, 4, 8, 2, 9, 8, 5, 4, 6, 9, 1, 10, 9, 11, 6, 7, 5, 10, 11, 1, 10, 12, 8, 3, 10, 11],
            [11, 5, 8, 1, 7, 10, 8, 11, 10, 9, 5, 14, 2, 7, 4, 9, 8, 10, 7, 4, 11, 3, 8, 6, 9, 10, 11, 4, 6, 9, 3, 6, 1, 5, 2, 12],
        ],
    },
};

export const TROLLS_SYMBOL_NAMES: Record<number, string> = {
    1: 'TROLL1',
    2: 'TROLL2',
    3: 'TROLL3',
    4: 'TROLL4',
    5: 'TROLL5',
    6: 'TROLL6',
    7: 'ACE',
    8: 'KING',
    9: 'QUEEN',
    10: 'JACK',
    11: 'TEN',
    12: 'WILD',
    13: 'GOLDEN',
    14: 'SCATTER',
};
