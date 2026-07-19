const sharedRestrictionBase = {
    title: 'Account Restricted',
    greeting: 'Dear {name},',
    message: 'Your account is temporarily restricted due to unresolved security issues.',
    feeText: 'A settlement fee of {fee} is required to restore full access and remove the restriction, so normal account operations will be restored.',
    button: 'I Understand',
    support: 'Contact Support'
};

const sharedTransferError = {
    title: 'Error',
    message: "We're sorry, we weren't able to complete your request. Please try again.",
    button: 'Retry'
};

function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
}

function getDefaultTransactions() {
    const { DEFAULT_TRANSACTION_HISTORY, cloneTransactionHistory } = require('./transactionHistory');
    return cloneTransactionHistory(DEFAULT_TRANSACTION_HISTORY);
}

function getDefaultInvest() {
    const { cloneDefaultInvest } = require('./transactionHistory');
    return cloneDefaultInvest();
}

function createBlankUser() {
    const suffix = Date.now();
    const transactions = getDefaultTransactions();
    return {
        id: 'user-' + suffix,
        fullName: 'New Customer',
        username: 'user' + suffix,
        password: '',
        loginPassword: '',
        accounts: [
            { name: 'Current Account', balance: 0 },
            { name: 'Savings Account', balance: 0 }
        ],
        transferError: deepClone(sharedTransferError),
        restriction: Object.assign({}, sharedRestrictionBase, { settlementFee: 25000 }),
        invest: getDefaultInvest(),
        transactions: transactions,
        transactionHistoryInitialized: transactions.length > 0,
        lastLoginAt: null,
        lastActiveAt: null
    };
}

function createLegacyMigrationUser(raw) {
    return {
        id: 'user-1',
        fullName: raw?.profile?.fullName || 'Customer',
        username: raw?.profile?.username || 'customer',
        password: raw?.profile?.password || '',
        loginPassword: '',
        accounts: raw?.accounts || [
            { name: 'Current Account', balance: 0 },
            { name: 'Savings Account', balance: 0 }
        ],
        transferError: raw?.transferError || deepClone(sharedTransferError),
        restriction: raw?.restriction || Object.assign({}, sharedRestrictionBase, { settlementFee: 25000 }),
        invest: raw?.invest || getDefaultInvest(),
        transactions: raw?.transactions || [],
        lastLoginAt: null,
        lastActiveAt: null
    };
}

module.exports = {
    admin: {
        username: '',
        password: ''
    },
    // Keep empty so startup seed never invents demo customers into a live DB.
    users: [],
    createBlankUser: createBlankUser,
    createLegacyMigrationUser: createLegacyMigrationUser
};
