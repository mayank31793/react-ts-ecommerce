
import { useContext } from "react"
import { User } from "../context/Context"

const Auth = () => {
  const userName = useContext(User)
  return (
    <div>Auth</div>
  )
}

export default Auth