#!/usr/bin/env node
/**
 * Create a temporary demo customer, test transfer wizard balances + restriction modal, then delete demo.
 */
require('dotenv').config();

const { spawn } = require('child_process');
const path = require('path');

const PORT = 3012;
const BASE = 'http://127.0.0.1:' + PORT;
const DEMO = {
    id: 'demo-wizard-' + Date.now(),
    fullName: 'Demo Flow Tester',
    username: 'demowiz' + String(Date.now()).slice(-6),
    password: 'DemoWiz!234'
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
    const result = await api('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({
            username: process.env.ADMIN_USERNAME,
            password: process.env.ADMIN_PASSWORD
        })
    });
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

    const demoUser = Object.assign({}, blank.user, {
        id: DEMO.id,
        fullName: DEMO.fullName,
        username: DEMO.username,
        password: DEMO.password,
        loginPassword: DEMO.password,
        accounts: [
            { name: 'Current Account', balance: 12500.5 },
            { name: 'Savings Account', balance: 8400.25 }
        ],
        restriction: Object.assign({}, blank.user.restriction || {}, {
            title: 'Account Restricted',
            greeting: 'Dear {name},',
            message: 'Your account is temporarily restricted due to unresolved security issues.',
            settlementFee: 25000
        })
    });

    await api('/api/admin/data', {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token },
        body: JSON.stringify({
            admin: getAdmin(current),
            users: existingUsers.concat([demoUser])
        })
    });

    const login = await api('/api/login', {
        method: 'POST',
        body: JSON.stringify({ username: DEMO.username, password: DEMO.password })
    });
    if (!login.success) {
        throw new Error('Demo login failed');
    }
    return existingUsers.length;
}

async function deleteDemo(token) {
    const current = await api('/api/admin/data', {
        headers: { Authorization: 'Bearer ' + token }
    });
    const existingUsers = getUsers(current);
    const remaining = existingUsers.filter(function (user) {
        return user.id !== DEMO.id && user.username !== DEMO.username;
    });
    if (remaining.length === existingUsers.length) {
        console.log('Demo already gone.');
        return;
    }
    if (remaining.length === 0) {
        console.warn('Demo was sole user; empty save blocked. Manual cleanup may be needed:', DEMO.username);
        return;
    }
    await api('/api/admin/data', {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token },
        body: JSON.stringify({
            admin: getAdmin(current),
            users: remaining
        })
    });
    console.log('Demo deleted. Remaining customers:', remaining.length);
}

function runPlaywright() {
    return new Promise(function (resolve, reject) {
        const child = spawn(
            'npx',
            ['playwright', 'test', 'tests/wizard-flow.spec.js', '--project=chromium'],
            {
                cwd: path.join(__dirname, '..'),
                env: Object.assign({}, process.env, {
                    BASE_URL: BASE,
                    TEST_CUSTOMER_USERNAME: DEMO.username,
                    TEST_CUSTOMER_PASSWORD: DEMO.password,
                    TEST_CUSTOMER_NAME: DEMO.fullName
                }),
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

    let token = null;
    let created = false;

    try {
        await waitForServer(60000);
        token = await adminLogin();
        const prior = await createDemo(token);
        created = true;
        console.log('Demo created:', DEMO.username, '(prior customers:', prior + ')');
        console.log('Testing wizard balances + restriction modal...');
        await runPlaywright();
        console.log('Wizard flow tests passed.');
    } catch (error) {
        console.error('Failed:', error.message);
        process.exitCode = 1;
    } finally {
        if (created && token) {
            try {
                await deleteDemo(token);
            } catch (cleanupError) {
                console.error('Cleanup failed:', cleanupError.message);
                process.exitCode = 1;
            }
        }
        server.kill('SIGTERM');
        await sleep(400);
        try { server.kill('SIGKILL'); } catch (e) { /* ignore */ }
    }
}

main();
