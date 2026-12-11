/**
 * Copyright (c) 2026 Sudhir Avinesh.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 */

/**
 * Traverses the DOM recursively, including open Shadow DOM roots.
 */
export function traverseDOM(node: Node, callback: (el: Element) => void): void {
    if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element;
        // Skip our own overlay to prevent self-triggering mutations or matching our own UI elements
        if (el.id === 'blind-sight-shadow-host' || el.id.startsWith('blind-sight')) {
            return;
        }
        callback(el);
        if (el.shadowRoot) {
            traverseDOM(el.shadowRoot, callback);
        }
    }
    let child = node.firstChild;
    while (child) {
        traverseDOM(child, callback);
        child = child.nextSibling;
    }
}
