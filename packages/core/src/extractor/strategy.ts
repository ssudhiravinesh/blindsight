/**
 * Copyright (c) 2026 Sudhir Avinesh.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 */

export interface ExtractionStrategy {
    name: string;
    priority: number; // Lower priority runs first
    canExtract(url: string): boolean;
    extract(): Promise<string | null>;
}
