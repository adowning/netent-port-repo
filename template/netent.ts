/**
 * NetEnt Adapter
 * 
 * Handles NetEnt-specific game data, paylines, and protocol formatting.
 * Ported from slotopol-server (Go) to TypeScript.
 */

import { GameSymbol } from '@slot-engine/core';

// ============================================================================
// PAYLINES - Standard NetEnt bet lines (1-indexed row positions)
// ============================================================================

/**
 * NetEnt 5x3 standard paylines (30 lines)
 * Each array represents row positions for reels 1-5
 * Values are 1-indexed: 1=top, 2=middle, 3=bottom
 */
export const NETENT_PAYLINES_5X3: number[][] = [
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
];

/**
 * Convert 1-indexed paylines to 0-indexed (for our engine)
 */
export function convertPaylinesToZeroIndexed(paylines: number[][]): number[][] {
    return paylines.map(line => line.map(pos => pos - 1));
}

/**
 * NetEnt 5x3 paylines in 0-indexed format
 */
export const NETENT_PAYLINES_5X3_ZERO_INDEXED = convertPaylinesToZeroIndexed(NETENT_PAYLINES_5X3);

// ============================================================================
// TYPES
// ============================================================================

/** Symbol definition with paytable */
export interface NetEntSymbolDef {
    id: number;
    name: string;
    pays?: Record<number, number>; // count -> payout multiplier (optional for non-paying symbols)
    isWild?: boolean;
    isScatter?: boolean;
    freespins?: Record<number, number>; // count -> free spins awarded
}

/** Complete game definition */
export interface NetEntGameDef {
    id: string;
    name: string;
    reels: number;
    rows: number;
    paylines: number[][];
    symbols: NetEntSymbolDef[];
    reelStrips: Record<number, number[][]>; // RTP -> reel strips (symbol indices)
    wildMultiplier?: number; // e.g., 2 for Fruit Shop
    features?: {
        freeSpinsMultiplier?: number;
        scatterPays?: boolean;
    };
}

/** Parsed game ready for engine */
export interface ParsedNetEntGame {
    id: string;
    symbols: Map<string, GameSymbol>;
    symbolById: Map<number, GameSymbol>;
    paylines: Map<number, number[]>;
    reelStrips: number[][];
    wildSymbol?: GameSymbol;
    scatterSymbol?: GameSymbol;
    wildMultiplier: number;
    reelCount: number;
    rowCount: number;
}

// ============================================================================
// PARSING
// ============================================================================

/**
 * Parse a NetEnt game definition into engine-ready format
 */
export function parseNetEntGame(
    gameDef: NetEntGameDef,
    targetRtp: number = 96
): ParsedNetEntGame {
    // Find closest RTP reel strips
    const availableRtps = Object.keys(gameDef.reelStrips).map(Number);
    const closestRtp = availableRtps.reduce((prev, curr) =>
        Math.abs(curr - targetRtp) < Math.abs(prev - targetRtp) ? curr : prev
    );
    const reelStrips = gameDef.reelStrips[closestRtp] || [];

    // Create symbols
    const symbols = new Map<string, GameSymbol>();
    const symbolById = new Map<number, GameSymbol>();
    let wildSymbol: GameSymbol | undefined;
    let scatterSymbol: GameSymbol | undefined;

    for (const symDef of gameDef.symbols) {
        // Only include pays if defined and has entries
        const hasPays = symDef.pays && Object.keys(symDef.pays).length > 0;

        const symbol = new GameSymbol({
            id: symDef.name,
            pays: hasPays ? symDef.pays : undefined,
            properties: {
                numericId: symDef.id,
                isWild: symDef.isWild || false,
                isScatter: symDef.isScatter || false,
            },
        });
        symbols.set(symDef.name, symbol);
        symbolById.set(symDef.id, symbol);

        if (symDef.isWild) wildSymbol = symbol;
        if (symDef.isScatter) scatterSymbol = symbol;
    }

    // Convert paylines to 0-indexed map
    const paylines = new Map<number, number[]>();
    for (let i = 0; i < gameDef.paylines.length; i++) {
        const line = gameDef.paylines[i];
        if (line) {
            paylines.set(i + 1, line.map(pos => pos - 1)); // Convert to 0-indexed
        }
    }

    return {
        id: gameDef.id,
        symbols,
        symbolById,
        paylines,
        reelStrips,
        wildSymbol,
        scatterSymbol,
        wildMultiplier: gameDef.wildMultiplier || 1,
        reelCount: gameDef.reels,
        rowCount: gameDef.rows,
    };
}

