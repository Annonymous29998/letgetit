#!/usr/bin/env node
/**
 * Create a temporary demo customer, run customer e2e flow tests, then delete the demo.
 * Uses the live configured database (Supabase if set) through the local API.
 */
require('dotenv').config();

const { spawn } = require('child_process');
const path = require('path');

const PORT = 3010;
const BASE = 'http://127.0.0.1:' + PORT;
const DEMO = {
    id: 'demo-e2e-' + Date.now(),
    fullName: 'Demo Flow Tester',
    username: 'demoflow' + String(Date.now()).slice(-6),
    password: 'DemoFlow!234'
};

function sleep(ms) {
    return new Promise(function (resolve) {
        setTimeout(resolve, ms);
    });
}

async function waitForServer(timeoutMs) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try {
            const res = await fetch(BASE + '/api/public/realtime-config');
            if (res.ok) return;
        } catch (error) {
            // retry
        }
        await sleep(400);
    }
    throw new Error('Server did not become ready on port ' + PORT);
}

async function api(pathname, options) {
    const opts = options || {};
    const headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
    const res = await fetch(BASE + pathname, {
        method: opts.method || 'GET',
        headers: headers,
        body: opts.body
    });
    const data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
        throw new Error((data && (data.error || data.message)) || ('HTTP ' + res.status + ' ' + pathname));
    }
    return data;
}

function getUsers(payload) {
    return payload.users || (payload.data && payload.data.users) || [];
}

function getAdmin(payload) {
    return payload.admin || (payload.data && payload.data.admin) || {};
}

async function adminLogin() {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    if (!username || !password) {
        throw new Error('ADMIN_USERNAME / ADMIN_PASSWORD required in .env');
    }
    const result = await api('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username: username, password: password })
    });
    if (!result.token) {
        throw new Error('Admin login did not return a token');
    }
    return result.token;
}

async function createDemo(token) {
    const blank = await api('/api/admin/blank-user', {
        headers: { Authorization: 'Bearer ' + token }
    });
    const current = await api('/api/admin/data', {
        headers: { Authorization: 'Bearer ' + token }
    });

    const existingUsers = getUsers(current);
    const admin = getAdmin(current);

    const demoUser = Object.assign({}, blank.user, {
        id: DEMO.id,
        fullName: DEMO.fullName,
        username: DEMO.username,
        password: DEMO.password,
        loginPassword: DEMO.password,
        accounts: [
            { name: 'Current Account', balance: 12500.5 },
            { name: 'Savings Account', balance: 8400.25 }
        ]
    });

    await api('/api/admin/data', {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token },
        body: JSON.stringify({
            admin: admin,
            users: existingUsers.concat([demoUser])
        })
    });

    const login = await api('/api/login', {
        method: 'POST',
        body: JSON.stringify({ username: DEMO.username, password: DEMO.password })
    });
    if (!login.success) {
        throw new Error('Demo customer login failed after create');
    }

    return { userCountBefore: existingUsers.length };
}

async function deleteDemo(token) {
    const current = await api('/api/admin/data', {
        headers: { Authorization: 'Bearer ' + token }
    });
    const existingUsers = getUsers(current);
    const admin = getAdmin(current);
    const remaining = existingUsers.filter(function (user) {
        return user.id !== DEMO.id && user.username !== DEMO.username;
    });

    if (remaining.length === existingUsers.length) {
        console.log('Demo user already absent; nothing to delete.');
        return;
    }

    if (remaining.length === 0) {
        console.warn('Demo was the only customer; empty-user save is blocked by design.');
        console.warn('Manual cleanup may be needed for', DEMO.username);
        return;
    }

    await api('/api/admin/data', {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token },
        body: JSON.stringify({
            admin: admin,
            users: remaining
        })
    });
    console.log('Demo user deleted. Remaining customers:', remaining.length);
}

function runPlaywright() {
    return new Promise(function (resolve, reject) {
        const env = Object.assign({}, process.env, {
            BASE_URL: BASE,
            TEST_CUSTOMER_USERNAME: DEMO.username,
            TEST_CUSTOMER_PASSWORD: DEMO.password,
            TEST_CUSTOMER_NAME: DEMO.fullName
        });

        const child = spawn(
            'npx',
            ['playwright', 'test', 'tests/e2e.spec.js', '--project=chromium'],
            {
                cwd: path.join(__dirname, '..'),
                env: env,
                stdio: 'inherit'
            }
        );

        child.on('exit', function (code) {
            if (code === 0) resolve();
            else reject(new Error('Playwright exited with code ' + code));
        });
    });
}

async function main() {
    const server = spawn('node', ['server/index.js'], {
        cwd: path.join(__dirname, '..'),
        env: Object.assign({}, process.env, { PORT: String(PORT) }),
        stdio: ['ignore', 'pipe', 'pipe']
    });

    let serverLog = '';
    server.stdout.on('data', function (buf) { serverLog += buf.toString(); });
    server.stderr.on('data', function (buf) { serverLog += buf.toString(); });

    let token = null;
    let created = false;
    let testsPassed = false;

    try {
        await waitForServer(60000);
        console.log('Server ready. Creating demo customer...');
        token = await adminLogin();
        const info = await createDemo(token);
        created = true;
        console.log('Demo created:', DEMO.username, '(prior customers:', info.userCountBefore + ')');
        console.log('Running customer/admin e2e flow...');
        await runPlaywright();
        testsPassed = true;
        console.log('E2E flow passed.');
    } catch (error) {
        console.error('Flow failed:', error.message);
        if (serverLog) {
            console.error('Server log tail:\n' + serverLog.slice(-1500));
        }
        process.exitCode = 1;
    } finally {
        if (created && token) {
            try {
                console.log('Cleaning up demo customer...');
                await deleteDemo(token);
            } catch (cleanupError) {
                console.error('Cleanup failed:', cleanupError.message);
                process.exitCode = 1;
            }
        }
        server.kill('SIGTERM');
        await sleep(500);
        try { server.kill('SIGKILL'); } catch (e) { /* ignore */ }
    }

    if (testsPassed) {
        console.log('Done. Demo removed.');
    }
}

main();
