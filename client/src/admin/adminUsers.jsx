
import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./AdminUsers.css";

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    // Fetch all users
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get("/users/admin/all");

            setUsers(response.data.users);
        } catch (error) {
            console.error("Fetch Users Error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to fetch users"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Search users
    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <div className="admin-loading">
                Loading users...
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-error">
                {error}
            </div>
        );
    }

    return (
        <div className="admin-users-page">

            {/* Header */}
            <div className="admin-users-header">
                <div>
                    <h1>Users Management</h1>
                    <p>Manage all registered customers</p>
                </div>

                <button onClick={fetchUsers}>
                    Refresh Users
                </button>
            </div>

            {/* Statistics */}
            <div className="user-stats-grid">
                <div className="user-stat-card">
                    <h3>Total Users</h3>
                    <h2>{users.length}</h2>
                </div>

                <div className="user-stat-card">
                    <h3>Customers</h3>
                    <h2>
                        {users.filter(
                            (user) => user.role === "User"
                        ).length}
                    </h2>
                </div>

                <div className="user-stat-card">
                    <h3>Admins</h3>
                    <h2>
                        {users.filter(
                            (user) => user.role === "admin"
                        ).length}
                    </h2>
                </div>
            </div>

            {/* Search */}
            <div className="users-toolbar">
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Users Table */}
            <div className="admin-users-table-container">
                <table className="admin-users-table">
                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="no-users">
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr key={user._id}>
                                    <td>
                                        #{user._id.slice(-6).toUpperCase()}
                                    </td>

                                    <td>
                                        <strong>{user.name}</strong>
                                    </td>

                                    <td>{user.email}</td>

                                    <td>
                                        <span
                                            className={`user-role ${user.role.toLowerCase()}`}
                                        >
                                            {user.role}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(
                                            user.createdAt
                                        ).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <button
                                            className="view-user-btn"
                                            onClick={() => setSelectedUser(user)}
                                        >
                                            View Details
                                        </button>
                                        <button
                                            className="delete-user-btn"
                                            onClick={() => handleDeleteUser(user._id, user.name)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                    <td colSpan="6" className="no-users">
                                        No users found
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            

{/* User Details Modal */}
{selectedUser && (
    <div
        className="user-modal-overlay"
        onClick={() => setSelectedUser(null)}
    >
        <div
            className="user-modal"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="user-modal-header">
                <div>
                    <h2>User Details</h2>
                    <p>Complete user information</p>
                </div>

                <button
                    className="close-user-modal"
                    onClick={() => setSelectedUser(null)}
                >
                    ×
                </button>
            </div>

            <div className="user-modal-body">

                <div className="user-avatar">
                    {selectedUser.name.charAt(0).toUpperCase()}
                </div>

                <div className="user-detail-section">
                    <h3>Personal Information</h3>

                    <p>
                        <strong>Name:</strong>{" "}
                        {selectedUser.name}
                    </p>

                    <p>
                        <strong>Email:</strong>{" "}
                        {selectedUser.email}
                    </p>

                    <p>
                        <strong>User ID:</strong>{" "}
                        {selectedUser._id}
                    </p>
                </div>

                <div className="user-detail-section">
                    <h3>Account Information</h3>

                    <p>
                        <strong>Role:</strong>{" "}
                        {selectedUser.role}
                    </p>

                    <p>
                        <strong>Joined Date:</strong>{" "}
                        {new Date(
                            selectedUser.createdAt
                        ).toLocaleString()}
                    </p>
                </div>

            </div>
        </div>
    </div>
)}


        </div>
    );
};

// Delete user
const handleDeleteUser = async (userId, userName) => {
    const confirmDelete = window.confirm(
        `Are you sure you want to delete ${userName}?`
    );

    if (!confirmDelete) {
        return;
    }

    try {
        await axios.delete(`/users/admin/${userId}`);

        alert("User deleted successfully!");

        // Refresh users list
        fetchUsers();

        // Close modal if deleted user was selected
        if (selectedUser?._id === userId) {
            setSelectedUser(null);
        }

    } catch (error) {
        console.error("Delete User Error:", error);

        alert(
            error.response?.data?.message ||
            "Failed to delete user"
        );
    }
};


export default AdminUsers;
