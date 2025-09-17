export const CO2_SAVED_PER_KWH = 0.4;

const createHousehold = (id) => {
  const generated = parseFloat((Math.random() * (10 - 2) + 2).toFixed(1));
  const consumed = parseFloat((Math.random() * (8 - 1) + 1).toFixed(1));
  return {
    id: `H${id}`,
    name: `Household ${id}`,
    type: 'Household',
    generated,
    consumed,
    surplus: Math.max(0, parseFloat((generated - consumed).toFixed(1))),
    demand: Math.max(0, parseFloat((consumed - generated).toFixed(1))),
    price: parseFloat((Math.random() * (15 - 5) + 5).toFixed(2)),
    wallet: parseFloat((Math.random() * (500 - 100) + 100).toFixed(2)),
    credits: 0,
    stats: { energySold: 0, energyBought: 0, moneyEarned: 0, moneySpent: 0, co2Saved: 0 }
  };
};

const createInstitution = (id) => {
  const generated = parseFloat((Math.random() * (200 - 50) + 50).toFixed(1));
  const consumed = parseFloat((Math.random() * (100 - 20) + 20).toFixed(1));
  return {
    id: `I${id}`,
    name: `Institution ${id}`,
    type: 'Institution',
    generated,
    consumed,
    surplus: Math.max(0, parseFloat((generated - consumed).toFixed(1))),
    demand: Math.max(0, parseFloat((consumed - generated).toFixed(1))),
    price: parseFloat((Math.random() * (12 - 3) + 3).toFixed(2)),
    wallet: parseFloat((Math.random() * (10000 - 2000) + 2000).toFixed(2)),
    credits: 0,
    stats: { energySold: 0, energyBought: 0, moneyEarned: 0, moneySpent: 0, co2Saved: 0 }
  };
};

export const initializeUsers = () => {
  const users = [];
  for (let i = 1; i <= 30; i++) users.push(createHousehold(i));
  for (let i = 1; i <= 5; i++) users.push(createInstitution(i));
  const player = users[Math.floor(Math.random() * users.length)];
  return { users, playerId: player.id };
};

export const simulateMarketPulse = (users) => {
  return users.map(user => {
    let { price, surplus, demand } = user;
    const priceChange = (Math.random() - 0.5) * 0.5;
    price = Math.max(2, parseFloat((user.price + priceChange).toFixed(2)));

    if (user.type === 'Household') {
      const energyChange = (Math.random() - 0.5) * 2;
      if (surplus > 0) {
        surplus = Math.max(0, parseFloat((user.surplus + energyChange).toFixed(1)));
        demand = 0;
      } else {
        demand = Math.max(0, parseFloat((user.demand - energyChange).toFixed(1)));
        surplus = 0;
      }
    }
    return { ...user, price, surplus, demand };
  });
};

export const calculateCo2Saved = (amount) => amount * CO2_SAVED_PER_KWH;
