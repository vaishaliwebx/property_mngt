const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    process.exit(1);
  }
});

db.serialize(() => {
  console.log('\n--- SQLITE DATABASE DUMP ---\n');

  // Dump Properties
  console.log('=== PROPERTIES TABLE ===');
  db.all('SELECT * FROM properties', [], (err, rows) => {
    if (err) console.error(err);
    console.table(rows);

    // Dump Tenants
    console.log('\n=== TENANTS TABLE ===');
    db.all('SELECT * FROM tenants', [], (err, rows) => {
      if (err) console.error(err);
      console.table(rows);

      // Dump Bookings
      console.log('\n=== BOOKINGS TABLE ===');
      db.all('SELECT * FROM bookings', [], (err, rows) => {
        if (err) console.error(err);
        console.table(rows);
        db.close();
      });
    });
  });
});
