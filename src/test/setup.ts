/// <reference types="vitest/jsdom" />
import '@testing-library/jest-dom/vitest'

import { vi } from 'vitest'

// Bind persisted stores to jsdom storage instead of Node's experimental Web Storage.
vi.stubGlobal('localStorage', jsdom.window.localStorage)
