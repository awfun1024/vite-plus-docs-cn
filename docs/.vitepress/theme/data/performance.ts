export interface PerformanceData {
  name: string
  percentage: number
  time: string
  isPrimary?: boolean
}

export const devPerformance: PerformanceData[] = [
  { name: 'Vite Dev', percentage: 15, time: '102MS', isPrimary: true },
  { name: 'Webpack', percentage: 50, time: '2.38S' },
  { name: 'Rspack', percentage: 60, time: '2.38S' },
  { name: 'Vite 7', percentage: 90, time: '2.38S' },
  { name: 'NextJS', percentage: 100, time: '2.38S' },
]