// ============================================================================
// SPIN GENERATION
// ============================================================================

/**
 * Generate a random spin result from reel strips
 */
export function generateSpin(
    game: ParsedNetEntGame,
    rng?: () => number
): { grid: GameSymbol[][]; stops: number[] } {
    const random = rng || Math.random;
    const grid: GameSymbol[][] = [];
    const stops: number[] = [];

    for (let reelIdx = 0; reelIdx < game.reelCount; reelIdx++) {
        const reelStrip = game.reelStrips[reelIdx];
        if (!reelStrip || reelStrip.length === 0) {
            throw new Error(`No reel strip for reel ${reelIdx}`);
        }

        // Pick random stop position
        const stopPos = Math.floor(random() * reelStrip.length);
        stops.push(stopPos);

        // Get visible symbols from stop position
        const reelSymbols: GameSymbol[] = [];
        for (let row = 0; row < game.rowCount; row++) {
            const symIdx = (stopPos + row) % reelStrip.length;
            const symbolId = reelStrip[symIdx];
            const symbol = game.symbolById.get(symbolId!);
            if (!symbol) {
                throw new Error(`Unknown symbol ID: ${symbolId} at reel ${reelIdx}, pos ${symIdx}`);
            }
            reelSymbols.push(symbol);
        }
        grid.push(reelSymbols);
    }

    return { grid, stops };
}

// ============================================================================
// WIN EVALUATION
// ============================================================================

export interface NetEntWin {
    lineNumber: number;
    symbol: GameSymbol;
    matchCount: number;
    basePayout: number;
    multiplier: number;
    totalPayout: number;
    positions: Array<{ reelIndex: number; rowIndex: number }>;
    freespinsAwarded: number;
}

export interface NetEntEvalResult {
    wins: NetEntWin[];
    totalPayout: number;
    totalFreeSpins: number;
}

/** Options for win evaluation */
export interface NetEntEvalOptions {
    activeLines?: number;
    isBonusMode?: boolean;
    bonusModeMultiplier?: number; // e.g., 2 for Fruit Shop
    freeSpinsCalculator?: (symbolId: number, matchCount: number, isBonusMode: boolean) => number;
}

/**
 * Evaluate wins on a grid using NetEnt rules
 * Includes wild multiplier support and free spins calculation
 */
export function evaluateNetEntWins(
    grid: GameSymbol[][],
    game: ParsedNetEntGame,
    options: NetEntEvalOptions = {}
): NetEntEvalResult {
    const wins: NetEntWin[] = [];
    let totalPayout = 0;
    let totalFreeSpins = 0;

    const {
        activeLines = game.paylines.size,
        isBonusMode = false,
        bonusModeMultiplier = 1,
        freeSpinsCalculator,
    } = options;

    for (const [lineNumber, payline] of game.paylines) {
        if (lineNumber > activeLines) continue;

        const result = evaluateLine(
            grid,
            payline,
            lineNumber,
            game,
            isBonusMode,
            bonusModeMultiplier,
            freeSpinsCalculator
        );
        if (result) {
            wins.push(result);
            totalPayout += result.totalPayout;
            totalFreeSpins += result.freespinsAwarded;
        }
    }

    return { wins, totalPayout, totalFreeSpins };
}

