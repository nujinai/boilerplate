import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Header from '~/components/app/Header.vue'

// Mock useI18n
const mockT = vi.fn((key) => key)
const mockLocale = { value: 'en' }
vi.mock('vue-i18n', () => ({
    useI18n: () => ({
        t: mockT,
        locale: mockLocale
    })
}))

describe('i18n Support', () => {
    it('uses translation keys in Header', async () => {
        const component = await mountSuspended(Header, {
            global: {
                stubs: {
                    NuxtLink: { template: '<a><slot /></a>' },
                    ThemeToggle: true
                },
                mocks: {
                    $colorMode: { preference: 'light', value: 'light', unknown: false },
                    $t: mockT
                }
            }
        })

        expect(mockT).toHaveBeenCalledWith('features_nav')
        expect(mockT).toHaveBeenCalledWith('pricing_nav')
        expect(mockT).toHaveBeenCalledWith('login')
        expect(mockT).toHaveBeenCalledWith('get_started')
    })
})
