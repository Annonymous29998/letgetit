const DEFAULT_TRANSACTION_HISTORY = [
    { month: 'JUL', day: 13, year: 2026, desc: 'Incoming Wire Transfer', sub: 'Wire Transfer', detail: 'Incoming payment', ref: 'WIRE-07132026', amount: 18450000, type: 'positive' },
    { month: 'DEC', day: 15, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 20000, type: 'negative' },
    { month: 'DEC', day: 14, year: 2025, desc: 'Delta Air Lines', sub: 'Travel', detail: '', ref: '', amount: 18450, type: 'negative' },
    { month: 'DEC', day: 13, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 15000, type: 'negative' },
    { month: 'DEC', day: 12, year: 2025, desc: 'Marriott Hotels', sub: 'Lodging', detail: '', ref: '', amount: 12780, type: 'negative' },
    { month: 'DEC', day: 11, year: 2025, desc: 'ACH Deposit - Employer Payroll', sub: 'Direct Deposit', detail: '', ref: '', amount: 19500, type: 'positive' },
    { month: 'DEC', day: 10, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 10000, type: 'negative' },
    { month: 'DEC', day: 9, year: 2025, desc: 'Hertz Rent A Car', sub: 'Travel', detail: '', ref: '', amount: 8920, type: 'negative' },
    { month: 'DEC', day: 8, year: 2025, desc: 'Whole Foods Market', sub: 'Groceries', detail: '', ref: '', amount: 6240, type: 'negative' },
    { month: 'DEC', day: 7, year: 2025, desc: 'Dominion Energy', sub: 'Bill Pay', detail: '', ref: '', amount: 5000, type: 'negative' },
    { month: 'DEC', day: 6, year: 2025, desc: 'UnitedHealthcare', sub: 'Medical Insurance', detail: '', ref: '', amount: 17850, type: 'negative' },
    { month: 'DEC', day: 5, year: 2025, desc: 'Hilton Hotels', sub: 'Travel', detail: '', ref: '', amount: 14320, type: 'negative' },
    { month: 'DEC', day: 4, year: 2025, desc: 'State Farm Insurance', sub: 'Auto Insurance', detail: '', ref: '', amount: 9650, type: 'negative' },
    { month: 'DEC', day: 3, year: 2025, desc: 'Costco Wholesale', sub: 'Shopping', detail: '', ref: '', amount: 7310, type: 'negative' },
    { month: 'DEC', day: 2, year: 2025, desc: 'IRS Tax Refund', sub: 'Government Payment', detail: '', ref: '', amount: 16200, type: 'positive' },
    { month: 'DEC', day: 1, year: 2025, desc: 'Southwest Airlines', sub: 'Travel', detail: '', ref: '', amount: 11840, type: 'negative' },
    { month: 'NOV', day: 30, year: 2025, desc: 'Wire Transfer - Real Estate Escrow', sub: 'External Transfer', detail: '', ref: '', amount: 187450, type: 'negative' },
    { month: 'NOV', day: 29, year: 2025, desc: 'ACH Deposit - Consulting Fee', sub: 'Direct Deposit', detail: '', ref: '', amount: 192800, type: 'positive' },
    { month: 'NOV', day: 28, year: 2025, desc: 'Wire Transfer - Contractor Payment', sub: 'External Transfer', detail: '', ref: '', amount: 165320, type: 'negative' },
    { month: 'NOV', day: 27, year: 2025, desc: 'Investment Transfer - Brokerage', sub: 'Securities Transfer', detail: '', ref: '', amount: 178900, type: 'negative' },
    { month: 'NOV', day: 26, year: 2025, desc: 'ACH Deposit - Rent Collection', sub: 'Direct Deposit', detail: '', ref: '', amount: 155600, type: 'positive' }
];

function cloneTransactionHistory(transactions) {
    return JSON.parse(JSON.stringify(Array.isArray(transactions) ? transactions : []));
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
    cloneTransactionHistory,
    applySharedTransactionHistory
};
