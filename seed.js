const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Table = require('./models/Table');
const Category = require('./models/Category');
const MenuItem = require('./models/MenuItem');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
};

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Table.deleteMany({});
    await Category.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create users
    const adminPassword = await bcrypt.hash('admin123', 10);
    const staffPassword = await bcrypt.hash('staff123', 10);
    const customerPassword = await bcrypt.hash('customer123', 10);

    await User.insertMany([
      {
        name: 'Admin User',
        email: 'admin@restaurant.com',
        passwordHash: adminPassword,
        role: 'admin'
      },
      {
        name: 'Staff Member',
        email: 'staff@restaurant.com',
        passwordHash: staffPassword,
        role: 'staff'
      },
      {
        name: 'John Customer',
        email: 'customer@example.com',
        passwordHash: customerPassword,
        role: 'customer'
      }
    ]);
    console.log('✓ Created users (admin, staff, customer)');

    // Create tables
    const tables = [];
    for (let i = 1; i <= 10; i++) {
      tables.push({
        number: i,
        qrSlug: `table-${i}-${Date.now()}`
      });
    }
    await Table.insertMany(tables);
    console.log('✓ Created 10 tables');

    // Create categories
    const categories = await Category.insertMany([
      { name: 'Appetizers', displayOrder: 1 },
      { name: 'Main Course', displayOrder: 2 },
      { name: 'Desserts', displayOrder: 3 },
      { name: 'Beverages', displayOrder: 4 },
      { name: 'Salads', displayOrder: 5 }
    ]);
    console.log('✓ Created categories');

    // Create menu items
    const appetizersId = categories[0]._id;
    const mainCourseId = categories[1]._id;
    const dessertsId = categories[2]._id;
    const beveragesId = categories[3]._id;
    const saladsId = categories[4]._id;

    const menuItems = [
      // Appetizers
      {
        name: 'Bruschetta',
        description: 'Toasted bread with fresh tomatoes, basil, and olive oil',
        price: 8.99,
        categoryId: appetizersId,
        imageUrl: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400',
        tags: ['vegetarian', 'italian'],
        popularity: 45
      },
      {
        name: 'Chicken Wings',
        description: 'Crispy wings with your choice of sauce',
        price: 12.99,
        categoryId: appetizersId,
        imageUrl: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400',
        tags: ['spicy', 'popular'],
        popularity: 78
      },
      {
        name: 'Mozzarella Sticks',
        description: 'Golden fried mozzarella with marinara sauce',
        price: 9.99,
        categoryId: appetizersId,
        imageUrl: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=400',
        tags: ['vegetarian', 'cheese'],
        popularity: 52
      },
      {
        name: 'Spring Rolls',
        description: 'Crispy vegetable spring rolls with sweet chili sauce',
        price: 7.99,
        categoryId: appetizersId,
        imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400',
        tags: ['vegetarian', 'asian'],
        popularity: 38
      },
      // Main Course
      {
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon with lemon butter sauce',
        price: 24.99,
        categoryId: mainCourseId,
        imageUrl: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400',
        tags: ['seafood', 'healthy'],
        popularity: 92
      },
      {
        name: 'Ribeye Steak',
        description: '12oz premium ribeye with garlic mashed potatoes',
        price: 32.99,
        categoryId: mainCourseId,
        imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400',
        tags: ['beef', 'premium'],
        popularity: 105
      },
      {
        name: 'Chicken Alfredo',
        description: 'Creamy fettuccine alfredo with grilled chicken',
        price: 18.99,
        categoryId: mainCourseId,
        imageUrl: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400',
        tags: ['pasta', 'italian'],
        popularity: 87
      },
      {
        name: 'Vegetable Curry',
        description: 'Mixed vegetables in aromatic curry sauce',
        price: 16.99,
        categoryId: mainCourseId,
        imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
        tags: ['vegetarian', 'vegan', 'spicy'],
        popularity: 64
      },
      {
        name: 'Margherita Pizza',
        description: 'Classic pizza with fresh mozzarella and basil',
        price: 14.99,
        categoryId: mainCourseId,
        imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
        tags: ['pizza', 'vegetarian'],
        popularity: 96
      },
      // Salads
      {
        name: 'Caesar Salad',
        description: 'Romaine lettuce with parmesan and Caesar dressing',
        price: 11.99,
        categoryId: saladsId,
        imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
        tags: ['salad', 'vegetarian'],
        popularity: 58
      },
      {
        name: 'Greek Salad',
        description: 'Fresh vegetables with feta cheese and olives',
        price: 12.99,
        categoryId: saladsId,
        imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
        tags: ['salad', 'healthy'],
        popularity: 42
      },
      // Desserts
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center',
        price: 8.99,
        categoryId: dessertsId,
        imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
        tags: ['chocolate', 'dessert'],
        popularity: 89
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee',
        price: 7.99,
        categoryId: dessertsId,
        imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
        tags: ['italian', 'dessert'],
        popularity: 67
      },
      {
        name: 'Cheesecake',
        description: 'New York style cheesecake with berry compote',
        price: 8.49,
        categoryId: dessertsId,
        imageUrl: 'https://images.unsplash.com/photo-1533134242716-a7fb764f0b50?w=400',
        tags: ['dessert', 'cheese'],
        popularity: 71
      },
      // Beverages
      {
        name: 'Fresh Lemonade',
        description: 'House-made lemonade with fresh lemons',
        price: 3.99,
        categoryId: beveragesId,
        imageUrl: 'https://images.unsplash.com/photo-1523677011781-c91d1ebb6a1e?w=400',
        tags: ['beverage', 'refreshing'],
        popularity: 62
      },
      {
        name: 'Iced Coffee',
        description: 'Cold brew coffee over ice',
        price: 4.49,
        categoryId: beveragesId,
        imageUrl: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
        tags: ['coffee', 'cold'],
        popularity: 84
      },
      {
        name: 'Soft Drink',
        description: 'Coca-Cola, Sprite, or other soft drinks',
        price: 2.99,
        categoryId: beveragesId,
        imageUrl: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400',
        tags: ['beverage', 'soft drink'],
        popularity: 93
      }
    ];

    await MenuItem.insertMany(menuItems);
    console.log('✓ Created menu items');

    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('📧 Login credentials:');
    console.log('   Admin:    admin@restaurant.com / admin123');
    console.log('   Staff:    staff@restaurant.com / staff123');
    console.log('   Customer: customer@example.com / customer123');
    console.log('\n🚀 You can now start the application!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();