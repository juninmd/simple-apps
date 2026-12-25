const request = require('supertest');
const app = require('../index');
const db = require('../db');

describe('first request after the server starts', () => {
    afterAll((done) => {
        db.close(done);
    });

    // `ticker` is not in the CREATE TABLE: the column only exists once the startup migrations ran.
    it('finds the schema complete, without waiting for the migrations', async () => {
        const res = await request(app).post('/api/features').send({ title: 'First', category: 'frontend' });
        expect(res.body.error).toBeUndefined();
        expect(res.statusCode).toBe(200);
    });
});
