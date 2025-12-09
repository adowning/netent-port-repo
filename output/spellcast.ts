/**
 * Spellcast Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/spellcast
 */

import type { NetEntGameDef } from '../adapters/netent';

// 1. SYMBOL IDS
export const SPELLCAST_SYMBOLS = {
    WILD: 1,
    SCATTER: 2,
    CASTLE: 3,
    BREW: 4,
    POTION: 5,
    BOOK: 6,
    WAND: 7,
    ACE: 8,
    KING: 9,
    QUEEN: 10,
    JACK: 11,
    TEN: 12,
    NINE: 13,
} as const;

// 2. FRUIT/SPECIAL SYMBOLS
export const SPELLCAST_FRUIT_SYMBOLS = [];

// 3. FREE SPINS TABLES
export const SPELLCAST_FREESPINS_REG: Record<number, Record<number, number>> = {
    [SPELLCAST_SYMBOLS.SCATTER]: { 3: 15, 4: 15, 5: 15 },
};

export const SPELLCAST_FREESPINS_BON: Record<number, Record<number, number>> = {
    [SPELLCAST_SYMBOLS.SCATTER]: { 3: 15, 4: 15, 5: 15 },
};

// 4. FREE SPINS CALCULATOR FUNCTION
export function calculateFreeSpins(symbolId: number, matchCount: number, isBonusMode: boolean): number {
    const table = isBonusMode ? SPELLCAST_FREESPINS_BON : SPELLCAST_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

// 5. GAME DEFINITION
export const SPELLCAST_GAME: NetEntGameDef = {
    id: 'spellcast',
    name: 'Spellcast',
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
    wildMultiplier: 2,
    symbols: [
        {
            id: SPELLCAST_SYMBOLS.WILD,
            name: 'WILD',
            pays: { 2: 10, 3: 250, 4: 2500, 5: 10000 },
            isWild: true,
        },
        {
            id: SPELLCAST_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 5, 4: 25, 5: 500 },
            isScatter: true,
        },
        {
            id: SPELLCAST_SYMBOLS.CASTLE,
            name: 'CASTLE',
            pays: { 2: 3, 3: 25, 4: 100, 5: 750 },
        },
        {
            id: SPELLCAST_SYMBOLS.BREW,
            name: 'BREW',
            pays: { 2: 2, 3: 25, 4: 100, 5: 500 },
        },
        {
            id: SPELLCAST_SYMBOLS.POTION,
            name: 'POTION',
            pays: { 3: 15, 4: 100, 5: 500 },
        },
        {
            id: SPELLCAST_SYMBOLS.BOOK,
            name: 'BOOK',
            pays: { 3: 10, 4: 75, 5: 250 },
        },
        {
            id: SPELLCAST_SYMBOLS.WAND,
            name: 'WAND',
            pays: { 3: 10, 4: 75, 5: 250 },
        },
        {
            id: SPELLCAST_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 10, 4: 50, 5: 200 },
        },
        {
            id: SPELLCAST_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 5, 4: 50, 5: 150 },
        },
        {
            id: SPELLCAST_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 25, 5: 125 },
        },
        {
            id: SPELLCAST_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 25, 5: 125 },
        },
        {
            id: SPELLCAST_SYMBOLS.TEN,
            name: 'TEN',
            pays: { 3: 5, 4: 25, 5: 125 },
        },
        {
            id: SPELLCAST_SYMBOLS.NINE,
            name: 'NINE',
            pays: { 2: 2, 3: 5, 4: 25, 5: 100 },
        },
    ],
    features: {
        freeSpinsMultiplier: 3,
        scatterPays: true,
    },
    reelStrips: {
        // 84.004785
        84.004785: [
            [5, 7, 2, 9, 11, 12, 7, 13, 11, 10, 13, 6, 12, 9, 10, 8, 13, 11, 9, 7, 10, 1, 12, 8, 4, 12, 3, 8, 13, 6, 5, 3, 4, 11, 6],
            [11, 4, 8, 7, 4, 6, 7, 10, 12, 13, 9, 5, 12, 3, 8, 13, 11, 7, 12, 2, 3, 13, 11, 12, 6, 1, 9, 10, 8, 13, 5, 11, 6, 9, 10],
            [11, 9, 3, 10, 2, 7, 11, 1, 5, 7, 9, 12, 4, 11, 6, 13, 12, 11, 13, 5, 4, 8, 10, 6, 7, 9, 13, 8, 3, 12, 13, 6, 12, 10, 8],
            [10, 11, 13, 7, 12, 6, 8, 1, 11, 6, 5, 7, 9, 13, 8, 12, 7, 11, 4, 13, 10, 12, 3, 5, 11, 6, 13, 8, 4, 12, 9, 2, 10, 9, 3],
            [11, 13, 7, 11, 8, 6, 13, 3, 10, 4, 12, 9, 8, 13, 5, 10, 2, 7, 9, 13, 11, 12, 8, 6, 10, 7, 5, 6, 11, 4, 12, 9, 1, 12, 3],
        ],
        // 95.987680
        95.987680: [
            [11, 9, 1, 4, 11, 9, 12, 4, 8, 7, 6, 3, 10, 13, 11, 12, 13, 8, 10, 9, 12, 7, 6, 8, 10, 13, 2, 5, 13, 3, 12, 5, 7],
            [9, 4, 1, 6, 5, 11, 12, 3, 9, 7, 6, 8, 10, 4, 8, 3, 2, 8, 12, 13, 7, 10, 13, 9, 11, 13, 5, 10, 13, 12, 11, 7, 12],
            [6, 9, 8, 5, 6, 7, 11, 13, 3, 8, 7, 12, 10, 13, 7, 9, 12, 3, 5, 8, 13, 2, 9, 4, 11, 10, 1, 4, 12, 13, 11, 10, 12],
            [4, 9, 13, 8, 9, 13, 8, 2, 12, 3, 13, 6, 5, 12, 11, 3, 10, 7, 11, 12, 13, 7, 10, 12, 7, 1, 9, 10, 4, 11, 5, 6, 8],
            [6, 10, 13, 5, 12, 4, 11, 12, 9, 13, 5, 10, 7, 8, 12, 13, 10, 3, 13, 6, 8, 9, 11, 4, 2, 7, 3, 8, 11, 12, 9, 1, 7],
        ],
        // 97.199002
        97.199002: [
            [10, 3, 4, 7, 6, 12, 9, 2, 11, 4, 6, 12, 13, 10, 9, 8, 11, 13, 7, 8, 3, 5, 6, 1, 9, 5, 11, 10, 12, 13, 8, 4, 7, 3, 5],
            [10, 7, 5, 3, 4, 2, 11, 7, 4, 3, 5, 8, 13, 9, 8, 10, 13, 12, 6, 5, 10, 11, 12, 7, 13, 3, 6, 11, 8, 12, 9, 1, 4, 6, 9],
            [7, 5, 8, 13, 6, 4, 3, 7, 11, 5, 8, 9, 4, 13, 10, 11, 1, 6, 12, 4, 2, 9, 8, 11, 10, 7, 12, 10, 9, 5, 13, 3, 12, 6, 3],
            [5, 8, 3, 2, 10, 9, 1, 6, 9, 5, 10, 9, 4, 3, 13, 12, 7, 11, 12, 5, 6, 4, 8, 11, 6, 7, 13, 10, 8, 13, 11, 4, 13, 7, 12],
            [8, 5, 10, 13, 11, 9, 1, 7, 12, 13, 4, 6, 7, 3, 8, 6, 5, 8, 9, 10, 4, 13, 5, 9, 4, 2, 12, 10, 7, 11, 6, 3, 11, 12, 3],
        ],
        // 98.265423
        98.265423: [
            [10, 3, 4, 7, 6, 12, 9, 2, 11, 4, 6, 12, 13, 10, 9, 8, 11, 13, 7, 8, 3, 5, 6, 1, 9, 5, 11, 10, 12, 13, 8, 4, 7, 3, 5],
            [10, 7, 5, 3, 4, 2, 11, 7, 4, 3, 5, 8, 13, 9, 8, 10, 13, 12, 6, 5, 10, 11, 12, 7, 13, 3, 6, 11, 8, 12, 9, 1, 4, 6, 9],
            [7, 5, 8, 13, 6, 4, 3, 7, 11, 5, 8, 9, 4, 13, 10, 11, 1, 6, 12, 4, 2, 9, 8, 11, 10, 7, 12, 10, 9, 5, 13, 3, 12, 6, 3],
            [3, 7, 6, 11, 12, 10, 13, 5, 8, 13, 3, 9, 10, 7, 4, 12, 9, 10, 8, 12, 3, 11, 2, 4, 13, 9, 5, 11, 6, 8, 4, 6, 5, 7, 1],
            [8, 5, 10, 13, 11, 9, 1, 7, 12, 13, 4, 6, 7, 3, 8, 6, 5, 8, 9, 10, 4, 13, 5, 9, 4, 2, 12, 10, 7, 11, 6, 3, 11, 12, 3],
        ],
    },
};

// 6. SYMBOL NAMES LOOKUP
export const SPELLCAST_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'SCATTER',
    3: 'CASTLE',
    4: 'BREW',
    5: 'POTION',
    6: 'BOOK',
    7: 'WAND',
    8: 'ACE',
    9: 'KING',
    10: 'QUEEN',
    11: 'JACK',
    12: 'TEN',
    13: 'NINE',
};
