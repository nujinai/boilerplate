import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppHeader from '~/components/app/Header.vue'

describe('AppHeader', () => {
    it('can mount the component', async () => {
        const component = await mountSuspended(AppHeader, {
            global: {
                stubs: {
                    NuxtLink: { template: '<a><slot /></a>' },
                    ThemeToggle: true
                },
                mocks: {
                    $colorMode: { preference: 'light', value: 'light', unknown: false },
                    $t: (key: string) => key
                }
            }
        })
        expect(component.text()).toContain('NuxtBoilerplate')
    })
})
