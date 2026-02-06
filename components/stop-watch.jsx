
import '../App.css';


import alarm from '../assets/alarm.mp3';

import { useState, useRef } from "react";


let index = 0;
let started = false;
let alarmTime="";
let currentTime="";
let Alarm="No";
export function Stop_watch() {


    let [time, settime] = useState({ hr: 0, min: 0, sec: 0, mil: 0 });
    let [status, statusUpdate] = useState();
    let [lap, lapIt] = useState([]);
     const alarmRef = useRef(new Audio(alarm));

    let updhr = time.hr;
    let updmin = time.min;
    let updsec = time.sec;
    let updmil = time.mil;

    function start() {
        if (!started) {
            started = true;
            statusUpdate(setInterval(clock, 10))
        }
    }

    function stop() {
        started = false;
        clearInterval(status);

    }

    function reset() {
        started = false;
        clearInterval(status)
        settime({ hr: 0, min: 0, sec: 0, mil: 0 })
        lapIt([]);

    }
    function clock() {
        updmil++
        if (updmil === 60) {
            updmil = 0;
            updsec++;
        }
        if (updsec === 60) {
            updsec = 0;
            updmin++;
        }
        if (updmin === 60) {
            updhr = 0;
            updhr++;
        }
        return (settime({ hr: updhr, min: updmin, sec: updsec, mil: updmil }))
    }
    let laparr = []
    function nowlap() {
        if (started) {
            index++;
            let Time = `${time.hr}:` + `${time.min}:` + `${time.sec}:` + `${time.mil}`;
            laparr = [index, Time];
            lapIt((p) => [...p, laparr])
        }
    }

    function handleAlaram(e) {
        if(!started){
        Alarm="Yes";
       alarmTime=e.target.value;
        }
    }
   currentTime=`0${time.hr}:`+`0${time.min}:`+`${time.sec}`;

if(alarmTime===currentTime)
{
    alarmRef.current.play()
    console.log("alaaarm");
}

console.log(alarmTime,currentTime)
    return (
        <>
            <h3>STOP WATCH</h3>
            <div className="timer">
                <h1>{time.hr}:{time.min}:{time.sec}:{time.mil}</h1>
            </div>
            <div className="buttons">
                <button className="btn start" onClick={start} style={{ backgroundColor: "blue" }}>start</button>
                <button className="btn stop" onClick={stop} style={{ backgroundColor: "red" }}>stop</button>
                <button className="btn restart" onClick={reset} style={{ backgroundColor: "teal" }}>reset</button>
                <button className="btn lap" style={{ backgroundColor: "white" }} onClick={nowlap}>lap</button>
            </div>
            <div className="alarm">
                <label htmlFor="time">HH:MM:SS</label>
                <input type="time" name="alarmTime" step="1" id="alarmTime" defaultValue="00:00:10" onChange={handleAlaram} />
            </div>

            <div className="laps">
                <ul className='laplist'>
                    {lap.map((v, i) => (
                        <li key={i}>
                            <span style={{ marginRight: "25px" }}>{v[0]}</span>
                            <span>{v[1]}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <h3>Alarm set:{Alarm}</h3>
            <h6>note:alarm file is 30 secound long</h6>
        </>
    )
}