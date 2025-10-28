import assert from 'assert';

#!/usr/bin/env node

export function sum(a: number, b: number): number {
    return a + b;
}

// Добавляйте сюда другие тесты
type Test = { name: string; fn: () => void };

const tests: Test[] = [
    { name: 'sum positive', fn: () => assert.strictEqual(sum(2, 3), 5) },
    { name: 'sum negative', fn: () => assert.strictEqual(sum(-1, -2), -3) },
    { name: 'sum zero', fn: () => assert.strictEqual(sum(0, 0), 0) },
];

function run() {
    let failed = 0;
    for (const t of tests) {
        try {
            t.fn();
            console.log(`✓ ${t.name}`);
        } catch (e) {
            failed++;
            console.error(`✗ ${t.name}`);
            console.error((e as Error).message);
        }
    }

    if (failed) {
        console.error(`${failed} test(s) failed`);
        process.exit(1);
    } else {
        console.log('All tests passed');
    }
}

if (require.main === module) run();