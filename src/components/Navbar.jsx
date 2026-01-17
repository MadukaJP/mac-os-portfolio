import dayjs from "dayjs"

import { navIcons, navLinks } from "../constants"
import { useState, useEffect } from "react"


const Navbar = () => {
  const [time, setTime] = useState(null)

  useEffect(() => {
    setInterval(() => {
      setTime(dayjs().format("ddd, MMM D h:mm A"))
    }, 1000)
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


        <time>{time}</time>  
      </div>
    </nav>
  )
}

export default Navbar