import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is not set');
}

// Interface untuk request body register warga
interface RegisterWargaRequest {
  namaLengkap: string;
  nik: string;
  umur: number;
  nomorHP: string;
  alamat: string;
  email: string;
  password: string;
}

// Interface untuk request body register admin
interface RegisterAdminRequest {
  namaLengkap: string;
  nik: string;
  umur: number;
  nomorHP: string;
  alamat: string;
  email: string;
  password: string;
  jabatan: string;
  wilayahRT: string;
}

// Interface untuk request body register super admin
interface RegisterSuperAdminRequest {
  namaLengkap: string;
  nomorHP: string;
  username: string;
  email: string;
  password: string;
}

// Register warga endpoint
router.post('/register/warga', async (req: Request, res: Response): Promise<void> => {
  const { namaLengkap, nik, umur, nomorHP, alamat, email, password }: RegisterWargaRequest = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      res.status(400).json({ message: 'Email sudah terdaftar' });
      return;
    }
    const user = await prisma.user.create({
      data: {
        namaLengkap,
        nik,
        umur,
        nomorHp: nomorHP,
        alamat,
        email,
        password: hashedPassword,
      },
    });
    res.status(201).json({ message: 'Registrasi WARGA berhasil', user });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat registrasi' });
    return;
  }
});

// Register admin endpoint
router.post('/register/admin', async (req: Request, res: Response): Promise<void> => {
  const { namaLengkap, nik, umur, nomorHP, alamat, email, password, jabatan, wilayahRT }: RegisterAdminRequest = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingAdmin = await prisma.adminRtRw.findUnique({ where: { email } });
    if (existingAdmin) {
      res.status(400).json({ message: 'Email sudah terdaftar' });
      return;
    }
    const admin = await prisma.adminRtRw.create({
      data: {
        namaLengkap,
        nik,
        umur,
        nomorHp: nomorHP,
        alamat,
        email,
        password: hashedPassword,
        jabatan,
        wilayahRt: wilayahRT,
      },
    });
    res.status(201).json({ message: 'Registrasi ADMIN berhasil', admin });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat registrasi' });
    return;
  }
});

// Register super admin endpoint
router.post('/register/superadmin', async (req: Request, res: Response): Promise<void> => {
  const { namaLengkap, nomorHP, username, email, password }: RegisterSuperAdminRequest = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingSuperAdmin = await prisma.superAdmin.findUnique({ where: { email } });
    if (existingSuperAdmin) {
      res.status(400).json({ message: 'Email sudah terdaftar' });
      return;
    }
    const superAdmin = await prisma.superAdmin.create({
      data: {
        namaLengkap,
        nomorHp: nomorHP,
        username,
        email,
        password: hashedPassword,
      },
    });
    res.status(201).json({ message: 'Registrasi SUPER_ADMIN berhasil', superAdmin });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat registrasi' });
    return;
  }
});

// Login warga endpoint
router.post('/login/warga', async (req: Request, res: Response): Promise<void> => {
  const { email, password }: { email: string; password: string } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json({ message: 'Email tidak ditemukan' });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Password salah' });
      return;
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: 'WARGA' }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login berhasil', token, role: 'WARGA' });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat login' });
    return;
  }
});

// Login admin endpoint
router.post('/login/admin', async (req: Request, res: Response): Promise<void> => {
  const { email, password }: { email: string; password: string } = req.body;

  try {
    const user = await prisma.adminRtRw.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json({ message: 'Email tidak ditemukan' });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Password salah' });
      return;
    }

    const role = user.jabatan === 'RT' ? 'ADMIN_RT' : 'ADMIN_RW';
    const token = jwt.sign({ id: user.id, email: user.email, role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login berhasil', token, role });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat login' });
    return;
  }
});

// Login super admin endpoint
router.post('/login/superadmin', async (req: Request, res: Response): Promise<void> => {
  const { email, password }: { email: string; password: string } = req.body;

  try {
    const user = await prisma.superAdmin.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json({ message: 'Email tidak ditemukan' });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Password salah' });
      return;
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: 'SUPER_ADMIN' }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login berhasil', token, role: 'SUPER_ADMIN' });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat login' });
    return;
  }
});

// Profile endpoint
router.get('/profile', async (req: Request, res: Response): Promise<void> => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Token tidak ditemukan' });
    return;
  }
  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      res.status(404).json({ message: 'User tidak ditemukan' });
      return;
    }
    res.json({ namaLengkap: user.namaLengkap, email: user.email });
  } catch (error) {
    res.status(401).json({ message: 'Token tidak valid' });
  }
});

export default router;