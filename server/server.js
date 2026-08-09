const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening SQLite database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.serialize(() => {
    // Create Properties table
    db.run(`
      CREATE TABLE IF NOT EXISTS properties (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        address TEXT NOT NULL,
        locality TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        zipcode TEXT NOT NULL,
        type TEXT NOT NULL
      )
    `);

    // Create Tenants table
    db.run(`
      CREATE TABLE IF NOT EXISTS tenants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        propertyId INTEGER NOT NULL,
        name TEXT NOT NULL,
        contact TEXT NOT NULL,
        unit TEXT NOT NULL,
        FOREIGN KEY(propertyId) REFERENCES properties(id) ON DELETE CASCADE
      )
    `);

    // Create Bookings table
    db.run(`
      CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        price INTEGER NOT NULL,
        status TEXT NOT NULL,
        servicemen TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        location TEXT NOT NULL,
        provider TEXT NOT NULL,
        rating REAL NOT NULL,
        paymentMethod TEXT NOT NULL,
        iconPath TEXT NOT NULL,
        userRating INTEGER DEFAULT 0
      )
    `);

    // Seed initial properties if empty
    db.get('SELECT COUNT(*) as count FROM properties', [], (err, row) => {
      if (!err && row.count === 0) {
        db.run(`
          INSERT INTO properties (name, address, locality, city, state, zipcode, type)
          VALUES ('Flat 402, Banjara Hills', 'Flat 402, Mount Meru Apartments, Road No. 3', 'Banjara Hills', 'Hyderabad', 'Telangana', '500034', 'Apartment')
        `, function(err) {
          if (!err) {
            const propId = this.lastID;
            db.run(`
              INSERT INTO tenants (propertyId, name, contact, unit)
              VALUES (?, 'Sohan Kumar', '+91 98765 43210', '402')
            `, [propId]);
          }
        });
      }
    });

    // Seed initial bookings if empty
    db.get('SELECT COUNT(*) as count FROM bookings', [], (err, row) => {
      if (!err && row.count === 0) {
        const initialBookings = [
          {
            id: 'HT-8821',
            name: 'AC Service & Deep Clean',
            category: 'Electrical',
            price: 1000,
            status: 'confirmed',
            servicemen: '1 Certified Specialist',
            date: '24 Jul, 2026',
            time: '10:00 AM',
            location: 'Flat 402, Banjara Hills, Hyderabad',
            provider: 'Rahul Kumar (AC Tech)',
            rating: 5.0,
            paymentMethod: 'Paid via UPI',
            iconPath: 'M9 3L4 13h6l-1 8 9-12h-6z',
            userRating: 0
          },
          {
            id: 'HT-8822',
            name: 'Basic Home Care Package',
            category: 'Service Package',
            price: 1299,
            status: 'confirmed',
            servicemen: '2 Servicemen',
            date: '26 Jul, 2026',
            time: '02:30 PM',
            location: 'Flat 402, Banjara Hills, Hyderabad',
            provider: 'Hometain Care Team',
            rating: 4.9,
            paymentMethod: 'Paid via Card',
            iconPath: 'M9 3h6l1 4H8z M6 7h12l-1.2 12.2a2 2 0 01-2 1.8H9.2a2 2 0 01-2-1.8z',
            userRating: 0
          },
          {
            id: 'HT-8790',
            name: 'False Ceiling Installation',
            category: 'Roofing',
            price: 2500,
            status: 'done',
            servicemen: '2 Roofing Masters',
            date: '15 Jul, 2026',
            time: '11:00 AM',
            location: 'Flat 402, Banjara Hills, Hyderabad',
            provider: 'Suresh V. (Roofing Specialist)',
            rating: 4.8,
            paymentMethod: 'Paid online',
            iconPath: 'M3 11l9-7 9 7M5 10v10h14V10',
            userRating: 0
          },
          {
            id: 'HT-8650',
            name: 'Wiring Repair & Inspection',
            category: 'Electrical',
            price: 600,
            status: 'done',
            servicemen: '1 Electrician',
            date: '02 Jul, 2026',
            time: '04:00 PM',
            location: 'Flat 402, Banjara Hills, Hyderabad',
            provider: 'Ricky Smith',
            rating: 4.7,
            paymentMethod: 'Paid online',
            iconPath: 'M9 3L4 13h6l-1 8 9-12h-6z',
            userRating: 0
          }
        ];

        const stmt = db.prepare(`
          INSERT INTO bookings (id, name, category, price, status, servicemen, date, time, location, provider, rating, paymentMethod, iconPath, userRating)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        initialBookings.forEach(b => {
          stmt.run([b.id, b.name, b.category, b.price, b.status, b.servicemen, b.date, b.time, b.location, b.provider, b.rating, b.paymentMethod, b.iconPath, b.userRating]);
        });
        stmt.finalize();
      }
    });
  });
}

// ==========================================
// PROPERTIES API ROUTES
// ==========================================

// Get all properties with their tenants
app.get('/api/properties', (req, res) => {
  const query = `
    SELECT p.*, t.id as tenantId, t.name as tenantName, t.contact as tenantContact, t.unit as tenantUnit
    FROM properties p
    LEFT JOIN tenants t ON p.id = t.propertyId
  `;
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Group tenants under their respective properties
    const propertiesMap = {};
    rows.forEach(row => {
      if (!propertiesMap[row.id]) {
        propertiesMap[row.id] = {
          id: row.id,
          name: row.name,
          address: row.address,
          locality: row.locality,
          city: row.city,
          state: row.state,
          zipcode: row.zipcode,
          type: row.type,
          tenants: []
        };
      }
      if (row.tenantId) {
        propertiesMap[row.id].tenants.push({
          name: row.tenantName,
          contact: row.tenantContact,
          unit: row.tenantUnit
        });
      }
    });
    res.json(Object.values(propertiesMap));
  });
});

// Add a property
app.post('/api/properties', (req, res) => {
  const { name, address, locality, city, state, zipcode, type, tenants } = req.body;
  if (!name || !address) {
    return res.status(400).json({ error: 'Name and address are required' });
  }

  db.serialize(() => {
    db.run('BEGIN TRANSACTION');

    db.run(`
      INSERT INTO properties (name, address, locality, city, state, zipcode, type)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [name, address, locality, city, state, zipcode, type], function(err) {
      if (err) {
        db.run('ROLLBACK');
        return res.status(500).json({ error: err.message });
      }

      const propertyId = this.lastID;
      
      if (tenants && tenants.length > 0) {
        const stmt = db.prepare(`
          INSERT INTO tenants (propertyId, name, contact, unit)
          VALUES (?, ?, ?, ?)
        `);
        tenants.forEach(t => {
          stmt.run([propertyId, t.name, t.contact, t.unit]);
        });
        stmt.finalize();
      }

      db.run('COMMIT', (err) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to commit transaction' });
        }
        res.status(201).json({ id: propertyId, name, address, locality, city, state, zipcode, type, tenants: tenants || [] });
      });
    });
  });
});

