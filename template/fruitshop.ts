/**
 * Fruit Shop Game Definition
 * 
 * Ported from slotopol-server (Go) to TypeScript.
 * Original: https://github.com/slotopol/server/tree/main/game/slot/netent/fruitshop
 * 
 * NetEnt "Fun Mode" Fruit Shop - 5x3, 15 paylines, Free Spins feature
 * 
 * FREE SPINS MECHANICS:
 * - Winning combinations with fruit symbols (Cherry, Plum, Lemon, Orange, Melon) 
 *   award free spins based on match count
 * - During free spins: ALL winning symbols award free spins (including cards)
 * - All wins during free spins are multiplied by 2x
 * - Wild symbol has 2x multiplier on all wins
 */

import type { NetEntGameDef } from '../adapters/netent';

/**
 * Symbol IDs (1-indexed to match slotopol format)
 */
export const FRUITSHOP_SYMBOLS = {
    WILD: 1,
    CHERRY: 2,
    PLUM: 3,
    LEMON: 4,
    ORANGE: 5,
    MELON: 6,
    ACE: 7,
    KING: 8,
    QUEEN: 9,
    JACK: 10,
    TEN: 11,
} as const;

/**
 * Fruit symbols that award free spins during regular game
 */
export const FRUITSHOP_FRUIT_SYMBOLS = [
    FRUITSHOP_SYMBOLS.CHERRY,
    FRUITSHOP_SYMBOLS.PLUM,
    FRUITSHOP_SYMBOLS.LEMON,
    FRUITSHOP_SYMBOLS.ORANGE,
    FRUITSHOP_SYMBOLS.MELON,
];

/**
 * Free spins awarded by match count during REGULAR game (fruits only)
 * Index 0 = 1 match, Index 1 = 2 matches, etc.
 */
export const FRUITSHOP_FREESPINS_REG: Record<number, Record<number, number>> = {
    // Symbol ID -> { matchCount -> freeSpins }
    [FRUITSHOP_SYMBOLS.CHERRY]: { 2: 1, 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.PLUM]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.LEMON]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.ORANGE]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.MELON]: { 3: 1, 4: 2, 5: 5 },
    // Card symbols don't award free spins in regular game
    [FRUITSHOP_SYMBOLS.ACE]: {},
    [FRUITSHOP_SYMBOLS.KING]: {},
    [FRUITSHOP_SYMBOLS.QUEEN]: {},
    [FRUITSHOP_SYMBOLS.JACK]: {},
    [FRUITSHOP_SYMBOLS.TEN]: {},
};

/**
 * Free spins awarded by match count during BONUS (free spins) game
 * ALL winning symbols can award free spins during bonus
 */
export const FRUITSHOP_FREESPINS_BON: Record<number, Record<number, number>> = {
    [FRUITSHOP_SYMBOLS.CHERRY]: { 2: 1, 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.PLUM]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.LEMON]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.ORANGE]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.MELON]: { 3: 1, 4: 2, 5: 5 },
    // Card symbols DO award free spins in bonus game
    [FRUITSHOP_SYMBOLS.ACE]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.KING]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.QUEEN]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.JACK]: { 3: 1, 4: 2, 5: 5 },
    [FRUITSHOP_SYMBOLS.TEN]: { 3: 1, 4: 2, 5: 5 },
};

/**
 * Calculate free spins awarded for a win
 */
export function calculateFreeSpins(
    symbolId: number,
    matchCount: number,
    isBonusMode: boolean
): number {
    const table = isBonusMode ? FRUITSHOP_FREESPINS_BON : FRUITSHOP_FREESPINS_REG;
    const symbolTable = table[symbolId];
    if (!symbolTable) return 0;
    return symbolTable[matchCount] || 0;
}

/**
 * Fruit Shop Game Definition
 */
