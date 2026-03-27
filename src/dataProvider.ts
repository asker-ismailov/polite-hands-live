import type { DataProvider, LogicalFilter } from "@refinedev/core";

const generateId = (): string =>
  `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

const getStorageKey = (resource: string): string => `slms_${resource}`;

function getAll<T>(resource: string): T[] {
  try {
    const raw = localStorage.getItem(getStorageKey(resource));
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function setAll<T>(resource: string, data: T[]): void {
  localStorage.setItem(getStorageKey(resource), JSON.stringify(data));
}

export const localDataProvider: DataProvider = {
  getList: async ({ resource, pagination, filters, sorters }) => {
    let data = getAll<Record<string, unknown>>(resource);

    if (filters && filters.length > 0) {
      data = data.filter((item) =>
        (filters as LogicalFilter[]).every((filter) => {
          const val = item[filter.field];
          switch (filter.operator) {
            case "eq":
              return String(val) === String(filter.value);
            case "ne":
              return String(val) !== String(filter.value);
            case "contains":
              return String(val ?? "")
                .toLowerCase()
                .includes(String(filter.value).toLowerCase());
            case "in":
              return (
                Array.isArray(filter.value) &&
                filter.value.map(String).includes(String(val))
              );
            default:
              return true;
          }
        })
      );
    }

    if (sorters && sorters.length > 0) {
      const [sorter] = sorters;
      data = [...data].sort((a, b) => {
        const aVal = a[sorter.field];
        const bVal = b[sorter.field];
        if (aVal < bVal) return sorter.order === "asc" ? -1 : 1;
        if (aVal > bVal) return sorter.order === "asc" ? 1 : -1;
        return 0;
      });
    }

    const total = data.length;

    if (pagination && pagination.mode !== "off") {
      const current = pagination.current ?? 1;
      const pageSize = pagination.pageSize ?? 10;
      const start = (current - 1) * pageSize;
      data = data.slice(start, start + pageSize);
    }

    return { data, total };
  },

  getOne: async ({ resource, id }) => {
    const data = getAll<Record<string, unknown>>(resource);
    const record = data.find((item) => String(item["id"]) === String(id));
    if (!record) throw new Error(`Record "${id}" not found in "${resource}"`);
    return { data: record };
  },

  create: async ({ resource, variables }) => {
    const data = getAll<Record<string, unknown>>(resource);
    const newRecord = { ...(variables as object), id: generateId() };
    setAll(resource, [...data, newRecord]);
    return { data: newRecord };
  },

  update: async ({ resource, id, variables }) => {
    const data = getAll<Record<string, unknown>>(resource);
    const index = data.findIndex((item) => String(item["id"]) === String(id));
    if (index === -1)
      throw new Error(`Record "${id}" not found in "${resource}"`);
    const updated = { ...data[index], ...(variables as object) };
    data[index] = updated;
    setAll(resource, data);
    return { data: updated };
  },

  deleteOne: async ({ resource, id }) => {
    const data = getAll<Record<string, unknown>>(resource);
    const index = data.findIndex((item) => String(item["id"]) === String(id));
    if (index === -1)
      throw new Error(`Record "${id}" not found in "${resource}"`);
    const [deleted] = data.splice(index, 1);
    setAll(resource, data);
    return { data: deleted };
  },

  getMany: async ({ resource, ids }) => {
    const data = getAll<Record<string, unknown>>(resource);
    const idSet = new Set(ids.map(String));
    return { data: data.filter((item) => idSet.has(String(item["id"]))) };
  },

  getApiUrl: () => "localStorage",
};
