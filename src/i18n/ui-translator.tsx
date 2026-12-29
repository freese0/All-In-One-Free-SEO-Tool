"use client";

/**
 * Vietnamese interface layer.
 *
 * The app ships English strings inline in ~580 components. Rewriting every
 * one of them into a t() call would fork 4,000+ lines and collide with every
 * upstream update (this repo releases almost daily). Instead the dictionary
 * lives beside the code and is applied to the rendered DOM: text nodes and a
 * few attributes are looked up in the dictionary and swapped after hydration,
 * and a MutationObserver re-applies after React re-renders.
 *
 * Strings without a dictionary entry stay English, so coverage can grow one
 * file (src/i18n/vi.ts) at a time without touching any screen.
 */

import { useEffect } from "react";

const ATTRIBUTES = ["placeholder", "title", "aria-label"] as const;

/** Elements whose text is code or user input — never translated. */
const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "TEXTAREA",
  "CODE",
  "PRE",
  "KBD",
  "SAMP",
]);

function normalise(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function isSkipped(el: Element | null): boolean {
  let node: Element | null = el;
  while (node) {
    if (SKIP_TAGS.has(node.tagName)) return true;
    if (node.hasAttribute("data-no-translate")) return true;
    if (node.getAttribute("translate") === "no") return true;
    if ((node as HTMLElement).isContentEditable) return true;
    node = node.parentElement;
  }
  return false;
}

type ViPattern = { pattern: RegExp; replace: string };

function installTranslator(
  dictionary: Map<string, string>,
  patterns: ViPattern[],
): () => void {
  const translateTextNode = (node: Text) => {
    const parent = node.parentElement;
    if (!parent || isSkipped(parent)) return;
    const raw = node.nodeValue;
    if (!raw) return;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 400) return;
    let replacement = dictionary.get(normalise(trimmed));
    if (!replacement) {
      for (const p of patterns) {
        if (p.pattern.test(trimmed)) {
          replacement = trimmed.replace(p.pattern, p.replace);
          break;
        }
      }
    }
    if (!replacement || replacement === trimmed) return;
    const start = raw.indexOf(trimmed);
    node.nodeValue =
      raw.slice(0, start) + replacement + raw.slice(start + trimmed.length);
  };

  const translateAttributes = (el: Element) => {
    if (isSkipped(el)) return;
    for (const name of ATTRIBUTES) {
      const value = el.getAttribute(name);
      if (!value) continue;
      const replacement = dictionary.get(normalise(value));
      if (replacement && replacement !== value) el.setAttribute(name, replacement);
    }
  };

  const translateTree = (root: Node) => {
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root as Text);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
      return;
    }
    const element = root as Element;
    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(element);

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
    );
    let current = walker.nextNode();
    while (current) {
      if (current.nodeType === Node.TEXT_NODE) {
        translateTextNode(current as Text);
      } else if (current.nodeType === Node.ELEMENT_NODE) {
        const el = current as Element;
        if (
          el.hasAttribute("placeholder") ||
          el.hasAttribute("title") ||
          el.hasAttribute("aria-label")
        ) {
          translateAttributes(el);
        }
      }
      current = walker.nextNode();
    }
  };

  const translateTitle = () => {
    const replacement = dictionary.get(normalise(document.title));
    if (replacement && replacement !== document.title) document.title = replacement;
  };

  translateTree(document.body);
  translateTitle();

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData") {
        if (record.target.nodeType === Node.TEXT_NODE) {
          translateTextNode(record.target as Text);
        }
      } else if (record.type === "attributes") {
        translateAttributes(record.target as Element);
      } else {
        record.addedNodes.forEach((node) => translateTree(node));
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRIBUTES],
  });

  return () => observer.disconnect();
}

export function UiTranslator({ lang }: { lang: string }) {
  useEffect(() => {
    if (lang !== "vi") return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const mod = await import("./vi");
      if (cancelled) return;
      const dictionary = new Map(
        Object.entries(mod.VI_DICTIONARY).map(([en, vi]) => [normalise(en), vi]),
      );
      cleanup = installTranslator(dictionary, mod.VI_PATTERNS ?? []);
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [lang]);

  return null;
}
