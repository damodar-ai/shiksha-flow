const mysql = require('mysql2/promise');

async function check() {
  try {
    const connection = await mysql.createConnection({
      host: '127.0.0.1',
      port: 3307,
      user: 'root',
      password: ''
    });
    console.log('✅ Port 3307 Connection (No Password) Successful!');
    await connection.end();
  } catch (err) {
    console.error('❌ Connection Failed (No Password):', err.message);
  }
}

check();
