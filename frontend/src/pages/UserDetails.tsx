
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const UserDetails = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) {
        return null; // The ProtectedRoute component will handle redirection
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] opacity-50 point-events-none"></div>

            <Card className="w-full max-w-lg relative z-10 border-indigo-500/20 bg-gray-900/80 mt-10">
                <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
                    <h1 className="text-2xl font-bold text-white">Profile Overview</h1>
                    <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xl font-bold text-white shadow-lg">
                        {user.firstName[0]}{user.lastName[0]}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50">
                        <p className="text-sm text-gray-400">First Name</p>
                        <p className="text-lg font-medium text-white mt-1">{user.firstName}</p>
                    </div>

                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50">
                        <p className="text-sm text-gray-400">Last Name</p>
                        <p className="text-lg font-medium text-white mt-1">{user.lastName}</p>
                    </div>

                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50">
                        <p className="text-sm text-gray-400">Email Address</p>
                        <p className="text-lg font-medium text-white mt-1">{user.email}</p>
                    </div>
                </div>

                <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="mt-8 border-red-900/50 text-red-400 hover:bg-red-950/30 hover:text-red-300"
                >
                    Sign Out
                </Button>
            </Card>
        </div>
    );
};
