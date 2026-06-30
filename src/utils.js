export function formatDate(isoString, locale = "en-EN") {
  const date = new Date(isoString);

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "2-digit",
  }).format(date);
}

export function formatXP(xp) {
    if (xp >= 1_000_000) return `${(xp / 1_000_000).toFixed(2)} MB`;
    if (xp >= 1_000) return `${(xp / 1_000).toFixed(1)} kB`;
    return `${xp} B`;
}

export function getModuleTransactions(transactions) {
  return transactions.filter(tr => {
    const isModule = tr.path.includes("module");
    const isNotPiscine =
      !tr.path.includes("piscine-js/") &&
      !tr.path.includes("piscine-ai/");

    return isModule && isNotPiscine;
  });
}

export function getModuleTransactionsResults(transactions) {
  const filtered = transactions.filter(tr => {
    const isNotGolangPiscine = !tr.path.includes("checkpoint-zero");
    const isModule = tr.path.includes("module");
    const isNotPiscine =
      !tr.path.includes("piscine-js") &&
      !tr.path.includes("piscine-ai");

    return isModule && isNotPiscine && isNotGolangPiscine;
  });

  // группируем по path + grade
  const map = new Map();

  for (const tr of filtered) {
    const key = `${tr.path}__${tr.grade}`;
    const existing = map.get(key);

    if (!existing || new Date(tr.createdAt) > new Date(existing.createdAt)) {
      map.set(key, tr);
    }
  }

  return Array.from(map.values());
}