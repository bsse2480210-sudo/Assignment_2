import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">User Directory</h1>

      {loading && <Loader message="Loading users..." />}
      {error && <ErrorMessage message={error} />}

      <div className="row g-4">
        {users.map((user) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={user.id}>
            <UserCard user={user} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsersPage;