import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from './prisma.service.js';

// Get-ChildItem Env:
async function createAdmin() {
  const prisma = new PrismaService();

  try {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error('Admin credentials are required');
    }

    await prisma.$connect();

    // Check existing user
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log('This email already exists');
      return;
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create Admin
    const admin = await prisma.user.create({
      data: {
        firstName: 'Hospital',
        lastName: 'Admin',
        email,
        passwordHash,
        role: 'ADMIN',
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
      },
    });

    console.log('Admin created successfully');
    console.log(admin);
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
