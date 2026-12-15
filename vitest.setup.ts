// Load .env, then point integration tests at a separate test database.
import 'dotenv/config'

if (process.env.DATABASE_URL && !process.env.DATABASE_URL.endsWith('_test')) {
  process.env.DATABASE_URL = process.env.DATABASE_TEST_URL ?? `${process.env.DATABASE_URL}_test`
}
process.env.PAYLOAD_SECRET ||= 'test-secret'
