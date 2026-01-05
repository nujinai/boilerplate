import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DashboardPage from '~/pages/app/index.vue'

// Mock useSupabaseUser
const mockUseSupabaseUser = vi.fn()
vi.stubGlobal('useSupabaseUser', mockUseSupabaseUser)

describe('Dashboard', () => {
    it('renders the stats', async () => {
        mockUseSupabaseUser.mockReturnValue({ value: { email: 'test@example.com' } })

        const component = await mountSuspended(DashboardPage, {
            global: {
                stubs: {
                    NuxtLink: true
                },
                mocks: {
                    $colorMode: { preference: 'light', value: 'light', unknown: false },
                    $t: (key: string) => key,
                    useI18n: () => ({
                        t: (key: string) => key
                    })
                }
            }
        })
        expect(component.text()).toContain('dashboard_overview')
        expect(component.text()).toContain('31K')
    })
})
