import { Search, LocateFixed } from "lucide-react";
import { cn } from "@/lib/utils";

interface LocationSearchBarProps {
    className?: string;
    onLocateClick?: () => void;
}

export const LocationSearchBar = ({ className, onLocateClick }: LocationSearchBarProps) => {
    return (
        <div className={cn("relative w-full max-w-md group", className)}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
            </div>

            <input
                type="text"
                placeholder="Search any Location, City, State or Country"
                className="w-full h-10 pl-10 pr-10 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 text-slate-900 dark:text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm"
            />

            <button
                onClick={onLocateClick}
                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 text-blue-500/80 transition-colors"
                title="Locate Me"
            >
                <LocateFixed className="h-5 w-5" />
            </button>
        </div>
    );
};
