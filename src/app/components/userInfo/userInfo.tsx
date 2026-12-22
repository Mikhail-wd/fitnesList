"use client"
import visitsCounter from "@/app/store/store";
import { Me } from "../../../api/api"

export default function UserInfo({ id, membership, name }: Me) {

    const counter = visitsCounter((state) => state.count)

    return (
        <div className="bg-gray-700 w-full m-y-2 rounded-xl py-2 px-4 lg:py-4 text-cyan-100 sm:w-3/4 lg:w-3/5" key={id}>
            <p className="text-[14px] sm:text-[16px] lg:text-[20px] font-semibold pb-4">Здравствуйте {name}</p>
            <h1 className="text-[16px] md:text-[19px] pb-4 font-semibold w-full text-center">Ваш абонемент:</h1>
            <ul className="text-[12px] flex flex-col lg:text-[18px]">
                <li className="pb-1">Ваша подписка заканчиваеться {new Date(membership?.endDate).toLocaleDateString("ru-RU")}</li>
                <li className="pb-1">Количество занятий в тарифе: {membership?.planTitle}.</li>
                <li className="pb-1">Количество оставшихся занятий: {counter}.</li>
            </ul>
        </div>
    )
}