const request = require('supertest');
const app = require('../index');
const db = require('../db');

const post = (url, body) => request(app).post(url).send(body);
const inThirtyDays = () => new Date(Date.now() + 30 * 86400000).toISOString();

describe('short sales push the price down everywhere', () => {
    let id;

    beforeEach(async () => {
        await new Promise((done) => db.serialize(() => {
            db.run('DELETE FROM options_contracts');
            db.run('DELETE FROM pledges');
            db.run('DELETE FROM features', done);
        }));
        id = (await post('/api/features', { title: 'Dark Mode', initial_pledge: 3000 })).body.data.id; // $4.00
        await post(`/api/features/${id}/short`, { amount: 2000 }); // $2.00
    });

    afterAll((done) => { db.close(done); });

    const boardPrice = async () => (await request(app).get('/api/features')).body.data[0].current_price;

    it('the options desk quotes the same price as the board', async () => {
        await post('/api/options/buy', { feature_id: id, type: 'put', strike_price: 3, expiration_date: inThirtyDays(), premium_paid: 0.2 });
        const contract = (await request(app).get('/api/options/portfolio')).body.data[0];

        expect(await boardPrice()).toBe(2);
        expect(contract.current_price).toBe(2);
    });

    it('a put in the money after a short can be exercised', async () => {
        const { body } = await post('/api/options/buy', { feature_id: id, type: 'put', strike_price: 3, expiration_date: inThirtyDays(), premium_paid: 0.2 });
        const res = await post(`/api/options/exercise/${body.data.id}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.gross_payout).toBe(100); // (3.00 - 2.00) * 100
    });

    it('the candle closes lower after the short', async () => {
        const { body } = await request(app).get(`/api/features/${id}/candlesticks?timeframe=day`);
        expect(body.data[0]).toMatchObject({ high: 3000, close: 1000, volume: 5000, transactions: 2 });
    });
});
