// test-database.js (create this file in your root directory)
const connection = require('./assets/config/connection');

async function testDatabase() {
    try {
        console.log("🧪 Testing database connection...");
        
        // Wait a bit for database to initialize
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Try to insert a test record
        const result = await connection.insert({
            into: "tasks",
            values: [{ note: "Test task from script" }]
        });
        
        console.log("✅ Test insert successful:", result);
        
        // Try to select all records
        const allTasks = await connection.select({
            from: "tasks"
        });
        
        console.log("📋 All tasks in database:", allTasks);
        
    } catch (error) {
        console.error("❌ Database test failed:", error);
    }
}

testDatabase();