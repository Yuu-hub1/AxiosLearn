import { useEffect, useState } from "react";
import { getUsers } from "../../../../services/userService";

export default function Search() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      const fetchData = async () => {
        setLoading(true);
        try {
          const params = search ? { q: search } : {};
          const response = await getUsers(params);
          
          const userList = Array.isArray(response) ? response : response?.data || [];
          setUsers(userList);
        } catch (error) {
          console.error("Gagal mengambil data:", error);
          setUsers([]);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, 500); 

    return () => clearTimeout(delayDebounce);
  }, [search]); 

  return (
    <div className="flex w-full flex-col min-h-screen items-center justify-center p-4">
      <input
        type="text"
        placeholder="Cari nama pengguna..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md border border-slate-300 px-3 py-2 rounded-lg bg-white text-sm text-slate-700 focus:outline-blue-500 mb-4"
      />

      {loading ? (
        <div>Sabar....</div>
      ) : (
        <div className="w-full max-w-md rounded-2xl bg-slate-100/50 shadow-lg p-3">
          {users.length > 0 ? (
            users.map((user) => (
              <div className="my-3 border-b border-slate-200 pb-2 last:border-none" key={user.id}>
                <p className="text-slate-800">{user.name}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-sm text-slate-500">Data tidak ditemukan.</p>
          )}
        </div>
      )}
    </div>
  );
}
