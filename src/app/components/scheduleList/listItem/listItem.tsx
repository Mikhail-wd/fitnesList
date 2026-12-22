"use client"
import visitsCounter from "@/app/store/store"
import { useState } from "react"
import { GymClass, api, Booking } from "@/api/api"
import ButtonNormal from "../../buttons/button-n"

export default function ListItem(props: GymClass) {
    const setCounter = visitsCounter((state) => state.set)
    const [loading, setLoading] = useState<boolean>(false)
    const [subscribeCheck, setSubscribeCheck] = useState<null | Booking>(null)
    const [stateCheck, setStateCheck] = useState<string | null>(null)

    const currentTime = new Date().getTime()
    const timeStemp = new Date(props.start).getTime()

    function checkBooking(value: number) {
        setLoading(true)
        setStateCheck(null)
        api.bookClass(value).then(data => {
            console.log(data)
            setSubscribeCheck({ ...data.booking })
            if (data.visitsLeft !== null) {
                setCounter(data.visitsLeft)
            }
            setLoading(false)
        }).catch(error => {
            setStateCheck(error.message)
            setLoading(false)
        })
    }

    // function unSub(value: number) {
    //     setLoading(true)
    //     setStateCheck(null)
    //     api.cancelBooking(value).then(data => {
    //         setSubscribeCheck(null)
    //         setStateCheck(null)
    //         setLoading(false)
    //         console.log(data, props.booked)
    //         if (data.visitsLeft !== null) {
    //             setCounter(data.visitsLeft)
    //         }
    //     }).catch(error => {
    //         setStateCheck(error.message)
    //         setLoading(false)
    //     })
    // }

    function dateFormating(value: string) {
        let date = new Date(value)
        return (date.getDate() + "." + (date.getMonth() + 1) + "." + date.getFullYear())
    }

    function timeFormat(value: string) {
        let date = new Date(value)
        let time = date.toLocaleTimeString("ru-Ru")
        return (time.slice(0, -3))
    }
    console.log(stateCheck)
    return (
        <div className={`${timeStemp - currentTime <= 0 ? "bg-gray-400" : "bg-gray-700"} w-full m-y-2 rounded-xl py-2 px-4 lg:py-4 text-cyan-100 sm:w-full md:w-full lg:w-[48%] mx-0.5 lg:shrink pb-3`}>
            <p className="font-bold text-[18px] lg:text-2xl w-full text-center">{props.title}</p>
            <p className="pb-5">Тренер: <span className="font-semibold text-cyan-400">{props.trainer}</span></p>
            <p>Дата проведение занятия: <span className="underline">{dateFormating(props.start)}</span></p>
            <p>Время проведение занятия: <span className="font-semibold text-[18px] tracking-wider">{timeFormat(props.start)}</span></p>
            <p className="pb-3">Длительность занятия: {props.durationMin} минут</p>
            <p><span className="font-bold text-[18px]">{props.room} </span>- осталось мест: <span className="text-[21px] font-bold text-cyan-400">{(props.capacity - props.booked) <= 0 ? "Мест нет" : props.capacity - props.booked}</span></p>
            <p className="w-full text-center py-3 flex gap-1.5 justify-center">
                {
                    stateCheck == "Вы уже записаны" || subscribeCheck !== null ? <>
                        <ButtonNormal active={false}
                            click={() => {}} >
                            Записатся
                        </ButtonNormal>
                        <ButtonNormal active={(timeStemp - currentTime <= 0) || (props.capacity - props.booked == 0) ? false : true}
                            click={() => {}}>
                            Отписатся
                        </ButtonNormal> </> :
                        <ButtonNormal active={(timeStemp - currentTime <= 0) || (props.capacity - props.booked == 0) ? false : true}
                            click={() => checkBooking(props.id)}>
                            {!loading ? "Записатся" : "Обработка запроса..."}
                        </ButtonNormal>
                }
            </p>
            {stateCheck !== null ? <p className="text-[13px] w-full text-center text-red-500">*{stateCheck}</p> : null}
        </div>
    )
}