import { Bench } from 'tinybench'
import { bitflag } from '../../src/index.ts'
import { BENCHMARK_CONFIG, FLAGS } from '../utils/setup.ts'
import type { BenchmarkResult, OperationName, SuiteResults } from '../utils/setup.ts'

export async function runbitfSuite(): Promise<SuiteResults> {
  const startTime = Date.now()

  console.log('\n🚀 Running bitf benchmark suite...')

  console.log('   Warming up...')
  const warmupBench = new Bench({ time: BENCHMARK_CONFIG.warmupTime })
  const warmupFlag = bitflag(FLAGS.FLAG_0)

  warmupBench.add('warmup', () => warmupFlag.has(FLAGS.FLAG_0))

  for (let i = 0; i < BENCHMARK_CONFIG.warmupIterations; i += 1) {
    await warmupBench.run()
  }

  const singleFlag = bitflag(FLAGS.FLAG_0)
  const multiFlags = bitflag(FLAGS.FLAG_0 | FLAGS.FLAG_1 | FLAGS.FLAG_2)
  const allFlags = bitflag(FLAGS.ALL)

  const bench = new Bench({
    time: BENCHMARK_CONFIG.benchmarkTime,
  })

  bench
    .add('has(single)', () => singleFlag.has(FLAGS.FLAG_0))
    .add('has(double)', () => multiFlags.has(FLAGS.FLAG_0, FLAGS.FLAG_1))
    .add('hasAny()', () => multiFlags.hasAny(FLAGS.FLAG_0, FLAGS.FLAG_5))
    .add('hasExact()', () => multiFlags.hasExact(FLAGS.FLAG_0, FLAGS.FLAG_1, FLAGS.FLAG_2))

    .add('add(single)', () => singleFlag.add(FLAGS.FLAG_5))
    .add('add(multiple)', () => singleFlag.add(FLAGS.FLAG_5, FLAGS.FLAG_6))
    .add('remove(single)', () => multiFlags.remove(FLAGS.FLAG_1))
    .add('remove(multiple)', () => allFlags.remove(FLAGS.FLAG_0, FLAGS.FLAG_1))
    .add('toggle()', () => multiFlags.toggle(FLAGS.FLAG_5))
    .add('clear()', () => allFlags.clear())

    .add('value', () => multiFlags.value)
    .add('valueOf()', () => multiFlags.valueOf())

  console.log('   Running benchmarks...')
  await bench.run()

  const results = new Map<OperationName, BenchmarkResult>()

  for (const task of bench.tasks) {
    const name = task.name as OperationName
    results.set(name, {
      name: task.name,
      ops: Math.round(task.result?.hz || 0),
      rme: task.result?.rme || 0,
      samples: task.result?.samples?.length || 0,
      mean: task.result?.mean,
      sd: task.result?.sd,
    })
  }

  const totalTime = Date.now() - startTime
  console.log(`   ✅ bitf suite completed in ${(totalTime / 1000).toFixed(2)}s`)

  return {
    implementation: 'bitf',
    results,
    totalTime,
  }
}
