import { useEffect, useMemo, useState } from "react";
import { getUsers } from "../../../../services/userService";

const PAGE_SIZE = 3;

export default function Pagination() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalPages = Math.max(1, Math.ceil( users.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return users.slice(startIndex, startIndex + PAGE_SIZE);
  }, [users, currentPage]);

  return (
    <div className="flex w-full flex-col min-h-screen items-center justify-center p-4">
      {loading ? (
        <div>Sabar....</div>
      ) : (
        <div className="w-full max-w-md rounded-2xl bg-slate-100/50 shadow-lg p-3">
          {paginatedUsers.length > 0 ? (
            paginatedUsers.map((user) => (
              <div
                className="my-3 border-b border-slate-200 pb-2 last:border-none"
                key={user.id}
              >
                <p className="font-medium text-slate-800">{user.name}</p>
                <p className="text-xs text-slate-500">{user.address?.city}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-sm text-slate-500">Data tidak ditemukan.</p>
          )}

          {/* Kontrol Pagination */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-sm">
            <button
              type="button"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-slate-700 disabled:opacity-40"
            >
              Prev
            </button>

            <span className="text-slate-600">
              Halaman {currentPage} dari {totalPages}
            </span>

            <button
              type="button"
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-slate-700 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
