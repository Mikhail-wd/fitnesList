"use client"
import { api, GymClass } from "@/api/api"
import { useEffect, useState } from "react"
import ListItem from "./listItem/listItem"
import ListFilter from "../listFilter/listFilter"
import ButtonNormal from "../buttons/button-n"

enum activeFilter { all = 1, today = 2, closestSix = 3 }

type ScheduleList = {
    bookingCounter: () => void
}
export default function ScheduleList() {
    const [schedule, setSchedule] = useState<null | Array<GymClass>>(null)
    const [sortedSchedule, setSortedSchedule] = useState<null | Array<GymClass>>(null)
    const [scheduleError, setScheduleError] = useState<string | null>(null)
    const [activeFilter, setActiveFilter] = useState<activeFilter>(1)

    function sortingByTrainer(value: Array<GymClass>) {
        return value.sort((a, b) => a.trainer.localeCompare(b.trainer))
    }

    function today(value: Array<GymClass>) {
        setActiveFilter(2)
        let today = new Date().toLocaleDateString("ru-RU")
        function filteringTodays(value: string) {
            return new Date(value).toLocaleDateString("ru-RU")
        }
        setSortedSchedule(value.filter(elem => filteringTodays(elem.start) == today))
    }

    function closestSix(value: Array<GymClass>) {
        setActiveFilter(3)
        let day = 24 * 60 * 60 * 1000
        let today = Date.now()
        function tomilliseconds(time: string) {
            return Date.parse(time);
        }
        let sortedArray = value.filter(elem => (tomilliseconds(elem.start) - today) / day <= 6)
        setSortedSchedule(sortedArray)
    }

    function all(value: Array<GymClass>) {
        setActiveFilter(1)
        setSortedSchedule([...value])
    }
    function requestList() {
        api.getSchedule().then(data => {
            setSchedule(sortingByTrainer(data))
            setSortedSchedule(sortingByTrainer(data))
        }).catch(error => setScheduleError(error.message))
    }

    useEffect(() => {
        requestList()
    }, [])

    return (
        <>
            {schedule !== null ? <ListFilter today={() => today(schedule)} all={() => all(schedule)} nextSix={() => closestSix(schedule)} active={activeFilter} /> : null}
            <ul className="flex flex-col lg:flex-row md:flex-wrap lg:justify-between content-start gap-y-3 w-full m-y-2 py-2 lg:py-4 text-cyan-100 sm:w-3/4 lg:w-4/5">
                {schedule == null ? <>
                    <p className="text-cyan-100 font-bold text-2xl pb-5 w-full text-center">{scheduleError}</p>
                    <p className="w-full text-center"><ButtonNormal active={true} click={() => requestList()}>Загрузить</ButtonNormal></p>
                </> :
                    sortedSchedule !== null && schedule !== null ?
                        sortedSchedule.map(elem => {
                            return (
                                <ListItem
                                    key={elem.id}
                                    title={elem.title}
                                    id={elem.id}
                                    trainer={elem.trainer}
                                    start={elem.start}
                                    room={elem.room}
                                    durationMin={elem.durationMin}
                                    capacity={elem.capacity}
                                    booked={elem.booked}
                                />
                            )
                        }) : <>
                            <p className="text-cyan-100 font-bold text-2xl pb-5 w-full text-center">{scheduleError}</p>
                            <p className="w-full text-center"><ButtonNormal active={true} click={() => requestList()}>Загрузить</ButtonNormal></p>
                        </>

                }
            </ul>
        </>
    )
}