type listFilter = {
    today: () => void,
    all: () => void,
    nextSix: () => void,
    active: number
}

export default function ListFilter({ today, all, nextSix, active }: listFilter) {
    return (
        <ul className="flex flex-nowrap text-[15px] sm:text-2xl text-cyan-100 gap-2 mb-3">
            <li className={`${active === 2 ? "text-cyan-400" : "text-cyan-100"} hover:border-b-2 hover:cursor-pointer`} onClick={() => today()}>Сегодня </li>
            <li className="border-b-2 border-transparent">/</li>
            <li className={`${active === 3 ? "text-cyan-400" : "text-cyan-100"} hover:border-b-2 hover:cursor-pointer `} onClick={() => nextSix()}> Ближайшие 6 дней </li>
            <li className="border-b-2 border-transparent">/</li>
            <li className={`${active === 1 ? "text-cyan-400" : "text-cyan-100"} hover:border-b-2 hover:cursor-pointer `} onClick={() => all()}> Все</li>
        </ul>
    )
}