import { useRef } from "react";
import { MagnifyingGlass, Funnel, SortAscending, X } from "@phosphor-icons/react";
import Select from "../common/Select";

const statusOptions = [
  { value: "All", label: "All Statuses" },
  { value: "To Do", label: "To Do" },
  { value: "In Progress", label: "In Progress" },
  { value: "Completed", label: "Completed" },
];

const priorityOptions = [
  { value: "All", label: "All Priorities" },
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
];

const sortOptions = [
  { value: "dueDate-asc", label: "Due Date (Earliest)" },
  { value: "dueDate-desc", label: "Due Date (Latest)" },
  { value: "priority-desc", label: "Priority (High to Low)" },
  { value: "priority-asc", label: "Priority (Low to High)" },
];

/* Search + combined filters + sorting controls.
   All state lives in the Tasks page; filtering/sorting math uses useMemo there. */
export default function TaskFilters({ filters, onChange, courses }) {
  const searchRef = useRef(null);

  const setVal = (key) => (value) => onChange({ ...filters, [key]: value });

  const courseOptions = [
    { value: "All", label: "All Courses" },
    ...courses.map((c) => ({ value: c.id, label: c.name })),
  ];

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
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </div>

      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <Funnel size={16} weight="duotone" style={{ color: "var(--text-muted)" }} />
        <Select
          value={filters.status}
          onChange={setVal("status")}
          options={statusOptions}
          ariaLabel="Filter by status"
          style={{ minWidth: 148 }}
        />

        <Select
          value={filters.priority}
          onChange={setVal("priority")}
          options={priorityOptions}
          ariaLabel="Filter by priority"
          style={{ minWidth: 146 }}
        />

        <Select
          value={filters.courseId}
          onChange={setVal("courseId")}
          options={courseOptions}
          ariaLabel="Filter by course"
          style={{ minWidth: 160 }}
        />
      </div>

      <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <SortAscending size={16} weight="duotone" style={{ color: "var(--text-muted)" }} />
        <Select
          value={filters.sortBy}
          onChange={setVal("sortBy")}
          options={sortOptions}
          ariaLabel="Sort tasks"
          style={{ minWidth: 196 }}
        />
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
