import { motion } from 'framer-motion';
import { useMarket } from '../../context/AppContext';
import { CheckCircle } from 'lucide-react';

const SuccessModal = () => {
    const { isSuccessModalOpen, setSuccessModalOpen, lastTrade, playerId } = useMarket();

    if (!isSuccessModalOpen || !lastTrade) return null;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.8, y: 50, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } }} exit={{ scale: 0.8, y: -50, opacity: 0 }} className="bg-card border border-green-500/50 rounded-lg w-full max-w-sm p-8 m-4 text-white text-center space-y-4 shadow-glow-md shadow-green-500/30">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }} transition={{ delay: 0.2, type: 'spring' }}>
                    <CheckCircle className="h-16 w-16 text-green-400 mx-auto" />
                </motion.div>
                <h2 className="text-2xl font-bold">Trade Confirmed!</h2>
                <p className="text-text-secondary">You successfully {lastTrade.buyerId === playerId ? 'bought' : 'sold'} {lastTrade.amount.toFixed(1)} kWh.</p>
                <div className="p-4 bg-green-500/10 rounded-lg">
                    <p className="text-text-secondary text-sm">Environmental Impact</p>
                    <p className="text-2xl font-bold text-green-300">You just helped save {lastTrade.co2Saved.toFixed(2)} kg of CO₂!</p>
                </div>
                <button onClick={() => setSuccessModalOpen(false)} className="w-full py-2 bg-primary text-background font-bold rounded-lg transition-all hover:bg-primary/80">Awesome!</button>
            </motion.div>
        </motion.div>
    );
};

export default SuccessModal;
