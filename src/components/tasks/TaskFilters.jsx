import { useRef } from "react";
import { MagnifyingGlass, Funnel, SortAscending, X } from "@phosphor-icons/react";

/* Search + combined filters + sorting controls.
   All state lives in the Tasks page; filtering/sorting math uses useMemo there. */
export default function TaskFilters({ filters, onChange, courses }) {
  const searchRef = useRef(null);

  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  const isFiltered =
    filters.search ||
    filters.status !== "All" ||
    filters.priority !== "All" ||
    filters.courseId !== "All";

  return (
    <div className="filters-bar">
      <div
        style={{
          position: "relative",
          flex: "1 1 220px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <MagnifyingGlass
          size={16}
          weight="bold"
          style={{
            position: "absolute",
            left: 12,
            color: "var(--text-muted)",
            pointerEvents: "none",
          }}
        />
        <input
          ref={searchRef}
          className="search-input"
          style={{ width: "100%", paddingLeft: 36 }}
          placeholder="Search tasks by title..."
          value={filters.search}
          onChange={set("search")}
        />
      </div>

      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <Funnel size={16} weight="duotone" style={{ color: "var(--text-muted)" }} />
        <select value={filters.status} onChange={set("status")} aria-label="Filter by status">
          <option value="All">All Statuses</option>
          <option>To Do</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <select value={filters.priority} onChange={set("priority")} aria-label="Filter by priority">
          <option value="All">All Priorities</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select value={filters.courseId} onChange={set("courseId")} aria-label="Filter by course">
          <option value="All">All Courses</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <SortAscending size={16} weight="duotone" style={{ color: "var(--text-muted)" }} />
        <select value={filters.sortBy} onChange={set("sortBy")} aria-label="Sort tasks">
          <option value="dueDate-asc">Due Date (Earliest)</option>
          <option value="dueDate-desc">Due Date (Latest)</option>
          <option value="priority-desc">Priority (High to Low)</option>
          <option value="priority-asc">Priority (Low to High)</option>
        </select>
      </div>

      {isFiltered && (
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={() => {
            onChange({
              search: "",
              status: "All",
              priority: "All",
              courseId: "All",
              sortBy: filters.sortBy,
            });
            searchRef.current?.focus();
          }}
        >
          <X size={14} weight="bold" />
          Clear
        </button>
      )}
    </div>
  );
}
