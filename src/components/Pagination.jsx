export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-3 mt-6">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="border px-3 py-1 rounded text-sm disabled:opacity-50"
      >
        Prev
      </button>

      <span className="text-sm">
        Page {page} / {totalPages}
      </span>

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="border px-3 py-1 rounded text-sm disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
