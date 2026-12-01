require("dotenv").config();
const bcrypt = require("bcryptjs");
const db = require("../src/config/db");

// ---------- Sample data ----------
const users = [
  {
    name: "System Administrator Account",
    email: "admin@storerating.com",
    password: "Admin@123",
    address: "Head Office, MG Road, Bangalore",
    role: "ADMIN",
  },
  {
    name: "Amit Verma Store Owner Account",
    email: "owner1@storerating.com",
    password: "Owner@123",
    address: "Indiranagar, Bangalore",
    role: "OWNER",
  },
  {
    name: "Sneha Reddy Store Owner Account",
    email: "owner2@storerating.com",
    password: "Owner@123",
    address: "Koramangala, Bangalore",
    role: "OWNER",
  },
  {
    name: "Priya Sharma Normal User Account",
    email: "user1@storerating.com",
    password: "User@1234",
    address: "Whitefield, Bangalore",
    role: "USER",
  },
  {
    name: "Rahul Mehta Normal User Account",
    email: "user2@storerating.com",
    password: "User@1234",
    address: "HSR Layout, Bangalore",
    role: "USER",
  },
];

const stores = [
  {
    name: "Amit Super Market Bangalore",
    email: "amitmart@storerating.com",
    address: "100 Feet Road, Indiranagar, Bangalore",
    ownerEmail: "owner1@storerating.com",
  },
  {
    name: "Sneha Fresh Bakery and Cafe",
    email: "snehabakery@storerating.com",
    address: "5th Block, Koramangala, Bangalore",
    ownerEmail: "owner2@storerating.com",
  },
  {
    name: "City Electronics Mega Store",
    email: "cityelectronics@storerating.com",
    address: "Brigade Road, Bangalore",
    ownerEmail: null, // store without an owner
  },
];

const ratings = [
  { userEmail: "user1@storerating.com", storeEmail: "amitmart@storerating.com", rating: 4 },
  { userEmail: "user2@storerating.com", storeEmail: "amitmart@storerating.com", rating: 5 },
  { userEmail: "user1@storerating.com", storeEmail: "snehabakery@storerating.com", rating: 3 },
];

// ---------- Insert data ----------
const seed = async () => {
  try {
    // 1. Users (password is hashed before saving)
    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await db.query(
        "INSERT IGNORE INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
        [user.name, user.email, hashedPassword, user.address, user.role]
      );
    }
    console.log("Users added");

    // 2. Stores (owner id is found using owner's email)
    for (const store of stores) {
      await db.query(
        `INSERT IGNORE INTO stores (name, email, address, owner_id)
         VALUES (?, ?, ?, (SELECT id FROM users WHERE email = ?))`,
        [store.name, store.email, store.address, store.ownerEmail]
      );
    }
    console.log("Stores added");

    // 3. Ratings (user id and store id found using emails)
    for (const r of ratings) {
      await db.query(
        `INSERT IGNORE INTO ratings (user_id, store_id, rating)
         SELECT u.id, s.id, ?
         FROM users u, stores s
         WHERE u.email = ? AND s.email = ?`,
        [r.rating, r.userEmail, r.storeEmail]
      );
    }
    console.log("Ratings added");

    console.log("\nSeed completed. Test logins:");
    console.log("ADMIN : admin@storerating.com  / Admin@123");
    console.log("OWNER : owner1@storerating.com / Owner@123");
    console.log("USER  : user1@storerating.com  / User@1234");
  } catch (error) {
    console.log("Seed failed:", error.message);
  } finally {
    await db.end(); // close connection so the script stops
  }
};

seed();