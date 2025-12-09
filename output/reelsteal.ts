/**
 * Reel Steal Game Definition
 *
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/reelsteal
 */

import type { NetEntGameDef } from '../adapters/netent';

// 1. SYMBOL IDS
export const REELSTEAL_SYMBOLS = {
    WILD: 1,
    SCATTER: 2,
    KILLER: 3,
    BABY: 4,
    BOSS: 5,
    DRIVER: 6,
    THUG: 7,
    SAFE: 8,
    CASE: 9,
    BAG: 10,
    PLAN: 11,
    GUN: 12,
} as const;

// 2. FRUIT/SPECIAL SYMBOLS
export const REELSTEAL_FRUIT_SYMBOLS = []; // No fruit symbols mechanic for free spins

// 3. FREE SPINS TABLES
export const REELSTEAL_FREESPINS_REG: Record<number, Record<number, number>> = {
    [REELSTEAL_SYMBOLS.SCATTER]: { 3: 15, 4: 20, 5: 25 },
};

export const REELSTEAL_FREESPINS_BON: Record<number, Record<number, number>> = {
    // In bonus mode, each scatter awards 1 FS
    [REELSTEAL_SYMBOLS.SCATTER]: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
};

// 4. FREE SPINS CALCULATOR FUNCTION
export function calculateFreeSpins(symbolId: number, matchCount: number, isBonusMode: boolean): number {
    const table = isBonusMode ? REELSTEAL_FREESPINS_BON : REELSTEAL_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

// 5. GAME DEFINITION
export const REELSTEAL_GAME: NetEntGameDef = {
    id: 'reelsteal',
    name: 'Reel Steal',
    reels: 5,
    rows: 3,
    paylines: [
        [2, 2, 2, 2, 2], // 1
        [1, 1, 1, 1, 1], // 2
        [3, 3, 3, 3, 3], // 3
        [1, 2, 3, 2, 1], // 4
        [3, 2, 1, 2, 3], // 5
        [2, 3, 3, 3, 2], // 6
        [2, 1, 1, 1, 2], // 7
        [3, 3, 2, 1, 1], // 8
        [1, 1, 2, 3, 3], // 9
        [3, 2, 2, 2, 1], // 10
    ],
    wildMultiplier: 5,
    symbols: [
        {
            id: REELSTEAL_SYMBOLS.WILD,
            name: 'WILD',
            pays: undefined,
            isWild: true,
        },
        {
            id: REELSTEAL_SYMBOLS.SCATTER,
            name: 'SCATTER',
            pays: { 2: 2, 3: 4, 4: 15, 5: 100 },
            isScatter: true,
        },
        {
            id: REELSTEAL_SYMBOLS.KILLER,
            name: 'KILLER',
            pays: { 3: 25, 4: 150, 5: 1500 },
        },
        {
            id: REELSTEAL_SYMBOLS.BABY,
            name: 'BABY',
            pays: { 3: 20, 4: 100, 5: 1000 },
        },
        {
            id: REELSTEAL_SYMBOLS.BOSS,
            name: 'BOSS',
            pays: { 3: 15, 4: 75, 5: 750 },
        },
        {
            id: REELSTEAL_SYMBOLS.DRIVER,
            name: 'DRIVER',
            pays: { 3: 12, 4: 60, 5: 400 },
        },
        {
            id: REELSTEAL_SYMBOLS.THUG,
            name: 'THUG',
            pays: { 3: 10, 4: 50, 5: 200 },
        },
        {
            id: REELSTEAL_SYMBOLS.SAFE,
            name: 'SAFE',
            pays: { 3: 10, 4: 20, 5: 100 },
        },
        {
            id: REELSTEAL_SYMBOLS.CASE,
            name: 'CASE',
            pays: { 3: 5, 4: 15, 5: 75 },
        },
        {
            id: REELSTEAL_SYMBOLS.BAG,
            name: 'BAG',
            pays: { 3: 4, 4: 12, 5: 60 },
        },
        {
            id: REELSTEAL_SYMBOLS.PLAN,
            name: 'PLAN',
            pays: { 3: 2, 4: 10, 5: 50 },
        },
        {
            id: REELSTEAL_SYMBOLS.GUN,
            name: 'GUN',
            pays: { 3: 2, 4: 10, 5: 40 },
        },
    ],
    features: {
        freeSpinsMultiplier: 5,
        scatterPays: true,
    },
    reelStrips: {
        // 87.086155
        87.086155: [
            [10, 11, 9, 12, 8, 9, 1, 8, 7, 5, 8, 6, 12, 10, 11, 9, 7, 12, 5, 11, 10, 7, 12, 9, 11, 4, 7, 10, 11, 6, 10, 2, 5, 11, 3, 10, 9, 12, 6, 4, 3, 12, 8, 9],
            [11, 10, 9, 7, 11, 6, 7, 3, 5, 11, 10, 9, 8, 7, 10, 11, 8, 12, 5, 2, 8, 12, 10, 11, 12, 6, 8, 10, 4, 12, 9, 11, 7, 4, 9, 5, 12, 10, 9, 3, 6, 9, 1, 12],
            [7, 5, 12, 11, 2, 9, 8, 6, 10, 11, 5, 9, 12, 10, 8, 4, 11, 3, 6, 9, 10, 7, 8, 1, 9, 11, 12, 10, 11, 5, 10, 3, 8, 6, 12, 7, 9, 11, 12, 9, 7, 10, 4, 12],
            [9, 10, 6, 12, 9, 7, 5, 1, 4, 9, 10, 11, 9, 3, 11, 6, 7, 11, 5, 12, 11, 7, 8, 12, 2, 10, 12, 6, 8, 12, 10, 9, 8, 7, 10, 11, 9, 10, 5, 11, 3, 12, 4, 8],
            [10, 11, 12, 3, 7, 5, 4, 1, 11, 10, 7, 6, 9, 5, 8, 9, 10, 11, 12, 9, 8, 10, 6, 2, 4, 3, 6, 11, 12, 8, 10, 9, 12, 11, 10, 12, 7, 9, 11, 8, 5, 7, 9, 12],
        ],
        // 88.259920
        88.259920: [
            [6, 12, 9, 8, 5, 6, 7, 10, 11, 8, 10, 11, 12, 10, 4, 7, 9, 12, 10, 11, 7, 1, 3, 11, 4, 8, 10, 11, 5, 12, 10, 2, 12, 9, 7, 6, 5, 9, 12, 8, 9, 11, 3],
            [11, 10, 9, 7, 11, 6, 7, 3, 5, 11, 10, 9, 8, 7, 10, 11, 8, 12, 5, 2, 8, 12, 10, 11, 12, 6, 8, 10, 4, 12, 9, 11, 7, 4, 9, 5, 12, 10, 9, 3, 6, 9, 1, 12],
            [7, 5, 12, 11, 2, 9, 8, 6, 10, 11, 5, 9, 12, 10, 8, 4, 11, 3, 6, 9, 10, 7, 8, 1, 9, 11, 12, 10, 11, 5, 10, 3, 8, 6, 12, 7, 9, 11, 12, 9, 7, 10, 4, 12],
            [9, 10, 6, 12, 9, 7, 5, 1, 4, 9, 10, 11, 9, 3, 11, 6, 7, 11, 5, 12, 11, 7, 8, 12, 2, 10, 12, 6, 8, 12, 10, 9, 8, 7, 10, 11, 9, 10, 5, 11, 3, 12, 4, 8],
            [12, 10, 9, 11, 7, 10, 8, 11, 10, 12, 11, 6, 12, 8, 3, 2, 7, 12, 4, 10, 9, 6, 12, 10, 8, 1, 10, 9, 8, 7, 5, 3, 6, 11, 7, 4, 11, 5, 9, 12, 11, 5, 9],
        ],
        // 96.282057
        96.282057: [
            [11, 7, 9, 12, 8, 11, 10, 6, 5, 11, 10, 5, 11, 12, 9, 10, 7, 4, 11, 9, 8, 10, 12, 2, 10, 12, 6, 3, 7, 11, 5, 4, 3, 12, 8, 9, 6, 1, 7, 12, 8, 9],
            [2, 12, 3, 10, 11, 7, 8, 9, 11, 6, 4, 7, 12, 8, 5, 11, 9, 8, 12, 5, 10, 9, 8, 11, 12, 9, 6, 10, 1, 3, 11, 12, 7, 9, 5, 4, 10, 6, 11, 10, 12, 7],
            [5, 11, 12, 6, 11, 4, 12, 8, 6, 9, 12, 1, 6, 7, 2, 10, 7, 3, 11, 9, 8, 11, 10, 9, 5, 10, 8, 7, 11, 9, 10, 4, 7, 12, 5, 3, 12, 10, 11, 12, 8, 9],
            [9, 5, 6, 11, 8, 3, 1, 7, 9, 11, 12, 9, 4, 10, 2, 5, 12, 8, 11, 5, 10, 8, 3, 10, 12, 9, 10, 6, 7, 11, 12, 7, 10, 12, 6, 11, 8, 4, 9, 11, 12, 7],
            [1, 10, 3, 12, 10, 8, 6, 11, 9, 12, 8, 4, 11, 8, 9, 5, 7, 11, 12, 8, 11, 12, 7, 10, 3, 2, 5, 9, 10, 12, 11, 6, 4, 12, 9, 7, 6, 10, 11, 9, 7, 5],
        ],
        // 98.043752
        98.043752: [
            [11, 7, 9, 12, 8, 11, 10, 6, 5, 11, 10, 5, 11, 12, 9, 10, 7, 4, 11, 9, 8, 10, 12, 2, 10, 12, 6, 3, 7, 11, 5, 4, 3, 12, 8, 9, 6, 1, 7, 12, 8, 9],
            [2, 12, 3, 10, 11, 7, 8, 9, 11, 6, 4, 7, 12, 8, 5, 11, 9, 8, 12, 5, 10, 9, 8, 11, 12, 9, 6, 10, 1, 3, 11, 12, 7, 9, 5, 4, 10, 6, 11, 10, 12, 7],
            [5, 11, 12, 6, 11, 4, 12, 8, 6, 9, 12, 1, 6, 7, 2, 10, 7, 3, 11, 9, 8, 11, 10, 9, 5, 10, 8, 7, 11, 9, 10, 4, 7, 12, 5, 3, 12, 10, 11, 12, 8, 9],
            [1, 9, 5, 8, 6, 12, 10, 9, 11, 12, 9, 10, 3, 7, 12, 10, 8, 12, 10, 11, 4, 7, 11, 9, 7, 6, 5, 7, 4, 9, 12, 11, 3, 8, 11, 5, 2, 6, 10, 8],
            [1, 10, 3, 12, 10, 8, 6, 11, 9, 12, 8, 4, 11, 8, 9, 5, 7, 11, 12, 8, 11, 12, 7, 10, 3, 2, 5, 9, 10, 12, 11, 6, 4, 12, 9, 7, 6, 10, 11, 9, 7, 5],
        ],
    },
};

// 6. SYMBOL NAMES LOOKUP
export const REELSTEAL_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'SCATTER',
    3: 'KILLER',
    4: 'BABY',
    5: 'BOSS',
    6: 'DRIVER',
    7: 'THUG',
    8: 'SAFE',
    9: 'CASE',
    10: 'BAG',
    11: 'PLAN',
    12: 'GUN',
};
