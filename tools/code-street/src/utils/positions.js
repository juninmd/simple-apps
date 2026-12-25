/** What a position is worth at `price`. A short gains when the price falls below the one it was opened at. */
export const positionValue = ({ shares, avgPrice, type }, price) =>
    shares * (type === 'short' ? 2 * avgPrice - price : price);

/** Cash plus every position at the current market price; at cost while its price is unknown. */
export const netWorthOf = (cash, portfolio, features) =>
    portfolio.reduce((total, holding) => {
        const price = features.find(f => f.id === holding.id)?.current_price ?? holding.avgPrice;
        return total + positionValue(holding, price);
    }, cash);
