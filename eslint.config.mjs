// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    // --- JavaScript --- 
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    rules: {
      // Ungenutzte Variablen und Imports als Fehler behandeln
      'no-unused-vars': 'error'
    }
  },
  {
    // --- TypeScript & Vue ---
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts', '**/*.vue'],
    rules: {
      // Explizite any-Typen verbieten
      '@typescript-eslint/no-explicit-any': 'error',

      // JavaScript-Regel durch TypeScript-Variante ersetzen
      'no-unused-vars': 'off',

      // Ungenutzte Variablen und Imports als Fehler behandeln
      '@typescript-eslint/no-unused-vars': 'error'
    }
  }
)