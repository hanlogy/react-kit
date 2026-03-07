// https://kulshekhar.github.io/ts-jest/docs
import type { Config } from 'jest';
import { createDefaultPreset } from 'ts-jest';

const config: Config = {
  ...createDefaultPreset({
    tsconfig: '<rootDir>/tsconfig.jest.json',
  }),

  testEnvironment: 'node',
  roots: ['<rootDir>/__test__'],
  moduleFileExtensions: ['ts', 'js'],
  testMatch: ['**/*.test.ts'],
} satisfies Config;

export default config;
