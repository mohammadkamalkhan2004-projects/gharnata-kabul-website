import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import { seed } from './index'

const payload = await getPayload({ config: await config })

// `--if-empty` is used by deployments: load the starter content only into a brand-new database,
// never over content that staff have already edited.
if (process.argv.includes('--if-empty')) {
  const { totalDocs } = await payload.count({ collection: 'projects', overrideAccess: true })
  if (totalDocs > 0) {
    payload.logger.info(`Database already has content (${totalDocs} projects); skipping seed.`)
    process.exit(0)
  }
}

await seed(payload)
process.exit(0)
