"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type StudentFiltersProps = {
  gradeLevels: string[];
  schoolYears: string[];
  cities: string[];
};

export function StudentFilters({ gradeLevels, schoolYears, cities }: StudentFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchValue, setSearchValue] = useState(searchParams.get("search") ?? "");
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentGrade = searchParams.get("grade") ?? "";
  const currentYear = searchParams.get("year") ?? "";
  const currentCity = searchParams.get("city") ?? "";
  const hasActiveFilters = Boolean(
    searchParams.get("search") || currentGrade || currentYear || currentCity,
  );

  // Push a fresh URL with the given overrides applied on top of current
  // filters, always resetting to page 1 since the result set changed.
  function updateFilters(overrides: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("status");

    for (const [key, value] of Object.entries(overrides)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }
    params.delete("page");

    router.push(`/students?${params.toString()}`);
  }

  // Debounce the free-text search so it doesn't navigate on every keystroke.
  function handleSearchChange(value: string) {
    setSearchValue(value);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      updateFilters({ search: value.trim() });
    }, 500);
  }

  function submitSearch() {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    updateFilters({ search: searchValue.trim() });
  }

  function clearSearch() {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    setSearchValue("");
    updateFilters({ search: "" });
  }

  // Keep the input in sync if the URL changes some other way (e.g. Clear filters link).
  useEffect(() => {
    const urlSearch = searchParams.get("search") ?? "";
    const timer = setTimeout(() => setSearchValue(urlSearch), 0);
    return () => clearTimeout(timer);
  }, [searchParams]);

  useEffect(() => {
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, []);

  return (
    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:flex xl:items-end">
      <form
        className="relative md:col-span-2 xl:min-w-[18rem] xl:max-w-md xl:flex-1"
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch();
        }}
      >
        <label className="sr-only" htmlFor="student-search">Search students</label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
        />
        <input
          id="student-search"
          type="search"
          value={searchValue}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-11 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          placeholder="Search by name or child code"
        />
        {searchValue && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={clearSearch}
            className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        )}
      </form>

      {[
        { label: "Grade", value: currentGrade, options: gradeLevels, key: "grade", empty: "All grades" },
        { label: "School year", value: currentYear, options: schoolYears, key: "year", empty: "All school years" },
        { label: "City/Municipality", value: currentCity, options: cities, key: "city", empty: "All cities" },
      ].map((filter) => (
        <label key={filter.key} className="grid gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          {filter.label}
          <select
            value={filter.value}
            onChange={(e) => updateFilters({ [filter.key]: e.target.value })}
            className="h-11 min-w-36 rounded-xl border border-slate-200 bg-white px-3 text-sm font-normal normal-case tracking-normal text-slate-700 outline-none transition hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          >
            <option value="">{filter.empty}</option>
            {filter.options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
      ))}

      {hasActiveFilters && (
        <button
          type="button"
          onClick={() => {
            if (debounceTimer.current) clearTimeout(debounceTimer.current);
            setSearchValue("");
            updateFilters({ search: "", grade: "", year: "", city: "" });
          }}
          className="h-11 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 md:col-span-2 xl:col-auto"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
