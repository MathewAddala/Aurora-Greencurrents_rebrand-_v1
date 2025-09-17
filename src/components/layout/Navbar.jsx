import { useMarket } from '../../context/AppContext';
import { LayoutGrid, BarChart, Zap, BadgeIndianRupee } from 'lucide-react';

const Clock = () => {
    // For the demo, the time is fixed.
    const displayTime = "20:55 IST"; 
    return (
        <div className="text-sm text-text-secondary">
            Vaddeswaram | {displayTime}
        </div>
    );
};

const NavItem = ({ name, icon: Icon, targetPage }) => {
    const { page, setPage } = useMarket();
    const isActive = page === targetPage;
    return (
        <button onClick={() => setPage(targetPage)} className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-300 ${isActive ? 'bg-primary/10 text-primary shadow-glow-sm' : 'text-text-secondary hover:bg-card hover:text-text-primary'}`}>
            <Icon className="h-5 w-5" />
            <span className="hidden md:inline">{name}</span>
        </button>
    );
};

const Navbar = () => {
    const { player } = useMarket();

    return (
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-card-border">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <div className="text-xl font-bold text-primary animate-pulse">AURORA</div>
                    <div className="hidden sm:flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-sm text-green-400">Market LIVE</span>
                    </div>
                </div>
                <nav className="flex items-center space-x-2 md:space-x-4 bg-card p-1 rounded-lg border border-card-border">
                    <NavItem name="Marketplace" icon={LayoutGrid} targetPage="marketplace" />
                    <NavItem name="Leaderboard" icon={BarChart} targetPage="leaderboard" />
                    <NavItem name="My Stats" icon={Zap} targetPage="mystats" />
                </nav>
                <div className="flex items-center space-x-4">
                    <div className="hidden lg:block"><Clock /></div>
                    {player && (
                        <div className="flex items-center space-x-4 bg-card px-4 py-2 rounded-lg border border-card-border">
                            <div className="flex items-center space-x-2 text-sm">
                                <BadgeIndianRupee className="h-5 w-5 text-green-400" />
                                <span className="font-semibold text-white">{player.wallet.toFixed(2)}</span>
                            </div>
                            <div className="w-px h-6 bg-card-border"></div>
                            <div className="flex items-center space-x-2 text-sm">
                                <Zap className="h-5 w-5 text-yellow-400" />
                                <span className="font-semibold text-white">{player.credits.toFixed(1)} kWh</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
