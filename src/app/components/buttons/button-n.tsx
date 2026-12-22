"use client"

import { ReactNode } from "react"

type button = {
    disabled?: boolean
    active: boolean
    children: string ,
    click?: () => void
}

export default function ButtonNormal({ children, click = () => console.log("Button clicked"), active = true , disabled  }: button) {

    if (active === true) {
        return (
            <button onClick={() => click()} className="bg-blue-600 rounded-md py-1 px-3 text-sm lg:text-lg
             font-bold pb-1 text-blue-200 hover:cursor-pointer w-fit">
                {children}
            </button>
        )
    } else {
        return (
            <button  className="bg-blue-200 rounded-md py-1 px-3 text-sm lg:text-lg
             font-bold pb-1 text-gray-400 w-fit">
                {children}
            </button>
        )
    }

}