import { useEffect, useMemo, useState } from "react";
import { getUsers } from "../../../../services/userService";

export default function Sort() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [sortOrder, setSortOrder] = useState('Default')

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const data = await getUsers();
                setUsers(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [])

    const sortedUsers = useMemo(() => {
        // Selalu salin array [...users] karena .sort() mengubah array asli
        const copiedUsers = [...users];

        if (sortOrder === "ASC") {
            return copiedUsers.sort((a, b) => a.name.localeCompare(b.name));
        }
        if (sortOrder === "DESC") {
            return copiedUsers.sort((a, b) => b.name.localeCompare(a.name));
        }
        return copiedUsers; // DEFAULT
    }, [users, sortOrder]);

    return (
        <>
            <div className="flex w-full flex-col min-h-screen items-center justify-center">
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="w-full max-w-md border border-slate-300 px-3 py-2 rounded-lg bg-white text-sm text-slate-700 focus:outline-blue-500"
                >
                    <option value="DEFAULT">Urutan Default</option>
                    <option value="ASC">Nama (A - Z)</option>
                    <option value="DESC">Nama (Z - A)</option>
                </select>
            {loading ? 
                <div>
                    Sabar....
                </div>
            :
                <div className="rounded-2xl bg-slate-100/50 shadow-lg p-3">
                    {sortedUsers.map((user) => (
                        <div className="my-5" key={user.id} >
                <p>{user.name}</p>
                        </div>
                    ))}
                </div>
                }
            </div>
        </>
    )
}