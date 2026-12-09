
import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./AdminSettings.css";

const AdminSettings = () => {
    const [profile, setProfile] = useState({
        name: "",
        email: "",
    });

    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [changingPassword, setChangingPassword] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get("/users/profile");

                const user = response.data.user || response.data;

                setProfile({
                    name: user.name || "",
                    email: user.email || "",
                });
            } catch (error) {
                alert(
                    error.response?.data?.message ||
                    "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleProfileChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const response = await axios.put(
                "/users/admin/profile",
                profile
            );

            alert(response.data.message || "Profile updated successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to update profile"
            );
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value,
        });
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        try {
            setChangingPassword(true);

            const response = await axios.put(
                "/users/admin/change-password",
                passwords
            );

            alert(response.data.message || "Password changed successfully");

            setPasswords({
                currentPassword: "",
                newPassword: "",
            });
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to change password"
            );
        } finally {
            setChangingPassword(false);
        }
    };

    if (loading) {
        return <div className="admin-loading">Loading settings...</div>;
    }

    return (
        <div className="admin-settings-page">
            <div className="settings-heading">
                <h1>Admin Settings</h1>
                <p>Manage your profile and account security</p>
            </div>

            <div className="settings-card">
                <h2>Profile Information</h2>
                <p>Update your administrator details</p>

                <form onSubmit={handleProfileSubmit}>
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleProfileChange}
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleProfileChange}
                        required
                    />

                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Profile"}
                    </button>
                </form>
            </div>

            <div className="settings-card">
                <h2>Change Password</h2>
                <p>Choose a strong password to secure your account</p>

                <form onSubmit={handlePasswordSubmit}>
                    <label>Current Password</label>
                    <input
                        type="password"
                        name="currentPassword"
                        value={passwords.currentPassword}
                        onChange={handlePasswordChange}
                        required
                    />

                    <label>New Password</label>
                    <input
                        type="password"
                        name="newPassword"
                        value={passwords.newPassword}
                        onChange={handlePasswordChange}
                        minLength="6"
                        required
                    />

                    <button
                        type="submit"
                        disabled={changingPassword}
                    >
                        {changingPassword
                            ? "Updating..."
                            : "Update Password"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminSettings;
