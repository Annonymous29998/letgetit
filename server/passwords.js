const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 12;

function isBcryptHash(value) {
    return typeof value === 'string' && /^\$2[aby]?\$/.test(value);
}

async function hashPasswordIfNeeded(password) {
    if (!password || isBcryptHash(password)) {
        return password;
    }
    return bcrypt.hash(password, SALT_ROUNDS);
}

async function verifyPassword(plain, stored) {
    if (!plain || !stored) {
        return false;
    }

    if (isBcryptHash(stored)) {
        return bcrypt.compare(plain, stored);
    }

    return plain === stored;
}

async function hashSettingsPasswords(settings) {
    const next = JSON.parse(JSON.stringify(settings));
    next.admin.password = await hashPasswordIfNeeded(next.admin.password);

    next.users = await Promise.all(next.users.map(async function (user) {
        return Object.assign({}, user, {
            password: await hashPasswordIfNeeded(user.password)
        });
    }));

    return next;
}

module.exports = {
    isBcryptHash,
    hashPasswordIfNeeded,
    verifyPassword,
    hashSettingsPasswords
};
