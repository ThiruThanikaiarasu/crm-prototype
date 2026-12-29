const { validateObjectIdParam } = require('./common.validator')

const run = async (name, value) => {
    const req = { params: { [name]: value } }
    for (const chain of validateObjectIdParam(name)) {
        await chain.run(req)
    }
    return req
}

const messages = async (name, value) => {
    const { validationResult } = require('express-validator')
    const req = await run(name, value)
    return validationResult(req).array().map(e => e.msg)
}

describe('validateObjectIdParam', () => {
    test.each(['id', 'companyId', 'leadId'])('names %s in the message', async (name) => {
        expect(await messages(name, 'abc')).toEqual([`Invalid ${name}`])
    })

    test('accepts a valid id', async () => {
        expect(await messages('id', '507f1f77bcf86cd799439011')).toEqual([])
    })
})
