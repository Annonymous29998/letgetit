function createBlankUser() {
    const suffix = Date.now();
    return {
        id: 'user-' + suffix,
        fullName: 'New Customer',
        username: 'user' + suffix,
        password: '',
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
        transactions: [],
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
        accounts: raw?.accounts || [
            { name: 'Current Account', balance: 0 },
            { name: 'Savings Account', balance: 0 }
        ],
        transferError: raw?.transferError || {
            title: 'Error',
            message: "We're sorry, we weren't able to complete your request. Please try again.",
            button: 'Retry'
        },
        restriction: raw?.restriction || {
            message: 'Your account is temporarily restricted due to unresolved circumstances with a third party.',
            settlementFee: 25000
        },
        invest: raw?.invest || {
            totalValue: 0,
            changeAmount: 0,
            changePercent: 0,
            holdings: []
        },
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
    users: [],
    createBlankUser: createBlankUser,
    createLegacyMigrationUser: createLegacyMigrationUser
};
