type background = {
    children?: React.ReactNode
}

export default function Background({ children }: background) {
    return (
        <div className="bg-gray-900 h-dvh overflow-scroll flex flex-col pt-5 lg:pt-10 items-center px-2 sm:px-4 text-white">
            {children}
        </div>
    )
}