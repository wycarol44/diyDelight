import 'dotenv/config'
import { pool } from './database.js'

const createTables = async () => {
  const client = await pool.connect()
  try {
    await client.query(`
      DROP TABLE IF EXISTS custom_cars;

      CREATE TABLE custom_cars (
        id          SERIAL PRIMARY KEY,
        name        VARCHAR(100) NOT NULL,
        exterior    VARCHAR(50)  NOT NULL,
        interior    VARCHAR(50)  NOT NULL,
        wheels      VARCHAR(50)  NOT NULL,
        engine      VARCHAR(50)  NOT NULL,
        total_price INTEGER      NOT NULL,
        created_at  TIMESTAMP    DEFAULT NOW()
      );

      INSERT INTO custom_cars (name, exterior, interior, wheels, engine, total_price)
      VALUES
        ('My Dream Ride', 'Midnight Black', 'Leather Cream', 'Sport 18"', 'V8 Turbo', 57500),
        ('Weekend Cruiser', 'Pearl White', 'Suede Gray',   'Standard 16"', 'Hybrid 2.0L', 41000);
    `)
    console.log('✅ Tables created and seeded')
  } catch (err) {
    console.error('Error resetting database:', err)
  } finally {
    client.release()
    await pool.end()
  }
}

createTables()
