const defaultUser = {
    id: 'melissa-santiago',
    fullName: 'Melissa Santiago',
    username: 'Santiago1994',
    password: 'Santiamelissa2020$',
    accounts: [
        { name: 'Current Account', balance: 18075000 },
        { name: 'Savings Account', balance: 375350 }
    ],
    transferError: {
        title: 'Error',
        message: "We're sorry, we weren't able to complete your request. Please try again.",
        button: 'Retry'
    },
    restriction: {
        message: 'Your account is temporarily restricted due to unresolved circumstances with a third party.',
        settlementFee: 25000
    },
    invest: {
        totalValue: 178542.18,
        changeAmount: 1932.80,
        changePercent: 1.10,
        holdings: [
            { name: 'NVIDIA Corp', symbol: 'NVDA', value: 48250, change: 1125.40 },
            { name: 'Tesla Inc', symbol: 'TSLA', value: 42180, change: 680.20 },
            { name: 'Apple Inc', symbol: 'AAPL', value: 35920, change: 412.50 },
            { name: 'Microsoft Corp', symbol: 'MSFT', value: 28500, change: 0 },
            { name: 'Bitcoin Trust', symbol: 'GBTC', value: 23692.18, change: -285.30 }
        ]
    },
    transactions: [
        { month: 'JUL', day: 13, year: 2026, desc: 'Incoming Wire Transfer', sub: 'Manulife Investment wire transfer', detail: 'Hancock Forest Management', ref: '4e1cd26bd9c53N4dWIJOxYru09l', amount: 18450000, type: 'positive' },
        { month: 'DEC', day: 15, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', amount: 20000, type: 'negative' },
        { month: 'DEC', day: 14, year: 2025, desc: 'Delta Air Lines', sub: 'Travel', amount: 18450, type: 'negative' },
        { month: 'DEC', day: 13, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', amount: 15000, type: 'negative' },
        { month: 'DEC', day: 12, year: 2025, desc: 'Marriott Hotels', sub: 'Lodging', amount: 12780, type: 'negative' },
        { month: 'DEC', day: 11, year: 2025, desc: 'ACH Deposit - EMPLOYER PAYROLL', sub: 'Direct Deposit', amount: 19500, type: 'positive' },
        { month: 'DEC', day: 10, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', amount: 10000, type: 'negative' },
        { month: 'DEC', day: 9, year: 2025, desc: 'Hertz Rent A Car', sub: 'Travel', amount: 8920, type: 'negative' },
        { month: 'DEC', day: 8, year: 2025, desc: 'Whole Foods Market', sub: 'Groceries', amount: 6240, type: 'negative' },
        { month: 'DEC', day: 7, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', amount: 5000, type: 'negative' },
        { month: 'DEC', day: 6, year: 2025, desc: 'UnitedHealthcare', sub: 'Medical Insurance', amount: 17850, type: 'negative' },
        { month: 'DEC', day: 5, year: 2025, desc: 'Hilton Hotels', sub: 'Travel', amount: 14320, type: 'negative' },
        { month: 'DEC', day: 4, year: 2025, desc: 'State Farm Insurance', sub: 'Auto Insurance', amount: 9650, type: 'negative' },
        { month: 'DEC', day: 3, year: 2025, desc: 'Costco Wholesale', sub: 'Shopping', amount: 7310, type: 'negative' },
        { month: 'DEC', day: 2, year: 2025, desc: 'IRS TAX REFUND', sub: 'Government Payment', amount: 16200, type: 'positive' },
        { month: 'DEC', day: 1, year: 2025, desc: 'Southwest Airlines', sub: 'Travel', amount: 11840, type: 'negative' },
        { month: 'NOV', day: 30, year: 2025, desc: 'Wire Transfer - REAL ESTATE ESCROW', sub: 'External Transfer', amount: 187450, type: 'negative' },
        { month: 'NOV', day: 29, year: 2025, desc: 'ACH Deposit - CONSULTING FEE', sub: 'Direct Deposit', amount: 192800, type: 'positive' },
        { month: 'NOV', day: 28, year: 2025, desc: 'Wire Transfer - CONTRACTOR PAYMENT', sub: 'External Transfer', amount: 165320, type: 'negative' },
        { month: 'NOV', day: 27, year: 2025, desc: 'Investment Transfer - BROKERAGE', sub: 'Securities Transfer', amount: 178900, type: 'negative' },
        { month: 'NOV', day: 26, year: 2025, desc: 'ACH Deposit - RENT COLLECTION', sub: 'Direct Deposit', amount: 155600, type: 'positive' }
    ]
};

module.exports = {
    admin: {
        username: 'boaadmin',
        password: 'Admin@2026'
    },
    users: [JSON.parse(JSON.stringify(defaultUser))]
};

module.exports.createBlankUser = function createBlankUser() {
    const suffix = Date.now();
    return {
        id: 'user-' + suffix,
        fullName: 'New Customer',
        username: 'user' + suffix,
        password: 'Password123',
        accounts: [
            { name: 'Current Account', balance: 0 },
            { name: 'Savings Account', balance: 0 }
        ],
        transferError: {
            title: 'Error',
            message: "We're sorry, we weren't able to complete your request. Please try again.",
            button: 'Retry'
        },
        restriction: {
            message: 'Your account is temporarily restricted due to unresolved circumstances with a third party.',
            settlementFee: 25000
        },
        invest: {
            totalValue: 0,
            changeAmount: 0,
            changePercent: 0,
            holdings: []
        },
        transactions: []
    };
};
