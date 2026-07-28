import { useEffect, useState } from "react";
import { getProfile } from "../../services/userService";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const [profile, setProfile] = useState(null);

    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const data = await getProfile();
            setProfile(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (!profile) {
        return (
            <div className="p-8">
                Loading...
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto p-8">

            <div className="bg-white rounded-2xl shadow-lg p-8">

                <div className="flex items-center gap-6">

                    <div className="w-24 h-24 rounded-full bg-indigo-600 text-white flex items-center justify-center text-4xl font-bold">
                        {profile.full_name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold">
                            {profile.full_name}
                        </h1>

                        <p className="text-gray-500">
                            {profile.email}
                        </p>

                        <p className="text-sm text-gray-400 mt-2">
                            Joined:
                            {" "}
                            {new Date(profile.created_at).toLocaleDateString()}
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    <div className="bg-green-100 rounded-xl p-6">
                        <h2 className="text-gray-500">
                            Total Income
                        </h2>

                        <p className="text-3xl font-bold text-green-700">
                            ₹{profile.total_income}
                        </p>
                    </div>

                    <div className="bg-red-100 rounded-xl p-6">
                        <h2 className="text-gray-500">
                            Total Expense
                        </h2>

                        <p className="text-3xl font-bold text-red-700">
                            ₹{profile.total_expense}
                        </p>
                    </div>

                    <div className="bg-blue-100 rounded-xl p-6">
                        <h2 className="text-gray-500">
                            Savings
                        </h2>

                        <p className="text-3xl font-bold text-blue-700">
                            ₹{profile.savings}
                        </p>
                    </div>

                </div>

                <div className="mt-10">

                    <button
                        onClick={handleLogout}
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </div>
    );
}