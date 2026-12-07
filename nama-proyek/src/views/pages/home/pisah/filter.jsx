import { useEffect, useMemo, useState } from "react";
import { getUsers } from "../../../../services/userService";

export default function Filter() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCity, setSelectedCity] = useState("ALL");

  // 1. Ambil semua data user 1 kali saja saat komponen dimuat
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await getUsers();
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
  }, []);

  // 2. Ambil daftar kota unik dari seluruh data users
  const cities = useMemo(() => {
    return [
      "ALL",
      ...new Set(users.map((u) => u.address?.city).filter(Boolean)),
    ];
  }, [users]);

  // 3. Filter daftar user berdasarkan kota yang dipilih
  const filteredUsers = useMemo(() => {
    if (selectedCity === "ALL") return users;
    return users.filter((u) => u.address?.city === selectedCity);
  }, [users, selectedCity]);

  return (
    <div className="flex w-full flex-col min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md mb-4">
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="w-full border border-slate-300 px-3 py-2 rounded-lg bg-white text-sm text-slate-700 focus:outline-blue-500"
        >
          {cities.map((city) => (
            <option key={city} value={city}>
              {city === "ALL" ? "Semua Kota" : city}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div>Sabar....</div>
      ) : (
        <div className="w-full max-w-md rounded-2xl bg-slate-100/50 shadow-lg p-3">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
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
        </div>
      )}
    </div>
  );
}
