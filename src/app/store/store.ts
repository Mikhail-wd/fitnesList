import { create } from 'zustand'


interface visitsCounter {
    count: number | null | undefined
    set: (value: number | null | undefined) => void
}

const visitsCounter = create<visitsCounter>((set) => ({
    count: 0,
    set: (value) => set({ count: value }),
}))

export default visitsCounter