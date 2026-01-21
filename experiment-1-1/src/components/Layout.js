import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/users">Users</Link> |{" "}
        <Link to="/form">Register (Form)</Link> {/* New Link Added */}
      </nav>
      <hr />
      <Outlet />
    </div>
  );
};

export default Layout;