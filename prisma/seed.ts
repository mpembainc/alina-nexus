import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()

async function main() {
  const dataPath = path.join(process.cwd(), 'data', 'gallery.json')
  const images = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))

  console.log('Seeding gallery images...')

  for (const img of images) {
    await prisma.galleryImage.create({
      data: {
        url: img.url,
        title: img.title,
      },
    })
  }

  console.log('Seeding default admin user...')
  const bcrypt = require('bcryptjs')
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  await prisma.user.upsert({
    where: { email: 'admin@alina.com' },
    update: {},
    create: {
      fullName: 'System Administrator',
      email: 'admin@alina.com',
      password: hashedPassword,
      isAdmin: true,
    },
  })

  console.log('Seeding complete.')
}

main()
  .catch((e) => {
    if (e instanceof Error) {
      console.error(e.message)
    } else {
      console.error(e)
    }
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
