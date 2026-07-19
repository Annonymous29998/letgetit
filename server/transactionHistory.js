const DEFAULT_TRANSACTION_HISTORY = [
    { month: 'DEC', day: 14, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 20000, type: 'negative' },
    { month: 'DEC', day: 13, year: 2025, desc: 'Delta Air Lines', sub: 'Travel', detail: '', ref: '', amount: 18450, type: 'negative' },
    { month: 'DEC', day: 12, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 15000, type: 'negative' },
    { month: 'DEC', day: 11, year: 2025, desc: 'Marriott Hotels', sub: 'Lodging', detail: '', ref: '', amount: 12780, type: 'negative' },
    { month: 'DEC', day: 10, year: 2025, desc: 'ACH Deposit - EMPLOYER PAYROLL', sub: 'Direct Deposit', detail: '', ref: '', amount: 19500, type: 'positive' },
    { month: 'DEC', day: 9, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 10000, type: 'negative' },
    { month: 'DEC', day: 8, year: 2025, desc: 'Hertz Rent A Car', sub: 'Travel', detail: '', ref: '', amount: 8920, type: 'negative' },
    { month: 'DEC', day: 7, year: 2025, desc: 'Whole Foods Market', sub: 'Groceries', detail: '', ref: '', amount: 6240, type: 'negative' },
    { month: 'DEC', day: 6, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 5000, type: 'negative' },
    { month: 'DEC', day: 5, year: 2025, desc: 'UnitedHealthcare', sub: 'Medical Insurance', detail: '', ref: '', amount: 17850, type: 'negative' },
    { month: 'DEC', day: 4, year: 2025, desc: 'Hilton Hotels', sub: 'Travel', detail: '', ref: '', amount: 14320, type: 'negative' },
    { month: 'DEC', day: 3, year: 2025, desc: 'State Farm Insurance', sub: 'Auto Insurance', detail: '', ref: '', amount: 9650, type: 'negative' },
    { month: 'DEC', day: 2, year: 2025, desc: 'Costco Wholesale', sub: 'Shopping', detail: '', ref: '', amount: 7310, type: 'negative' },
    { month: 'DEC', day: 1, year: 2025, desc: 'IRS TAX REFUND', sub: 'Government Payment', detail: '', ref: '', amount: 16200, type: 'positive' },
    { month: 'NOV', day: 30, year: 2025, desc: 'Southwest Airlines', sub: 'Travel', detail: '', ref: '', amount: 11840, type: 'negative' },
    { month: 'NOV', day: 29, year: 2025, desc: "Lowe's Home Improvement", sub: 'Home & Garden', detail: '', ref: '', amount: 8540, type: 'negative' },
    { month: 'NOV', day: 28, year: 2025, desc: 'CVS Pharmacy', sub: 'Health & Wellness', detail: '', ref: '', amount: 5120, type: 'negative' },
    { month: 'NOV', day: 27, year: 2025, desc: 'Shell Oil', sub: 'Gas & Fuel', detail: '', ref: '', amount: 6890, type: 'negative' },
    { month: 'NOV', day: 26, year: 2025, desc: 'Verizon Wireless', sub: 'Phone Bill', detail: '', ref: '', amount: 5450, type: 'negative' },
    { month: 'NOV', day: 25, year: 2025, desc: 'Amazon.com', sub: 'Online Purchase', detail: '', ref: '', amount: 9230, type: 'negative' },
    { month: 'NOV', day: 24, year: 2025, desc: 'Mortgage Payment', sub: 'Home Loan', detail: '', ref: '', amount: 19800, type: 'negative' },
    { month: 'NOV', day: 23, year: 2025, desc: 'Fidelity 401K CONTRIBUTION', sub: 'Retirement', detail: '', ref: '', amount: 7500, type: 'negative' },
    { month: 'NOV', day: 22, year: 2025, desc: 'ACH Deposit - BONUS PAY', sub: 'Direct Deposit', detail: '', ref: '', amount: 12000, type: 'positive' },
    { month: 'NOV', day: 21, year: 2025, desc: "Trader Joe's", sub: 'Groceries', detail: '', ref: '', amount: 5780, type: 'negative' },
    { month: 'NOV', day: 20, year: 2025, desc: 'Geico Insurance', sub: 'Insurance', detail: '', ref: '', amount: 10450, type: 'negative' },
    { month: 'NOV', day: 19, year: 2025, desc: 'Wire Transfer - REAL ESTATE ESCROW', sub: 'External Transfer', detail: '', ref: '', amount: 187450, type: 'negative' },
    { month: 'NOV', day: 18, year: 2025, desc: 'ACH Deposit - CONSULTING FEE', sub: 'Direct Deposit', detail: '', ref: '', amount: 192800, type: 'positive' },
    { month: 'NOV', day: 17, year: 2025, desc: 'Wire Transfer - CONTRACTOR PAYMENT', sub: 'External Transfer', detail: '', ref: '', amount: 165320, type: 'negative' },
    { month: 'NOV', day: 16, year: 2025, desc: 'Investment Transfer - BROKERAGE', sub: 'Securities Transfer', detail: '', ref: '', amount: 178900, type: 'negative' },
    { month: 'NOV', day: 15, year: 2025, desc: 'ACH Deposit - RENT COLLECTION', sub: 'Direct Deposit', detail: '', ref: '', amount: 155600, type: 'positive' },
    { month: 'NOV', day: 14, year: 2025, desc: 'Wire Transfer - HOME RENOVATION', sub: 'External Transfer', detail: '', ref: '', amount: 199250, type: 'negative' },
    { month: 'NOV', day: 13, year: 2025, desc: 'ACH Deposit - ANNUAL BONUS', sub: 'Direct Deposit', detail: '', ref: '', amount: 200000, type: 'positive' },
    { month: 'NOV', day: 12, year: 2025, desc: 'Law Firm Retainer', sub: 'Legal Services', detail: '', ref: '', amount: 152400, type: 'negative' },
    { month: 'NOV', day: 11, year: 2025, desc: 'Wire Transfer - VEHICLE PURCHASE', sub: 'External Transfer', detail: '', ref: '', amount: 168750, type: 'negative' },
    { month: 'NOV', day: 10, year: 2025, desc: 'Tuition Payment - UNIVERSITY', sub: 'Education', detail: '', ref: '', amount: 175320, type: 'negative' },
    { month: 'NOV', day: 9, year: 2025, desc: 'Wire Transfer - MEDICAL CENTER', sub: 'Healthcare', detail: '', ref: '', amount: 189500, type: 'negative' },
    { month: 'NOV', day: 8, year: 2025, desc: 'ACH Deposit - INVESTMENT DIVIDEND', sub: 'Dividend', detail: '', ref: '', amount: 158920, type: 'positive' },
    { month: 'NOV', day: 7, year: 2025, desc: 'Wire Transfer - BUSINESS EXPENSE', sub: 'External Transfer', detail: '', ref: '', amount: 163480, type: 'negative' },
    { month: 'NOV', day: 6, year: 2025, desc: 'Capital Gains Distribution', sub: 'Investment Income', detail: '', ref: '', amount: 172650, type: 'positive' },
    { month: 'NOV', day: 5, year: 2025, desc: 'Wire Transfer - TAX PAYMENT', sub: 'Government Payment', detail: '', ref: '', amount: 198100, type: 'negative' },
    { month: 'NOV', day: 4, year: 2025, desc: 'ACH Deposit - ROYALTY PAYMENT', sub: 'Direct Deposit', detail: '', ref: '', amount: 161275, type: 'positive' },
    { month: 'NOV', day: 3, year: 2025, desc: 'Wire Transfer - PROPERTY INSURANCE', sub: 'Insurance', detail: '', ref: '', amount: 154890, type: 'negative' },
    { month: 'NOV', day: 2, year: 2025, desc: 'ACH Deposit - COMMISSION PAY', sub: 'Direct Deposit', detail: '', ref: '', amount: 196340, type: 'positive' },
    { month: 'NOV', day: 1, year: 2025, desc: 'Wire Transfer - LANDSCAPING PROJECT', sub: 'Home Improvement', detail: '', ref: '', amount: 167215, type: 'negative' },
    { month: 'OCT', day: 30, year: 2025, desc: 'ACH Deposit - SETTLEMENT PROCEEDS', sub: 'Direct Deposit', detail: '', ref: '', amount: 185720, type: 'positive' },
    { month: 'OCT', day: 29, year: 2025, desc: 'Wire Transfer - SOLAR INSTALLATION', sub: 'Home Improvement', detail: '', ref: '', amount: 179480, type: 'negative' },
    { month: 'OCT', day: 28, year: 2025, desc: 'ACH Deposit - TRUST DISTRIBUTION', sub: 'Direct Deposit', detail: '', ref: '', amount: 150000, type: 'positive' },
    { month: 'OCT', day: 27, year: 2025, desc: 'Wire Transfer - YACHT CHARTER', sub: 'Travel', detail: '', ref: '', amount: 193650, type: 'negative' }
];

