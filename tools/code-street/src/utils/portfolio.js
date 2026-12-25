export const getPortfolio = () => {
  const stored = localStorage.getItem('my_portfolio');
  if (!stored) return [];

  try {
    const parsed = JSON.parse(stored);
    // Migration: If array of numbers (legacy format), convert to objects
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'number') {
       const migrated = parsed.map(id => ({ id, shares: 1, avgPrice: 0, type: 'long' }));
       localStorage.setItem('my_portfolio', JSON.stringify(migrated));
       return migrated;
    }
    return Array.isArray(parsed) ? parsed.map(p => ({ ...p, type: p.type || 'long' })) : [];
  } catch (e) {
    console.error("Portfolio parse error", e);
    return [];
  }
};

export const addToPortfolio = (id, shares, price, type = 'long') => {
    const portfolio = getPortfolio();
    const index = portfolio.findIndex(p => p.id === parseInt(id) && (p.type || 'long') === type);

    const s = parseFloat(shares);
    const p = parseFloat(price);

    if (index >= 0) {
        // Update existing position with average cost basis
        const existing = portfolio[index];
        const oldTotal = existing.shares * existing.avgPrice;
        const newTotal = s * p;
        const totalShares = existing.shares + s;

        portfolio[index] = {
            ...existing,
            shares: totalShares,
            avgPrice: (oldTotal + newTotal) / totalShares
        };
    } else {
        // New position
        portfolio.push({
            id: parseInt(id),
            shares: s,
            avgPrice: p,
            type: type
        });
    }

    localStorage.setItem('my_portfolio', JSON.stringify(portfolio));
    return portfolio;
};

const ETF_FEE = 0.05; // same underwriting fee POST /api/etfs/buy keeps from the amount

/** Shares and cost of an index position. Entries saved before `indexed` existed held dollars at $1 a share. */
export const etfPosition = (holding, price) => {
    if (holding.indexed) return { shares: holding.shares, avgPrice: holding.avgPrice };
    return { shares: holding.shares / price, avgPrice: price };
};

export const addEtfToPortfolio = (etf, amount) => {
    const portfolio = getPortfolio();
    const price = etf.current_price;
    const bought = (amount * (1 - ETF_FEE)) / price;
    const index = portfolio.findIndex(p => p.id === etf.id);
    const held = index >= 0 ? etfPosition(portfolio[index], price) : { shares: 0, avgPrice: 0 };
    const shares = held.shares + bought;
    const position = {
        id: etf.id,
        title: etf.name,
        ticker: etf.ticker,
        shares,
        avgPrice: (held.shares * held.avgPrice + bought * price) / shares,
        type: 'etf',
        indexed: true
    };

    if (index >= 0) portfolio[index] = position;
    else portfolio.push(position);
    localStorage.setItem('my_portfolio', JSON.stringify(portfolio));
    return portfolio;
};

export const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
};

export const getCashBalance = () => {
    const stored = localStorage.getItem('cash_balance');
    return stored ? parseFloat(stored) : 5000.00; // Starting with $5000 for simulation
};

export const updateCashBalance = (amount) => {
    const current = getCashBalance();
    const updated = current + parseFloat(amount);
    localStorage.setItem('cash_balance', updated.toFixed(2));
    // Dispatch custom event to update UI across tabs/components
    window.dispatchEvent(new Event('cash_balance_updated'));
    return updated;
};

/** What the holdings gained or lost at today's prices. A feature that left the market counts at cost. */
export const openProfit = (holdings, features) =>
    holdings.reduce((sum, { id, shares, avgPrice }) => {
        const price = features.find(f => f.id === id)?.current_price ?? avgPrice;
        return sum + shares * (price - avgPrice);
    }, 0);
