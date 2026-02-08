import { Link, useNavigate } from "react-router-dom";
import { Droplets } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { SubscriptionModal } from "@/components/public/SubscriptionModal";
import { LocationSearchBar } from "@/components/public/LocationSearchBar";
import { LanguageSelector } from "@/components/common/LanguageSelector";
import { ModeToggle } from "@/components/mode-toggle";


export const PublicNavbar = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLoginClick = async (e: React.MouseEvent) => {
        e.preventDefault();
        if (user?.role === 'public') {
            await logout();
        }
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md dark:bg-slate-900/80 dark:border-white/10">

            <div className="container mx-auto px-6 h-20 flex items-center justify-between gap-8">
                {/* Logo Section */}
                <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
                        <Droplets className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200">
                        NIRMAYA
                    </span>
                </div>

                {/* Center Search Bar */}
                <div className="flex-1 max-w-xl mx-4 hidden md:block">
                    <LocationSearchBar />
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="hidden sm:block">
                        <LanguageSelector />
                    </div>

                    <ModeToggle />

                    <div className="h-6 w-px bg-border dark:bg-white/10 mx-1 hidden sm:block" />



                    <SubscriptionModal />

                    <button
                        onClick={handleLoginClick}
                        className="px-6 py-2.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl active:scale-95 whitespace-nowrap"
                    >
                        Login Portal
                    </button>
                </div>
            </div>
        </nav>
    );
};