function evaluateLine(
    grid: GameSymbol[][],
    payline: number[],
    lineNumber: number,
    game: ParsedNetEntGame,
    isBonusMode: boolean,
    bonusModeMultiplier: number,
    freeSpinsCalculator?: (symbolId: number, matchCount: number, isBonusMode: boolean) => number
): NetEntWin | null {
    // Extract symbols on payline
    const lineSymbols: Array<{ symbol: GameSymbol; reelIndex: number; rowIndex: number }> = [];
    let hasWild = false;

    for (let reelIdx = 0; reelIdx < grid.length; reelIdx++) {
        const rowIdx = payline[reelIdx];
        if (rowIdx === undefined) continue;

        const reel = grid[reelIdx];
        if (!reel) continue;

        const symbol = reel[rowIdx];
        if (!symbol) continue;

        if (symbol.properties.get('isWild')) {
            hasWild = true;
        }

        lineSymbols.push({ symbol, reelIndex: reelIdx, rowIndex: rowIdx });
    }

    // Find base symbol and count matches
    let baseSymbol: GameSymbol | undefined;
    let matchCount = 0;
    const matchedPositions: typeof lineSymbols = [];

    for (const item of lineSymbols) {
        const isWild = item.symbol.properties.get('isWild') === true;

        if (!baseSymbol) {
            baseSymbol = item.symbol;
            matchedPositions.push(item);
            matchCount++;
            continue;
        }

        const baseIsWild = baseSymbol.properties.get('isWild') === true;

        if (baseIsWild) {
            if (isWild) {
                matchedPositions.push(item);
                matchCount++;
            } else {
                // First non-wild becomes base
                baseSymbol = item.symbol;
                matchedPositions.push(item);
                matchCount++;
            }
            continue;
        }

        // Base is not wild
        if (baseSymbol.compare(item.symbol) || isWild) {
            matchedPositions.push(item);
            matchCount++;
        } else {
            break;
        }
    }

    if (!baseSymbol || !baseSymbol.pays) return null;

    // Get payout
    const basePayout = getSymbolPayout(baseSymbol, matchCount);
    if (basePayout === 0) return null;

    // Apply wild multiplier if wilds are in the win
    let multiplier = hasWild ? game.wildMultiplier : 1;

    // Apply bonus mode multiplier (stacks with wild multiplier)
    if (isBonusMode) {
        multiplier *= bonusModeMultiplier;
    }

    const totalPayout = basePayout * multiplier;

    // Calculate free spins awarded
    let freespinsAwarded = 0;
    if (freeSpinsCalculator) {
        const symbolId = baseSymbol.properties.get('numericId') as number;
        if (symbolId) {
            freespinsAwarded = freeSpinsCalculator(symbolId, matchCount, isBonusMode);
        }
    }

    return {
        lineNumber,
        symbol: baseSymbol,
        matchCount,
        basePayout,
        multiplier,
        totalPayout,
        positions: matchedPositions.map(p => ({
            reelIndex: p.reelIndex,
            rowIndex: p.rowIndex,
        })),
        freespinsAwarded,
    };
}

function getSymbolPayout(symbol: GameSymbol, count: number): number {
    if (!symbol.pays) return 0;

    const tiers = Object.keys(symbol.pays)
        .map(k => parseInt(k, 10))
        .filter(n => Number.isFinite(n))
        .sort((a, b) => a - b);

    let payout = 0;
    for (const tier of tiers) {
        if (tier > count) break;
        payout = symbol.pays[tier] || 0;
    }

    return payout;
}

// ============================================================================
// PROTOCOL FORMATTING (NetEnt URL-encoded format)
// ============================================================================

/**
 * Format grid for NetEnt client response
 * NetEnt uses numeric symbol IDs
 */
export function formatGridForNetEnt(
    grid: GameSymbol[][]
): string {
    // NetEnt format: each reel separated by |, symbols by ,
    return grid.map(reel =>
        reel.map(sym => sym.properties.get('numericId') || 0).join(',')
    ).join('|');
}

/**
 * Format wins for NetEnt client response
 */
export function formatWinsForNetEnt(
    wins: NetEntWin[],
    bet: number
): string {
    if (wins.length === 0) return '';

    // Format: lineNum,symbolId,count,win|...
    return wins.map(w => {
        const symbolId = w.symbol.properties.get('numericId') || 0;
        const winAmount = w.totalPayout * bet;
        return `${w.lineNumber},${symbolId},${w.matchCount},${winAmount}`;
    }).join('|');
}
