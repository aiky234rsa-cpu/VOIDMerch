import { useState, useMemo } from "react";

export function useVariantPicker(variants = []) {
    const [pickedSize, setPickedSize] = useState("");
    const [pickedColor, setPickedColor] = useState("");

    const inStock = useMemo(() => variants.filter((v) => v.stock > 0), [variants]);

    const sizes = useMemo(() => {
        const map = new Map();
        inStock.forEach((v) => {
            if (v.size) map.set(v.size, v.size_order ?? 0);
        });
        return [...map.entries()].sort((a, b) => a[1] - b[1]).map(([label]) => label);
    }, [inStock]);

    const colors = useMemo(
        () => [...new Set(inStock.map((v) => v.color).filter(Boolean))],
        [inStock]
    );

    const sizeAvailable = (s) =>
        inStock.some((v) => v.size === s && (!pickedColor || v.color === pickedColor));

    const colorAvailable = (c) =>
        inStock.some((v) => v.color === c && (!pickedSize || v.size === pickedSize));

    const ready =
        (sizes.length === 0 || pickedSize) && (colors.length === 0 || pickedColor);

    const selectedVariant = ready
        ? inStock.find(
              (v) =>
                  (sizes.length === 0 || v.size === pickedSize) &&
                  (colors.length === 0 || v.color === pickedColor)
          ) ?? null
        : null;

    return {
        inStock,
        sizes,
        colors,
        pickedSize,
        pickedColor,
        toggleSize: (s) => setPickedSize((cur) => (cur === s ? "" : s)),
        toggleColor: (c) => setPickedColor((cur) => (cur === c ? "" : c)),
        sizeAvailable,
        colorAvailable,
        selectedVariant,
    };
}