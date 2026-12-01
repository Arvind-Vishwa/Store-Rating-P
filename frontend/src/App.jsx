import { useAuth } from "./context/AuthContext";

function App() {
  const { user, loading, login, logout } = useAuth();

  if (loading) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <div className="card">
        <h1 className="page-title">Auth Context Test</h1>

        {user ? (
          <>
            <p>Logged in as: <b>{user.name}</b> ({user.role})</p>
            <br />
            <button className="btn btn-danger" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <p className="text-muted">Not logged in</p>
            <br />
            <button
              className="btn btn-primary"
              onClick={() => login("admin@storerating.com", "Admin@123")}
            >
              Test login as Admin
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;