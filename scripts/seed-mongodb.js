const { MongoClient } = require("mongodb")
const bcrypt = require("bcryptjs")

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "taskmanager"

async function seedDatabase() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Connected to MongoDB")

    const db = client.db(DB_NAME)

    // Create collections if they don't exist
    const collections = await db.listCollections().toArray()
    const collectionNames = collections.map((c) => c.name)

    if (!collectionNames.includes("users")) {
      await db.createCollection("users")
      console.log("Created users collection")
    }

    if (!collectionNames.includes("tasks")) {
      await db.createCollection("tasks")
      console.log("Created tasks collection")
    }

    // Create indexes
    await db.collection("users").createIndex({ email: 1 }, { unique: true })
    await db.collection("tasks").createIndex({ userEmail: 1 })
    await db.collection("tasks").createIndex({ status: 1 })
    await db.collection("tasks").createIndex({ priority: 1 })
    await db.collection("tasks").createIndex({ createdAt: -1 })

    console.log("Created indexes")

    // Create a test user
    const testEmail = "test@example.com"
    const testPassword = "password123"

    const existingUser = await db.collection("users").findOne({ email: testEmail })

    if (!existingUser) {
      const hashedPassword = await bcrypt.hash(testPassword, 12)

      await db.collection("users").insertOne({
        email: testEmail,
        password: hashedPassword,
        createdAt: new Date(),
      })

      console.log(`Created test user: ${testEmail} / ${testPassword}`)
    }

    // Create sample tasks
    const sampleTasks = [
      {
        userEmail: testEmail,
        title: "Complete project proposal",
        description: "Write and submit the Q1 project proposal for the new client",
        status: "pending",
        priority: "high",
        isUrgent: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userEmail: testEmail,
        title: "Review code changes",
        description: "Review pull requests from the development team",
        status: "in-progress",
        priority: "medium",
        isUrgent: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userEmail: testEmail,
        title: "Update documentation",
        description: "Update API documentation with new endpoints",
        status: "pending",
        priority: "low",
        isUrgent: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userEmail: testEmail,
        title: "Team meeting preparation",
        description: "Prepare agenda and materials for weekly team meeting",
        status: "completed",
        priority: "medium",
        isUrgent: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userEmail: testEmail,
        title: "Bug fix: Login issue",
        description: "Fix the authentication bug reported by users",
        status: "in-progress",
        priority: "high",
        isUrgent: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userEmail: testEmail,
        title: "Database optimization",
        description: "Optimize slow queries in the user management system",
        status: "pending",
        priority: "medium",
        isUrgent: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userEmail: testEmail,
        title: "Client presentation",
        description: "Prepare slides for client presentation next week",
        status: "pending",
        priority: "high",
        isUrgent: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userEmail: testEmail,
        title: "Code refactoring",
        description: "Refactor legacy code in the payment module",
        status: "completed",
        priority: "low",
        isUrgent: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    // Clear existing tasks for test user
    await db.collection("tasks").deleteMany({ userEmail: testEmail })

    // Insert sample tasks
    await db.collection("tasks").insertMany(sampleTasks)

    console.log(`Created ${sampleTasks.length} sample tasks`)
    console.log("Database seeding completed successfully!")
  } catch (error) {
    console.error("Error seeding database:", error)
  } finally {
    await client.close()
  }
}

seedDatabase()
