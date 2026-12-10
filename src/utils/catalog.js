/** Filtra y ordena el catálogo. Función pura para poder probarla. */
export function filterProducts(products, { q = "", color = "Todos", sort = "featured" } = {}) {
  const query = q.trim().toLowerCase();
  const list = products.filter((p) => {
    const text = `${p.name} ${p.color} ${p.short}`.toLowerCase();
    return (color === "Todos" || p.color === color) && text.includes(query);
  });

  const sorters = {
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    name: (a, b) => `${a.name} ${a.color}`.localeCompare(`${b.name} ${b.color}`),
  };
  return sorters[sort] ? [...list].sort(sorters[sort]) : list;
}

export const colorOptions = (products) => ["Todos", ...new Set(products.map((p) => p.color))];
