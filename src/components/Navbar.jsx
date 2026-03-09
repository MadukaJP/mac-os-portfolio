import dayjs from "dayjs"

import { navIcons, navLinks } from "../constants"
import { useEffect, useRef } from "react"
import { useToggleApp } from "../hooks/useToggleApp"


const Navbar = () => {
  const timeRef = useRef(dayjs().format("ddd, MMM D h:mm A"))
  const toggleApp = useToggleApp()
  

  useEffect(() => {
    const intervalId = setInterval(() => {
      timeRef.current.textContent = dayjs().format("ddd, MMM D h:mm A")
    }, 1000)

    return () => clearInterval(intervalId) // cleanup
  }, [])


  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">JohnPeter's Portfolio</p>

        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li key={id}
            onClick={() => toggleApp(type)}
            >
              <p>{name}</p>
            </li>
          ))}
        </ul>

      </div>

      <div>
        <div>
          <ul>
            {
              navIcons.map(({ id, img }) => (
                <li key={id}>
                  <img src={img} className="icon-hover" alt={`icon-${id}`} />
                </li>
              ))
            }
          </ul>
        </div>


        <time ref={timeRef}></time>
      </div>
    </nav>
  )
}

export default Navbar