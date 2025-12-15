import type { PeriodId } from '../lib/types'

export const images: {
  hero: string
  periods: Partial<Record<PeriodId, string>>
} = {
  // Place your generated image here: `public/images/hero.png`
  hero: '/images/hero.png',
  // Put these files into: `public/images/`
  periods: {
    birth: '/images/period-birth-konstantinovo.png',
    childhood: '/images/period-childhood-school.png',
    moscow: '/images/period-moscow-1910s.png',
    petersburg: '/images/period-petersburg-nevsky.png',
    revolution: '/images/period-revolution-street.png',
    duncan: '/images/period-duncan-travel.png',
    return: '/images/period-return-autumn.png',
    death: '/images/period-death-leningrad.png',
  },
}