export const FRUITSHOP_GAME: NetEntGameDef = {
    id: 'fruitshop',
    name: 'Fruit Shop',
    reels: 5,
    rows: 3,

    // Use first 15 of standard NetEnt 5x3 paylines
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

    // Wild symbol in Fruit Shop has 2x multiplier
    wildMultiplier: 2,

    // Symbol definitions with paytables
    symbols: [
        {
            id: FRUITSHOP_SYMBOLS.WILD,
            name: 'WILD',
            pays: undefined, // Wild doesn't pay on its own - undefined to skip slot-engine validation
            isWild: true,
        },
        {
            id: FRUITSHOP_SYMBOLS.CHERRY,
            name: 'CHERRY',
            pays: { 2: 5, 3: 25, 4: 300, 5: 2000 },
        },
        {
            id: FRUITSHOP_SYMBOLS.PLUM,
            name: 'PLUM',
            pays: { 3: 25, 4: 150, 5: 1000 },
        },
        {
            id: FRUITSHOP_SYMBOLS.LEMON,
            name: 'LEMON',
            pays: { 3: 20, 4: 125, 5: 750 },
        },
        {
            id: FRUITSHOP_SYMBOLS.ORANGE,
            name: 'ORANGE',
            pays: { 3: 20, 4: 100, 5: 500 },
        },
        {
            id: FRUITSHOP_SYMBOLS.MELON,
            name: 'MELON',
            pays: { 3: 15, 4: 75, 5: 200 },
        },
        {
            id: FRUITSHOP_SYMBOLS.ACE,
            name: 'ACE',
            pays: { 3: 15, 4: 50, 5: 150 },
        },
        {
            id: FRUITSHOP_SYMBOLS.KING,
            name: 'KING',
            pays: { 3: 10, 4: 25, 5: 100 },
        },
        {
            id: FRUITSHOP_SYMBOLS.QUEEN,
            name: 'QUEEN',
            pays: { 3: 5, 4: 20, 5: 75 },
        },
        {
            id: FRUITSHOP_SYMBOLS.JACK,
            name: 'JACK',
            pays: { 3: 5, 4: 15, 5: 60 },
        },
        {
            id: FRUITSHOP_SYMBOLS.TEN,
            name: 'TEN',
            pays: { 3: 5, 4: 10, 5: 50 },
        },
    ],

    features: {
        freeSpinsMultiplier: 2, // All wins doubled during free spins
        scatterPays: false, // Fruit Shop uses line wins for free spin triggers, not scatter
    },

    // Reel strips for various RTP levels
    // Each array is [reel1, reel2, reel3, reel4, reel5]
    // Values are symbol IDs (1-indexed)
    reelStrips: {
        // ~95.8% RTP
        95.805206: [
            [9, 11, 8, 7, 4, 8, 9, 10, 11, 6, 2, 7, 5, 10, 8, 5, 10, 6, 7, 5, 4, 9, 11, 7, 3, 9, 7, 10, 11, 9, 3, 10, 4, 3, 8, 11, 2, 9, 6, 7, 8, 2, 11, 8, 10],
            [8, 9, 5, 8, 4, 11, 6, 9, 7, 10, 8, 5, 6, 9, 5, 1, 11, 10, 8, 11, 10, 4, 7, 11, 8, 7, 11, 10, 4, 3, 7, 2, 10, 3, 9, 7, 6, 2, 9, 11, 3, 7, 9, 10, 1, 8, 11, 2],
            [6, 11, 4, 3, 11, 6, 10, 8, 1, 2, 5, 11, 10, 3, 9, 2, 10, 8, 11, 9, 10, 11, 7, 10, 8, 5, 7, 9, 8, 4, 10, 11, 7, 9, 2, 11, 9, 7, 3, 8, 7, 6, 8, 9, 5, 7, 1, 4],
            [10, 8, 3, 2, 7, 10, 9, 5, 6, 11, 8, 6, 9, 10, 8, 11, 6, 2, 7, 10, 5, 8, 3, 9, 11, 8, 4, 2, 10, 9, 5, 1, 8, 7, 10, 11, 9, 7, 11, 4, 7, 11, 9, 4, 3, 11, 7],
            [10, 7, 11, 8, 7, 10, 5, 4, 11, 9, 4, 10, 3, 6, 8, 11, 10, 5, 11, 9, 8, 2, 7, 10, 9, 8, 6, 5, 2, 4, 9, 7, 3, 9, 7, 8, 6, 7, 2, 8, 11, 9, 10, 3, 11],
        ],

        // ~97.1% RTP
        97.136694: [
            [10, 7, 3, 8, 11, 7, 3, 11, 7, 10, 11, 8, 9, 11, 6, 9, 2, 4, 8, 9, 11, 10, 7, 9, 8, 4, 5, 11, 10, 2, 4, 7, 5, 10, 8, 2, 6, 11, 8, 10, 3, 9, 6, 7, 5, 9],
            [1, 10, 11, 8, 2, 11, 10, 8, 9, 2, 8, 11, 7, 9, 3, 11, 5, 6, 9, 10, 3, 8, 6, 4, 8, 5, 7, 9, 3, 2, 7, 4, 10, 11, 7, 9, 4, 10, 6, 5, 1, 8, 7, 10, 9, 11],
            [6, 11, 4, 3, 11, 6, 10, 8, 1, 2, 5, 11, 10, 3, 9, 2, 10, 8, 11, 9, 10, 11, 7, 10, 8, 5, 7, 9, 8, 4, 10, 11, 7, 9, 2, 11, 9, 7, 3, 8, 7, 6, 8, 9, 5, 7, 1, 4],
            [10, 8, 3, 2, 7, 10, 9, 5, 6, 11, 8, 6, 9, 10, 8, 11, 6, 2, 7, 10, 5, 8, 3, 9, 11, 8, 4, 2, 10, 9, 5, 1, 8, 7, 10, 11, 9, 7, 11, 4, 7, 11, 9, 4, 3, 11, 7],
            [10, 8, 4, 7, 8, 11, 10, 7, 9, 8, 6, 3, 9, 8, 7, 11, 4, 10, 6, 8, 10, 11, 7, 9, 2, 5, 4, 9, 10, 11, 2, 3, 11, 10, 3, 9, 8, 5, 11, 9, 2, 7, 6, 11, 7, 5],
        ],

        // ~99.0% RTP
        99.012412: [
            [10, 7, 3, 8, 11, 7, 3, 11, 7, 10, 11, 8, 9, 11, 6, 9, 2, 4, 8, 9, 11, 10, 7, 9, 8, 4, 5, 11, 10, 2, 4, 7, 5, 10, 8, 2, 6, 11, 8, 10, 3, 9, 6, 7, 5, 9],
            [1, 10, 11, 8, 2, 11, 10, 8, 9, 2, 8, 11, 7, 9, 3, 11, 5, 6, 9, 10, 3, 8, 6, 4, 8, 5, 7, 9, 3, 2, 7, 4, 10, 11, 7, 9, 4, 10, 6, 5, 1, 8, 7, 10, 9, 11],
            [9, 4, 10, 8, 9, 1, 11, 9, 8, 1, 2, 7, 11, 10, 5, 8, 9, 2, 6, 4, 8, 11, 7, 10, 5, 6, 11, 10, 7, 2, 8, 4, 7, 9, 3, 10, 6, 9, 10, 11, 3, 8, 11, 7, 3, 5],
            [9, 3, 8, 10, 11, 8, 9, 10, 5, 9, 8, 10, 6, 9, 3, 11, 7, 2, 4, 9, 8, 7, 6, 11, 7, 1, 2, 8, 6, 3, 8, 5, 10, 11, 2, 7, 4, 10, 11, 7, 5, 9, 10, 11, 4],
            [10, 8, 4, 7, 8, 11, 10, 7, 9, 8, 6, 3, 9, 8, 7, 11, 4, 10, 6, 8, 10, 11, 7, 9, 2, 5, 4, 9, 10, 11, 2, 3, 11, 10, 3, 9, 8, 5, 11, 9, 2, 7, 6, 11, 7, 5],
        ],

        // ~94.35% RTP (default for most operators)
        94.350844: [
            [10, 7, 3, 8, 11, 7, 3, 11, 7, 10, 11, 8, 9, 11, 6, 9, 2, 4, 8, 9, 11, 10, 7, 9, 8, 4, 5, 11, 10, 2, 4, 7, 5, 10, 8, 2, 6, 11, 8, 10, 3, 9, 6, 7, 5, 9],
            [8, 9, 5, 8, 4, 11, 6, 9, 7, 10, 8, 5, 6, 9, 5, 1, 11, 10, 8, 11, 10, 4, 7, 11, 8, 7, 11, 10, 4, 3, 7, 2, 10, 3, 9, 7, 6, 2, 9, 11, 3, 7, 9, 10, 1, 8, 11, 2],
            [6, 11, 4, 3, 11, 6, 10, 8, 1, 2, 5, 11, 10, 3, 9, 2, 10, 8, 11, 9, 10, 11, 7, 10, 8, 5, 7, 9, 8, 4, 10, 11, 7, 9, 2, 11, 9, 7, 3, 8, 7, 6, 8, 9, 5, 7, 1, 4],
            [10, 8, 3, 2, 7, 10, 9, 5, 6, 11, 8, 6, 9, 10, 8, 11, 6, 2, 7, 10, 5, 8, 3, 9, 11, 8, 4, 2, 10, 9, 5, 1, 8, 7, 10, 11, 9, 7, 11, 4, 7, 11, 9, 4, 3, 11, 7],
            [10, 8, 4, 7, 8, 11, 10, 7, 9, 8, 6, 3, 9, 8, 7, 11, 4, 10, 6, 8, 10, 11, 7, 9, 2, 5, 4, 9, 10, 11, 2, 3, 11, 10, 3, 9, 8, 5, 11, 9, 2, 7, 6, 11, 7, 5],
        ],

        // ~92.6% RTP
        92.593996: [
            [10, 7, 3, 8, 11, 7, 3, 11, 7, 10, 11, 8, 9, 11, 6, 9, 2, 4, 8, 9, 11, 10, 7, 9, 8, 4, 5, 11, 10, 2, 4, 7, 5, 10, 8, 2, 6, 11, 8, 10, 3, 9, 6, 7, 5, 9],
            [8, 9, 5, 8, 4, 11, 6, 9, 7, 10, 8, 5, 6, 9, 5, 1, 11, 10, 8, 11, 10, 4, 7, 11, 8, 7, 11, 10, 4, 3, 7, 2, 10, 3, 9, 7, 6, 2, 9, 11, 3, 7, 9, 10, 1, 8, 11, 2],
            [9, 4, 3, 11, 7, 9, 11, 1, 8, 11, 7, 8, 11, 9, 10, 11, 4, 10, 8, 9, 10, 8, 6, 4, 10, 7, 6, 1, 2, 6, 5, 8, 3, 10, 8, 9, 2, 7, 11, 10, 5, 11, 7, 9, 5, 7, 10, 3, 2],
            [10, 7, 11, 2, 10, 8, 11, 9, 8, 7, 6, 9, 10, 5, 11, 3, 6, 9, 7, 8, 11, 7, 10, 3, 9, 5, 10, 11, 7, 2, 8, 4, 10, 9, 7, 8, 6, 5, 8, 11, 9, 10, 4, 11, 2, 4, 3, 1],
            [10, 7, 11, 8, 7, 10, 5, 4, 11, 9, 4, 10, 3, 6, 8, 11, 10, 5, 11, 9, 8, 2, 7, 10, 9, 8, 6, 5, 2, 4, 9, 7, 3, 9, 7, 8, 6, 7, 2, 8, 11, 9, 10, 3, 11],
        ],
    },
};

// Export symbol names for convenience
export const FRUITSHOP_SYMBOL_NAMES: Record<number, string> = {
    1: 'WILD',
    2: 'CHERRY',
    3: 'PLUM',
    4: 'LEMON',
    5: 'ORANGE',
    6: 'MELON',
    7: 'ACE',
    8: 'KING',
    9: 'QUEEN',
    10: 'JACK',
    11: 'TEN',
};
