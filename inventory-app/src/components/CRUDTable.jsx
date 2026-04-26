import { useState } from "react";

export default function CRUDTable({
  title,
  columns,
  storageKey,
  defaultRow,
  selectOptions = {},
}) {
  const load = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
      return [];
    }
  };

  const [rows, setRows] = useState(load);
  const [form, setForm] = useState(defaultRow);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState(null);

  const save = (updated) => {
    setRows(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const openAdd = () => {
    setForm(defaultRow);
    setEditId(null);
    setShowModal(true);
  };
  const openEdit = (row) => {
    setForm(row);
    setEditId(row.id);
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (editId !== null) {
      save(rows.map((r) => (r.id === editId ? { ...form, id: editId } : r)));
    } else {
      save([...rows, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    save(rows.filter((r) => r.id !== id));
    setDeleteId(null);
  };

  const filtered = rows.filter((r) =>
    columns.some((c) =>
      String(r[c.key] || "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 w-64">
          <span className="text-gray-400 text-sm">🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="bg-transparent outline-none text-sm text-gray-700 w-full placeholder-gray-400"
          />
        </div>
        <button
          onClick={openAdd}
          className="bg-[#e8533a] hover:bg-[#d4472f] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2"
        >
          <span>＋</span> Add {title.replace(/s$/, "")}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  #
                </th>
                {columns.map((c) => (
                  <th
                    key={c.key}
                    className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider"
                  >
                    {c.label}
                  </th>
                ))}
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + 2}
                    className="text-center py-12 text-gray-300 text-sm"
                  >
                    No {title.toLowerCase()} found. Click "Add" to get started.
                  </td>
                </tr>
              ) : (
                filtered.map((row, i) => (
                  <tr
                    key={row.id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-gray-400 font-medium">
                      {i + 1}
                    </td>
                    {columns.map((c) => (
                      <td
                        key={c.key}
                        className="px-5 py-3.5 text-gray-700 font-medium"
                      >
                        {c.badge ? (
                          <span
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${getBadgeColor(row[c.key])}`}
                          >
                            {row[c.key]}
                          </span>
                        ) : (
                          row[c.key] || "—"
                        )}
                      </td>
                    ))}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEdit(row)}
                          className="px-3 py-1.5 bg-blue-50 text-blue-500 rounded-lg text-xs font-semibold hover:bg-blue-100 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteId(row.id)}
                          className="px-3 py-1.5 bg-red-50 text-[#e8533a] rounded-lg text-xs font-semibold hover:bg-red-100 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
            Showing {filtered.length} of {rows.length} {title.toLowerCase()}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-5 font-sora">
              {editId
                ? `Edit ${title.replace(/s$/, "")}`
                : `Add ${title.replace(/s$/, "")}`}
            </h2>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {columns.map((c) => (
                <div key={c.key}>
                  <label className="text-sm font-semibold text-gray-600 block mb-1.5">
                    {c.label}
                  </label>
                  {c.type === "select" ? (
                    <select
                      value={form[c.key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [c.key]: e.target.value })
                      }
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#e8533a] transition-colors"
                    >
                      <option value="">Select {c.label}</option>
                      {(selectOptions[c.key] || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={c.type || "text"}
                      value={form[c.key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [c.key]: e.target.value })
                      }
                      placeholder={`Enter ${c.label.toLowerCase()}`}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#e8533a] transition-colors placeholder-gray-300"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-200 text-gray-600 font-semibold py-3 rounded-xl text-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 bg-[#e8533a] hover:bg-[#d4472f] text-white font-semibold py-3 rounded-xl text-sm transition-colors"
              >
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
            <div className="text-4xl mb-3">🗑️</div>
            <h2 className="text-lg font-bold text-gray-900 mb-2 font-sora">
              Delete Item?
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 border border-gray-200 text-gray-600 font-semibold py-3 rounded-xl text-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 bg-[#e8533a] hover:bg-[#d4472f] text-white font-semibold py-3 rounded-xl text-sm transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getBadgeColor(value) {
  const v = String(value).toLowerCase();
  if (["active", "completed", "admin", "paid"].includes(v))
    return "bg-green-100 text-green-600";
  if (["inactive", "cancelled", "blocked"].includes(v))
    return "bg-red-100 text-red-500";
  if (["pending", "user", "partial"].includes(v))
    return "bg-yellow-100 text-yellow-600";
  if (["processing", "moderator"].includes(v))
    return "bg-blue-100 text-blue-500";
  return "bg-gray-100 text-gray-500";
}
