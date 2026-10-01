const mandatoryKeys = [];
const missingKeys = [];

for (const key of mandatoryKeys) {
    if (!process.env[key] || process.env[key] == ''){
        missingKeys.push(key)
    }
}

if (missingKeys.length > 0) {
    const errorMessage = "Missing keys: " + missingKeys.join(', ') + '.'
    console.error(errorMessage)
    process.exit(1)
}

const nodeEnv = process.env.NODE_ENV || 'development'
const port = 3000

const config = {nodeEnv, port}

export default Object.freeze(config)