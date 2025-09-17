import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useMarket } from '../context/AppContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Leaf, BadgeIndianRupee, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const StatCard = ({ title, value, unit, icon: Icon }) => (
    <div className="bg-card border border-card-border rounded-lg p-6 flex items-center space-x-4">
        <div className="p-3 bg-primary/10 rounded-full">
            <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
            <p className="text-text-secondary text-sm">{title}</p>
            <p className="text-2xl font-bold text-white">
                {value} <span className="text-lg text-text-secondary">{unit}</span>
            </p>
        </div>
    </div>
);

const MyStats = () => {
    const { player, tradeHistory, marketHistory } = useMarket();
    // NEW: State for search and pagination
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const TRADES_PER_PAGE = 5;

    // NEW: Memoized filtering for performance
    const filteredTrades = useMemo(() => {
        const playerTrades = tradeHistory.filter(t => t.buyerId === player?.id || t.sellerId === player?.id);
        if (!searchTerm) return playerTrades;
        return playerTrades.filter(trade =>
            trade.seller.toLowerCase().includes(searchTerm.toLowerCase()) ||
            trade.buyer.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [tradeHistory, player, searchTerm]);

    // NEW: Pagination logic
    const totalPages = Math.ceil(filteredTrades.length / TRADES_PER_PAGE);
    const paginatedTrades = filteredTrades.slice((currentPage - 1) * TRADES_PER_PAGE, currentPage * TRADES_PER_PAGE);

    if (!player) return <div>Loading player data...</div>;

    return (
        <motion.div 
            key="mystats" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }} 
            transition={{ duration: 0.5 }} 
            className="space-y-12"
        >
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-white">My Stats & Market Intel</h1>
                <p className="text-text-secondary mt-2">Track your personal performance and analyze market trends.</p>
            </div>

            <section>
                <h2 className="text-2xl font-semibold text-white mb-6">Personal Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Earnings" value={player.stats.moneyEarned.toFixed(2)} unit="₹" icon={TrendingUp} />
                    <StatCard title="Total Spent" value={player.stats.moneySpent.toFixed(2)} unit="₹" icon={TrendingDown} />
                    <StatCard title="Total CO2 Saved" value={player.stats.co2Saved.toFixed(1)} unit="kg" icon={Leaf} />
                    <StatCard title="Net Profit" value={(player.stats.moneyEarned - player.stats.moneySpent).toFixed(2)} unit="₹" icon={BadgeIndianRupee} />
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-semibold text-white mb-6">Market Price Trend (₹/kWh)</h2>
                <div className="h-80 bg-card border border-card-border rounded-lg p-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={marketHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00f6ff" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#00f6ff" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="timestamp" tickFormatter={(time) => new Date(time).toLocaleTimeString()} stroke="#a3a3a3" />
                            <YAxis stroke="#a3a3a3" />
                            <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #333' }} />
                            <Area type="monotone" dataKey="avgPrice" stroke="#00f6ff" fillOpacity={1} fill="url(#colorPrice)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </section>

            {/* UPDATED: My Recent Trades section */}
            <section>
                <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-white">My Recent Trades</h2>
                    {/* NEW: Search Input */}
                    <div className="relative mt-4 md:mt-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
                        <input
                            type="text"
                            placeholder="Search by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-64 pl-10 pr-4 py-2 bg-card border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>
                <div className="bg-card border border-card-border rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-card-border/20">
                                <tr>
                                    <th className="p-4 text-sm font-semibold text-text-secondary">Type</th>
                                    <th className="p-4 text-sm font-semibold text-text-secondary hidden md:table-cell">Timestamp</th>
                                    <th className="p-4 text-sm font-semibold text-text-secondary">Counterparty</th>
                                    <th className="p-4 text-sm font-semibold text-text-secondary text-right">Amount</th>
                                    <th className="p-4 text-sm font-semibold text-text-secondary text-right">Total Cost</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedTrades.map((trade) => (
                                    <tr key={trade.id} className="border-t border-card-border hover:bg-white/5">
                                        <td className="p-4">
                                            {trade.buyerId === player.id ? 
                                                <span className="font-semibold text-green-400">BUY</span> : 
                                                <span className="font-semibold text-red-400">SELL</span>}
                                        </td>
                                        <td className="p-4 text-text-secondary hidden md:table-cell">{new Date(trade.timestamp).toLocaleString()}</td>
                                        <td className="p-4">{trade.buyerId === player.id ? trade.seller : trade.buyer}</td>
                                        <td className="p-4 text-right">{trade.amount.toFixed(1)} kWh</td>
                                        <td className="p-4 text-right font-semibold">₹{trade.cost.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* NEW: Pagination Controls */}
                    <div className="flex justify-between items-center p-4 border-t border-card-border">
                        <span className="text-sm text-text-secondary">
                            Showing {paginatedTrades.length} of {filteredTrades.length} trades
                        </span>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/10"
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <span className="text-sm font-semibold">Page {currentPage} of {totalPages}</span>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/10"
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default MyStats;
