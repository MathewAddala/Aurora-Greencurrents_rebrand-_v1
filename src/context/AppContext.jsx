import { createContext, useState, useEffect, useCallback, useContext, useMemo } from 'react';
import { initializeUsers, simulateMarketPulse, calculateCo2Saved } from '../data/simulation';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [playerId, setPlayerId] = useState(null);
  const [tradeHistory, setTradeHistory] = useState([]);
  const [marketHistory, setMarketHistory] = useState([]);
  const [isTradeModalOpen, setTradeModalOpen] = useState(false);
  const [isSuccessModalOpen, setSuccessModalOpen] = useState(false);
  const [isOnboardingModalOpen, setOnboardingModalOpen] = useState(true);
  const [activeTrade, setActiveTrade] = useState(null);
  const [lastTrade, setLastTrade] = useState(null);
  const [page, setPage] = useState('home');

  // ... (calculateAveragePrice, useEffect hooks, and handleOpenTradeModal remain the same) ...
  const calculateAveragePrice = (userList) => {
    const sellers = userList.filter(u => u.surplus > 0);
    if (sellers.length === 0) return 0;
    const total = sellers.reduce((acc, user) => acc + user.price, 0);
    return parseFloat((total / sellers.length).toFixed(2));
  };
  
  useEffect(() => {
    const { users: initialUsers, playerId: initialPlayerId } = initializeUsers();
    setUsers(initialUsers);
    setPlayerId(initialPlayerId);
    setMarketHistory([{ timestamp: Date.now(), avgPrice: calculateAveragePrice(initialUsers) }]);
  }, []);

  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setUsers(prevUsers => {
          const newUsers = simulateMarketPulse(prevUsers);
          setMarketHistory(prevHistory => [...prevHistory.slice(-100), { timestamp: Date.now(), avgPrice: calculateAveragePrice(newUsers) }]);
          return newUsers;
      });
    }, 5000);
    return () => clearInterval(pulseInterval);
  }, []);
  
  const handleOpenTradeModal = useCallback((targetUserId, tradeType) => {
    const targetUser = users.find(u => u.id === targetUserId);
    if (targetUser) {
      setActiveTrade({ targetUser, tradeType });
      setTradeModalOpen(true);
    }
  }, [users]);

  const handleCloseTradeModal = useCallback(() => {
    setTradeModalOpen(false);
    setActiveTrade(null);
  }, []);
  
  const handleExecuteTrade = useCallback((amount) => {
    if (!activeTrade) return;
    const { targetUser, tradeType } = activeTrade;

    setUsers(prevUsers => {
        const newUsers = [...prevUsers];
        const playerIndex = newUsers.findIndex(u => u.id === playerId);
        const targetIndex = newUsers.findIndex(u => u.id === targetUser.id);
        
        // Make shallow copies to avoid direct mutation
        let player = { ...newUsers[playerIndex] };
        let target = { ...newUsers[targetIndex] };
        
        let buyer, seller;

        if (tradeType === 'buy') {
          buyer = player;
          seller = target;
        } else {
          buyer = target;
          seller = player;
        }

        const price = tradeType === 'buy' ? seller.price : player.price;
        const cost = amount * price;
        const co2Saved = calculateCo2Saved(amount);

        // THE CRITICAL FIX: Create new user objects with new stats objects
        const updatedBuyer = {
            ...buyer,
            wallet: buyer.wallet - cost,
            credits: buyer.credits + amount,
            stats: {
                ...buyer.stats,
                energyBought: buyer.stats.energyBought + amount,
                moneySpent: buyer.stats.moneySpent + cost,
                co2Saved: buyer.stats.co2Saved + co2Saved,
            }
        };

        const updatedSeller = {
            ...seller,
            wallet: seller.wallet + cost,
            surplus: tradeType === 'buy' ? seller.surplus - amount : seller.surplus,
            demand: tradeType === 'sell' ? seller.demand - amount : seller.demand,
            stats: {
                ...seller.stats,
                energySold: seller.stats.energySold + amount,
                moneyEarned: seller.stats.moneyEarned + cost,
            }
        };

        // Place the fully updated objects back into the new array
        if (tradeType === 'buy') {
            newUsers[playerIndex] = updatedBuyer;
            newUsers[targetIndex] = updatedSeller;
        } else {
            newUsers[targetIndex] = updatedBuyer;
            newUsers[playerIndex] = updatedSeller;
        }

        const newTrade = { 
          id: `T${Date.now()}`, 
          buyer: buyer.name, 
          buyerId: buyer.id, 
          seller: seller.name, 
          sellerId: seller.id, 
          amount, 
          price, 
          cost, 
          timestamp: new Date().toISOString(), 
          co2Saved 
        };

        setTradeHistory(prev => [newTrade, ...prev]);
        setLastTrade(newTrade);
        
        return newUsers;
    });

    handleCloseTradeModal();
    setTimeout(() => setSuccessModalOpen(true), 300);
  }, [activeTrade, playerId, users, handleCloseTradeModal]);
  
  const player = useMemo(() => users.find(u => u.id === playerId), [users, playerId]);

  const value = useMemo(() => ({
    users, player, playerId, tradeHistory, marketHistory, isTradeModalOpen, isSuccessModalOpen, 
    isOnboardingModalOpen, activeTrade, lastTrade, setOnboardingModalOpen, setSuccessModalOpen, 
    handleOpenTradeModal, handleCloseTradeModal, handleExecuteTrade, page, setPage 
  }), [
      users, player, playerId, tradeHistory, marketHistory, isTradeModalOpen, isSuccessModalOpen, 
      isOnboardingModalOpen, activeTrade, lastTrade, page, handleOpenTradeModal, handleCloseTradeModal, 
      handleExecuteTrade
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useMarket = () => useContext(AppContext);