// Update a property
app.put('/api/properties/:id', (req, res) => {
  const propertyId = req.params.id;
  const { name, address, locality, city, state, zipcode, type, tenants } = req.body;

  db.serialize(() => {
    db.run('BEGIN TRANSACTION');

    db.run(`
      UPDATE properties
      SET name = ?, address = ?, locality = ?, city = ?, state = ?, zipcode = ?, type = ?
      WHERE id = ?
    `, [name, address, locality, city, state, zipcode, type, propertyId], function(err) {
      if (err) {
        db.run('ROLLBACK');
        return res.status(500).json({ error: err.message });
      }

      // Clear existing tenants and insert updated list
      db.run('DELETE FROM tenants WHERE propertyId = ?', [propertyId], (err) => {
        if (err) {
          db.run('ROLLBACK');
          return res.status(500).json({ error: err.message });
        }

        if (tenants && tenants.length > 0) {
          const stmt = db.prepare(`
            INSERT INTO tenants (propertyId, name, contact, unit)
            VALUES (?, ?, ?, ?)
          `);
          tenants.forEach(t => {
            stmt.run([propertyId, t.name, t.contact, t.unit]);
          });
          stmt.finalize();
        }

        db.run('COMMIT', (err) => {
          if (err) {
            return res.status(500).json({ error: 'Failed to commit transaction' });
          }
          res.json({ id: parseInt(propertyId), name, address, locality, city, state, zipcode, type, tenants: tenants || [] });
        });
      });
    });
  });
});

// Delete a property
app.delete('/api/properties/:id', (req, res) => {
  const propertyId = req.params.id;
  db.run('DELETE FROM properties WHERE id = ?', [propertyId], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Property deleted successfully', id: propertyId });
  });
});

// ==========================================
// BOOKINGS API ROUTES
// ==========================================

// Get all bookings
app.get('/api/bookings', (req, res) => {
  db.all('SELECT * FROM bookings', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Add a booking
app.post('/api/bookings', (req, res) => {
  const { id, name, category, price, status, servicemen, date, time, location, provider, rating, paymentMethod, iconPath } = req.body;
  if (!id || !name) {
    return res.status(400).json({ error: 'ID and name are required' });
  }

  db.run(`
    INSERT INTO bookings (id, name, category, price, status, servicemen, date, time, location, provider, rating, paymentMethod, iconPath, userRating)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
  `, [id, name, category, price, status, servicemen, date, time, location, provider, rating, paymentMethod, iconPath], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json(req.body);
  });
});

// Submit user rating for booking
app.put('/api/bookings/:id/rate', (req, res) => {
  const bookingId = req.params.id;
  const { rating } = req.body;

  db.run(`
    UPDATE bookings
    SET userRating = ?
    WHERE id = ? OR id = ?
  `, [rating, bookingId, `#${bookingId}`], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Rating updated successfully', id: bookingId, rating });
  });
});

// Cancel/Delete a booking
app.delete('/api/bookings/:id', (req, res) => {
  const bookingId = req.params.id;
  db.run('DELETE FROM bookings WHERE id = ? OR id = ?', [bookingId, `#${bookingId}`], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Booking canceled/removed', id: bookingId });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Backend API Server is running on http://localhost:${PORT}`);
});
