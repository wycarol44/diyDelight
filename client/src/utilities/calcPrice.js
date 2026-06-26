// Base prices for each option category
export const PRICES = {
  exterior: {
    'Midnight Black':  8000,
    'Pearl White':     8500,
    'Racing Red':      9000,
    'Ocean Blue':      8200,
    'Forest Green':    8300,
  },
  interior: {
    'Leather Cream':   6000,
    'Suede Gray':      5500,
    'Carbon Black':    7000,
    'Velvet Red':      6800,
  },
  wheels: {
    'Standard 16"':   2000,
    'Sport 18"':       3500,
    'Alloy 19"':       4500,
    'Off-Road 20"':    5000,
  },
  engine: {
    'Hybrid 2.0L':   15000,
    'Inline-4 2.5L': 18000,
    'V6 3.5L':       25000,
    'V8 Turbo':      30000,
  }
}

// Base car price
export const BASE_PRICE = 20000

/**
 * Calculate total price given selected options.
 * @param {{ exterior: string, interior: string, wheels: string, engine: string }} options
 * @returns {number} total price in dollars
 */
export const calcTotalPrice = ({ exterior, interior, wheels, engine }) => {
  const extPrice  = PRICES.exterior[exterior]  ?? 0
  const intPrice  = PRICES.interior[interior]  ?? 0
  const whlPrice  = PRICES.wheels[wheels]      ?? 0
  const engPrice  = PRICES.engine[engine]      ?? 0
  return BASE_PRICE + extPrice + intPrice + whlPrice + engPrice
}

export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price)
