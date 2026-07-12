const app = require('./app');
const { seedDatabase, useSupabase } = require('./database');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await seedDatabase();
        app.listen(PORT, function () {
            console.log('Server running at http://localhost:' + PORT);
            console.log('Admin dashboard: http://localhost:' + PORT + '/admin');
            console.log('Storage: ' + (useSupabase() ? 'Supabase' : 'local JSON file'));
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
}

startServer();
