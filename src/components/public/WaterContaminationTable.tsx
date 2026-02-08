import { ArrowUpRight, Heart, Info } from "lucide-react";

interface CityData {
    rank: number;
    city: string;
    country: string;
    wqi: number;
    status: "Hazardous" | "Severe" | "Poor" | "Moderate" | "Good";
    standard: string;
}

const cities: CityData[] = [
    { rank: 1, city: "Faridabad", country: "India", wqi: 495, status: "Hazardous", standard: "33x above Standard" },
    { rank: 2, city: "Noida", country: "India", wqi: 479, status: "Hazardous", standard: "32x above Standard" },
    { rank: 3, city: "Greater Noida", country: "India", wqi: 468, status: "Hazardous", standard: "31x above Standard" },
    { rank: 4, city: "Gurgaon", country: "India", wqi: 468, status: "Hazardous", standard: "31x above Standard" },
    { rank: 5, city: "New Delhi", country: "India", wqi: 464, status: "Hazardous", standard: "31x above Standard" },
    { rank: 6, city: "Palwal", country: "India", wqi: 447, status: "Hazardous", standard: "30x above Standard" },
    { rank: 7, city: "Jaunpur", country: "India", wqi: 414, status: "Hazardous", standard: "28x above Standard" },
    { rank: 8, city: "Bulandshahr", country: "India", wqi: 412, status: "Hazardous", standard: "27x above Standard" },
    { rank: 9, city: "Ghaziabad", country: "India", wqi: 394, status: "Severe", standard: "26x above Standard" },
    { rank: 10, city: "Sonipat", country: "India", wqi: 387, status: "Severe", standard: "26x above Standard" },
];

const getStatusColor = (status: string) => {
    switch (status) {
        case "Hazardous": return "text-red-500";
        case "Severe": return "text-purple-500";
        case "Poor": return "text-orange-500";
        default: return "text-green-500";
    }
};

const getProgressColor = (status: string) => {
    switch (status) {
        case "Hazardous": return "#ef4444"; // red-500
        case "Severe": return "#a855f7"; // purple-500
        case "Poor": return "#f97316"; // orange-500
        default: return "#22c55e"; // green-500
    }
};

export const WaterContaminationTable = () => {
    return (
        <section className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-white/5">

            <div className="container mx-auto px-6">

                {/* Header Cards */}
                <div className="flex flex-col md:flex-row gap-6 mb-12">
                    <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-white/5 relative overflow-hidden group cursor-pointer hover:border-slate-300 dark:hover:border-white/10 transition-colors">
                        <div className="relative z-10">
                            <p className="text-red-400 font-medium mb-1">World's Most Contaminated</p>
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">City Rankings (2025)</h3>
                                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
                    </div>

                    <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-white/5 relative overflow-hidden group cursor-pointer hover:border-slate-300 dark:hover:border-white/10 transition-colors">
                        <div className="relative z-10">
                            <p className="text-red-400 font-medium mb-1">World's Most Contaminated</p>
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Country Rankings (2025)</h3>
                                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
                    </div>
                </div>

                {/* Table */}
                <div className="bg-slate-50 dark:bg-slate-800/30 rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden">
                    {/* Table Header */}
                    <div className="grid grid-cols-12 gap-4 p-6 border-b border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 text-sm font-medium">

                        <div className="col-span-1">Rank</div>
                        <div className="col-span-3">Most Contaminated Cities</div>
                        <div className="col-span-2 text-center">WQI</div>
                        <div className="col-span-2">WQI Status</div>
                        <div className="col-span-3">
                            <div className="flex items-center gap-2">
                                Standard Value <Info className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="col-span-1 text-center">Follow</div>
                    </div>

                    {/* Table Body */}
                    <div className="divide-y divide-slate-200 dark:divide-white/5">
                        {cities.map((city) => (
                            <div key={city.rank} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group">
                                <div className="col-span-1 text-slate-500 dark:text-slate-400 font-medium pl-2">{city.rank}.</div>


                                <div className="col-span-3 flex items-center gap-3">
                                    <img
                                        src={`https://flagcdn.com/w40/${city.country === 'India' ? 'in' : 'us'}.png`}
                                        alt={city.country}
                                        className="w-6 h-4 rounded-sm object-cover"
                                    />
                                    <span className="text-slate-800 dark:text-slate-200 font-medium group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                        {city.city}, {city.country}
                                    </span>
                                </div>

                                <div className="col-span-2 flex justify-center">
                                    <div className="relative w-12 h-12 flex items-center justify-center">
                                        <svg className="w-full h-full -rotate-90">
                                            <circle
                                                cx="24"
                                                cy="24"
                                                r="20"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                                fill="none"
                                                className="text-slate-200 dark:text-slate-700"
                                            />
                                            <circle
                                                cx="24"
                                                cy="24"
                                                r="20"
                                                stroke={getProgressColor(city.status)}
                                                strokeWidth="3"
                                                fill="none"
                                                strokeDasharray="125.6"
                                                strokeDashoffset={125.6 - (125.6 * (city.wqi / 500))}
                                                className="transition-all duration-1000 ease-out"
                                            />
                                        </svg>
                                        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-900 dark:text-white">
                                            {city.wqi}
                                        </span>
                                    </div>
                                </div>

                                <div className={`col-span-2 font-medium ${getStatusColor(city.status)}`}>
                                    {city.status}
                                </div>

                                <div className="col-span-3 text-red-400 font-medium">
                                    {city.standard}
                                </div>

                                <div className="col-span-1 flex justify-center">
                                    <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 text-slate-400 hover:text-rose-500 transition-all">
                                        <Heart className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer Link */}
                    <div className="p-4 border-t border-slate-200 dark:border-white/5 text-right">
                        <a href="#" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center justify-end gap-2">
                            View Full Rankings <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WaterContaminationTable;
