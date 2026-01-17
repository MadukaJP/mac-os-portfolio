import dayjs from "dayjs"

import { navIcons, navLinks } from "../constants"
import { useEffect, useRef } from "react"


const Navbar = () => {
  const timeRef = useRef(dayjs().format("ddd, MMM D h:mm:ss A"))

  useEffect(() => {
    const intervalId = setInterval(() => {
      timeRef.current.textContent = dayjs().format("ddd, MMM D h:mm:ss A")
    }, 1000)

    return () => clearInterval(intervalId) // cleanup
  }, [])


  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">JohnPeter's Portfolio</p>

        <ul>
          {navLinks.map(({ id, name }) => (
            <li key={id}>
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