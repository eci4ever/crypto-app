import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { CoinMarket } from '../services/types.ts'
import CoinTable from './CoinTable.tsx'

afterEach(cleanup)

describe('CoinTable missing market data', () => {
  it('keeps the table visible when a coin has no 24-hour price change', () => {
    const coin: CoinMarket = {
      id: 'new-coin', symbol: 'new', name: 'New Coin', image: '/coin.png',
      current_price: 12, market_cap: 1_000_000, market_cap_rank: 50,
      total_volume: 20_000, price_change_percentage_24h: null,
      sparkline_in_7d: { price: [10, 11, 12] },
    }
    render(<CoinTable coins={[coin]} currency="usd" />)
    const row = screen.getByRole('row', { name: /New Coin/ })
    expect(screen.getByRole('table')).toBeVisible()
    expect(within(row).getByRole('link', { name: /New Coin/ })).toHaveAttribute('href', '/coin/new-coin')
    expect(within(row).getByText('$12.00')).toBeVisible()
    expect(within(row).getByText('—')).toHaveClass('text-slate-400')
    expect(row.querySelector('polyline')).toHaveAttribute('stroke', '#94a3b8')
  })
})