const DEFAULT_INVEST = {
    totalValue: 178542.18,
    changeAmount: 1932.8,
    changePercent: 1.1,
    holdings: [
        { name: 'NVIDIA Corp', symbol: 'NVDA', value: 48250, change: 1125.4 },
        { name: 'Tesla Inc', symbol: 'TSLA', value: 42180, change: 680.2 },
        { name: 'Apple Inc', symbol: 'AAPL', value: 35920, change: 412.5 },
        { name: 'Microsoft Corp', symbol: 'MSFT', value: 28500, change: 0 },
        { name: 'Bitcoin Trust', symbol: 'GBTC', value: 23692.18, change: -285.3 }
    ]
};

function cloneTransactionHistory(transactions) {
    return JSON.parse(JSON.stringify(Array.isArray(transactions) ? transactions : []));
}

function cloneDefaultInvest() {
    return JSON.parse(JSON.stringify(DEFAULT_INVEST));
}

function applySharedTransactionHistory(users) {
    const normalizedUsers = Array.isArray(users) ? users : [];
    const templateUser = normalizedUsers.find(function (user) {
        return Array.isArray(user.transactions) && user.transactions.length > 0;
    });
    const template = templateUser
        ? templateUser.transactions
        : DEFAULT_TRANSACTION_HISTORY;
    let changed = false;

    const migratedUsers = normalizedUsers.map(function (user) {
        const nextUser = Object.assign({}, user);
        nextUser.transactions = Array.isArray(user.transactions)
            ? cloneTransactionHistory(user.transactions)
            : [];

        if (user.transactionHistoryInitialized === true) {
            return nextUser;
        }

        if (nextUser.transactions.length === 0 && template.length > 0) {
            nextUser.transactions = cloneTransactionHistory(template);
            changed = true;
        }

        if (nextUser.transactions.length > 0) {
            nextUser.transactionHistoryInitialized = true;
            changed = true;
        }

        return nextUser;
    });

    return {
        users: migratedUsers,
        changed: changed
    };
}

module.exports = {
    DEFAULT_TRANSACTION_HISTORY,
    DEFAULT_INVEST,
    cloneTransactionHistory,
    cloneDefaultInvest,
    applySharedTransactionHistory
};
