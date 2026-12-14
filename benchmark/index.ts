import { runBenchmarks } from './runner.ts'

runBenchmarks().catch(error => {
  console.error('Benchmark failed:', error)
  process.exit(1)
})
