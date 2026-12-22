"use client"
import visitsCounter from "./store/store";
import { api, Me } from "@/api/api";
import { useState, useEffect } from "react";
import UserInfo from "./components/userInfo/userInfo";
import Background from "./components/background/background";
import ScheduleList from "./components/scheduleList/scheduleList";



export default function Home() {
  const setCounter = visitsCounter((state) => state.set)

  const [user, setUser] = useState<Me | null>(null)
  const [userError, setUserError] = useState<null | string>(null)

  useEffect(() => {
    api.getMe().then(data => {
      let counter = data.membership?.visitsLeft
      if (data !== null || data !== undefined) {
        setCounter(counter)
      }
      setUser(data)
      setUserError(null)
    }).catch(error => { setUser(null), setUserError(error.message) })
  }, [])

  return (
    <Background>
      {user == null ? <p className="text-cyan-100 font-bold text-2xl pb-5 w-full px-3 text-center">{userError}</p> :
        <UserInfo id={user?.id} name={user?.name} membership={user?.membership} />}
      <p className="font-bold text-2xl sm:text-4xl pb-4">Расписание занятий</p>
      <ScheduleList />
    </Background>
  );
}
