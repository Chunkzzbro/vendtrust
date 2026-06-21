import { z } from 'zod'

export const PAN = z.string()
  .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, {
    message: 'PAN must be 10 characters: 5 letters, 4 digits, 1 letter'
  })

export const CIN = z.string()
  .length(21, 'CIN must be exactly 21 characters')

export const GSTIN = z.string()
  .length(15, 'GSTIN must be exactly 15 characters')

export const IndianMobile = z.string()
  .regex(/^[6-9]\d{9}$/, 'Must be a valid 10-digit Indian mobile number')

export const Email = z.string().email('Must be a valid email address')
