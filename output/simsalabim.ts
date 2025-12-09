/**
 * Simsalabim Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/simsalabim
 */

import type { NetEntGameDef } from '../adapters/netent';

// 1. SYMBOL IDS
export const SIMSALABIM_SYMBOLS = {
    HAT: 1,
    CHEST: 2,
    CELL: 3,
    CARDS: 4,
    ACE: 5,
    KING: 6,
    QUEEN: 7,
    JACK: 8,
    BONUS: 9,
    WILD: 10,
    SCATTER: 11,
} as const;

// 2. FRUIT/SPECIAL SYMBOLS
export const SIMSALABIM_FRUIT_SYMBOLS = [];

// 3. FREE SPINS TABLES
export const SIMSALABIM_FREESPINS_REG: Record<number, Record<number, number>> = {
    [SIMSALABIM_SYMBOLS.SCATTER]: { 3: 10, 4: 20, 5: 30 },
};

export const SIMSALABIM_FREESPINS_BON: Record<number, Record<number, number>> = {
    [SIMSALABIM_SYMBOLS.SCATTER]: { 3: 10, 4: 20, 5: 30 },
};

// 4. FREE SPINS CALCULATOR FUNCTION
export function calculateFreeSpins(symbolId: number, matchCount: number, isBonusMode: boolean): number {
    // Same table for both modes
    const table = SIMSALABIM_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

// 5. GAME DEFINITION
export const SIMSALABIM_GAME: NetEntGameDef = {
    id: 'simsalabim',
    name: 'Simsalabim',
    reels: 5,
    rows: 3,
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
    wildMultiplier: 1,
    symbols: [
        {
            id: SIMSALABIM_SYMBOLS.HAT,
            name: 'HAT',
            pays: { 3: 50, 4: 150, 5: 1000 },
        },
        {
            id: SIMSALABIM_SYMBOLS.CHEST,
            name: 'CHEST',
            pays: { 3: 25, 4: 100, 5: 500 },
        },
        {
            id: SIMSALABIM_SYMBOLS.CELL,
            name: 'CELL',
            pays: { 3: 15, 4: 75, 5: 300 },
        },
        {
            id: SIMSALABIM_SYMBOLS.CARDS,
            name: 'CARDS',
            pays: { 3: 10, 4: 50, 5: 200 },
        },
        {
            id: SIMSALABIM_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 5, 4: 50, 5: 150 },
        },
        {
            id: SIMSALABIM_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 25, 5: 100 },
        },
        {
            id: SIMSALABIM_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 25, 5: 100 },
        },
        {
            id: SIMSALABIM_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 25, 5: 100 },
        },
        {
            id: SIMSALABIM_SYMBOLS.BONUS,
            name: 'BONUS',
            pays: undefined, // Triggers Bonus Game
        },
        {
            id: SIMSALABIM_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 2: 5, 3: 200, 4: 2000, 5: 7500 },
            isWild: true,
        },
        {
            id: SIMSALABIM_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 4, 4: 25, 5: 200 },
            isScatter: true,
        },
    ],
    features: {
        freeSpinsMultiplier: 3,
        scatterPays: true,
    },
    reelStrips: {
        // 83.526782
        83.526782: [
            [8, 5, 6, 7, 2, 9, 5, 7, 6, 11, 2, 4, 5, 3, 1, 10, 4, 3, 8, 7, 6, 8, 5, 6, 4, 8, 3, 4, 7, 2, 8, 1, 6, 7],
            [2, 10, 3, 7, 4, 5, 7, 6, 5, 2, 8, 6, 7, 3, 1, 4, 7, 5, 3, 4, 8, 1, 7, 6, 8, 2, 11, 5, 6, 4, 8, 9, 6, 8],
            [7, 4, 1, 5, 7, 8, 9, 3, 4, 2, 7, 6, 5, 8, 7, 6, 4, 3, 2, 5, 6, 8, 2, 11, 8, 5, 3, 7, 1, 6, 10, 4, 8, 6],
            [6, 5, 3, 4, 11, 6, 7, 2, 5, 6, 2, 7, 8, 5, 3, 7, 8, 5, 6, 8, 4, 7, 1, 2, 6, 1, 9, 4, 8, 3, 7, 8, 10, 4],
            [11, 7, 4, 8, 3, 6, 7, 1, 8, 5, 2, 10, 5, 6, 4, 9, 2, 5, 4, 1, 8, 4, 3, 8, 5, 7, 6, 3, 7, 6, 2, 7, 8, 6],
        ],
        // 96.205685
        96.205685: [
            [7, 5, 6, 4, 8, 11, 3, 7, 1, 5, 2, 1, 5, 3, 6, 2, 4, 7, 8, 10, 6, 5, 3, 8, 2, 6, 9, 4, 2, 7, 8, 4, 3],
            [10, 8, 5, 1, 3, 9, 8, 3, 2, 5, 7, 2, 11, 4, 6, 8, 5, 1, 4, 2, 3, 4, 6, 7, 8, 6, 7, 4, 5, 3, 6, 2, 7],
            [8, 1, 3, 10, 4, 8, 1, 5, 3, 7, 2, 6, 7, 5, 6, 2, 4, 6, 7, 3, 4, 8, 5, 6, 3, 2, 9, 5, 8, 2, 7, 11, 4],
            [4, 5, 7, 6, 5, 2, 4, 8, 5, 4, 6, 3, 7, 8, 3, 9, 5, 8, 10, 6, 2, 7, 4, 1, 3, 6, 1, 2, 3, 7, 11, 8, 2],
            [8, 5, 9, 7, 2, 3, 5, 6, 3, 8, 5, 7, 11, 3, 5, 6, 8, 2, 7, 10, 6, 4, 7, 2, 6, 4, 1, 8, 4, 3, 2, 4, 1],
        ],
        // 97.168006
        97.168006: [
            [5, 3, 8, 6, 2, 5, 10, 4, 7, 5, 1, 7, 8, 1, 4, 8, 3, 2, 6, 4, 7, 5, 3, 4, 2, 3, 9, 2, 8, 6, 11, 1, 6, 7],
            [5, 7, 6, 3, 8, 4, 3, 5, 6, 4, 8, 1, 7, 8, 9, 2, 7, 11, 2, 4, 8, 10, 6, 3, 5, 4, 1, 5, 2, 3, 7, 6, 1, 2],
            [4, 9, 7, 8, 6, 5, 4, 2, 5, 6, 8, 1, 6, 3, 5, 2, 4, 7, 6, 8, 3, 10, 7, 4, 1, 5, 2, 11, 3, 8, 7],
            [5, 6, 2, 9, 4, 7, 3, 4, 6, 1, 5, 7, 3, 8, 6, 7, 8, 2, 5, 1, 6, 11, 5, 8, 3, 4, 7, 2, 10, 8, 4],
            [4, 6, 3, 8, 7, 1, 4, 7, 1, 2, 5, 6, 8, 4, 7, 2, 11, 5, 6, 2, 5, 7, 6, 3, 5, 10, 8, 3, 4, 9, 8],
        ],
        // 98.103229
        98.103229: [
            [7, 5, 6, 4, 8, 11, 3, 7, 1, 5, 2, 1, 5, 3, 6, 2, 4, 7, 8, 10, 6, 5, 3, 8, 2, 6, 9, 4, 2, 7, 8, 4, 3],
            [3, 6, 5, 8, 3, 5, 10, 7, 1, 4, 2, 9, 8, 3, 7, 2, 1, 6, 8, 4, 6, 5, 4, 11, 5, 7, 8, 6, 7, 2, 4],
            [4, 9, 7, 8, 6, 5, 4, 2, 5, 6, 8, 1, 6, 3, 5, 2, 4, 7, 6, 8, 3, 10, 7, 4, 1, 5, 2, 11, 3, 8, 7],
            [5, 6, 2, 9, 4, 7, 3, 4, 6, 1, 5, 7, 3, 8, 6, 7, 8, 2, 5, 1, 6, 11, 5, 8, 3, 4, 7, 2, 10, 8, 4],
            [4, 6, 3, 8, 7, 1, 4, 7, 1, 2, 5, 6, 8, 4, 7, 2, 11, 5, 6, 2, 5, 7, 6, 3, 5, 10, 8, 3, 4, 9, 8],
        ],
        // 104.936836
        104.936836: [
            [6, 5, 4, 1, 2, 8, 5, 6, 11, 7, 6, 3, 5, 8, 2, 7, 1, 8, 7, 9, 3, 7, 5, 2, 4, 10, 8, 6, 3, 1, 4],
            [7, 4, 1, 5, 2, 6, 3, 5, 7, 8, 6, 2, 10, 5, 3, 8, 7, 6, 4, 8, 3, 6, 5, 7, 9, 8, 1, 4, 11, 1, 2],
            [8, 4, 1, 6, 3, 11, 4, 6, 2, 8, 5, 7, 2, 3, 7, 6, 1, 5, 3, 7, 4, 5, 6, 1, 7, 8, 10, 2, 8, 5, 9],
            [7, 2, 10, 6, 2, 8, 6, 9, 8, 3, 5, 7, 1, 6, 3, 8, 7, 5, 6, 11, 1, 4, 8, 5, 4, 3, 5, 1, 7, 2, 4],
            [7, 10, 1, 3, 2, 6, 1, 5, 9, 3, 7, 11, 8, 5, 6, 8, 7, 6, 4, 8, 2, 7, 4, 1, 3, 4, 5, 8, 2, 6, 5],
        ],
    },
};

// 6. SYMBOL NAMES LOOKUP
export const SIMSALABIM_SYMBOL_NAMES: Record<number, string> = {
    1: 'HAT',
    2: 'CHEST',
    3: 'CELL',
    4: 'CARDS',
    5: 'ACE',
    6: 'KING',
    7: 'QUEEN',
    8: 'JACK',
    9: 'BONUS',
    10: 'WILD',
    11: 'SCATTER',
};
