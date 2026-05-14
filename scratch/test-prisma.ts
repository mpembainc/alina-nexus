import { PrismaClient } from '@prisma/client'
try {
  const prisma = new PrismaClient()
  console.log('Success with empty constructor')
} catch (e) {
  if (e instanceof Error) {
    console.log('Failed with empty constructor:', e.message)
  } else {
    console.log('An unknown error occurred:', e)
  }
}
