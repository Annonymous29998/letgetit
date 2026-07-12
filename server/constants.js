const USER_LIMIT_MESSAGE = 'Your plan has exceeded. Contact your developer to upgrade your plan.';
const ONLINE_THRESHOLD_MS = 30000;

function getMaxUsers() {
    const parsed = parseInt(process.env.MAX_USERS, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 10;
}

module.exports = {
    USER_LIMIT_MESSAGE,
    ONLINE_THRESHOLD_MS,
    getMaxUsers
};
