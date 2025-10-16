import { Configuration } from 'pipedrive'

export const clientConfig = new Configuration({
	apiKey: process.env.PIPEDRIVE_ACCESS_TOKEN,
})
