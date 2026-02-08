import { ArrowRight, Activity, ShieldCheck, Globe2 } from "lucide-react";
import { PublicNavbar } from "../components/layouts/PublicNavbar";
import NewsImage from "@/assets/news-river.jpg";
import NewsWaterCsr from "@/assets/news-water-csr.png";
import NIRAChatbot from "@/components/NIRAChatbot";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

import WQIDashboardHero from "@/components/public/WQIDashboardHero";
import WaterContaminationTable from "@/components/public/WaterContaminationTable";

const LandingPage = () => {
    const { login, isAuthenticated } = useAuth();

    // Auto-login public user for chatbot access
    useEffect(() => {
        if (!isAuthenticated) {
            login({ email: 'public@gmail.com', password: '12345678' }).catch(console.error);
        }
    }, [isAuthenticated, login]);

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-blue-500/30">

            <PublicNavbar />

            {/* Chatbot Integration */}
            <NIRAChatbot />

            {/* Live WQI Dashboard Hero */}
            <WQIDashboardHero />

            {/* Stats/Features Grid */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-white/5">

                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Activity className="w-6 h-6 text-emerald-400" />,
                                title: "Real-time Monitoring",
                                desc: "Continuous tracking of water quality parameters across test sites."
                            },
                            {
                                icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
                                title: "Safety Standards",
                                desc: "Automated compliance checks against BIS and WHO guidelines."
                            },
                            {
                                icon: <Globe2 className="w-6 h-6 text-purple-400" />,
                                title: "Geospatial Mapping",
                                desc: "Interactive maps showing contamination hotspots and safe zones."
                            }
                        ].map((feature, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors shadow-sm dark:shadow-none">
                                <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-4">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* News Section */}
            <section className="py-24 container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-4">
                        <Activity className="w-4 h-4 animate-pulse" />
                        <span className="text-sm font-medium">Critical Environmental Alerts</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                        Latest Impact Reports
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* News Item 1 */}
                    <div className="flex flex-col group">
                        <div className="relative mb-6">
                            <div className="absolute -inset-2 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                            <div className="relative rounded-xl overflow-hidden aspect-video shadow-xl border border-slate-200 dark:border-white/10">

                                <img
                                    src={NewsImage}
                                    alt="Polluted River"
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold leading-tight group-hover:text-cyan-400 transition-colors">
                                81 Indian Rivers Show Extremely High Heavy Metal Concentration
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                                Recent studies reveal alarming levels of heavy metals in major river tributaries.
                                This contamination poses severe health risks to communities dependent on these
                                water sources for drinking and agriculture.
                            </p>
                            <a
                                href="https://www.downtoearth.org.in/rivers/81-indian-rivers-tributaries-have-extremely-high-concentration-of-one-or-more-heavy-metals"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-slate-900 dark:text-white font-medium hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors group/link mt-2"

                            >
                                Read Full Report
                                <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>

                    {/* News Item 2 */}
                    <div className="flex flex-col group">
                        <div className="relative mb-6">
                            <div className="absolute -inset-2 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                            <div className="relative rounded-xl overflow-hidden aspect-video shadow-xl border border-slate-200 dark:border-white/10">

                                <img
                                    src={NewsWaterCsr}
                                    alt="Child drinking water"
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold leading-tight group-hover:text-purple-400 transition-colors">
                                India’s Water Quality Challenge in 2025-26: Why CSR Must Shift Gears
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                                Analysis of emerging risks shows persistent water quality challenges.
                                Corporate Social Responsibility initiatives must pivot to address these
                                structural issues through sustainable, data-driven interventions.
                            </p>
                            <a
                                href="https://thecsruniverse.com/articles/india-s-water-quality-challenge-in-2025-26-what-the-data-shows-where-the-risks-persist-and-why-csr-must-shift-gears"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-slate-900 dark:text-white font-medium hover:text-purple-600 dark:hover:text-purple-400 transition-colors group/link mt-2"

                            >
                                Read Full Report
                                <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>



            {/* Water Contamination Rankings */}
            <WaterContaminationTable />

            {/* Simple Footer */}
            <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-200 dark:border-white/5">

                <p>© 2024 Nirmaya Groundwater Insight. All rights reserved.</p>
            </footer>
        </div >
    );
};

export default LandingPage;
