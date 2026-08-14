import { useState } from "react"
import { postLoginUser } from "../api/authApi"
import { useNavigate } from "react-router-dom"

const Auth = () => {
  const [userName,setUserName] = useState<string>('')
  const [userPassword,setUserPassword] = useState<string>('')
  const navigate = useNavigate()

  const handleSignIn = (e:React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('dd',e)
    postLoginUser(userName,userPassword).then(res => {
      if(res.status == 200){
        console.log(res)
        localStorage.setItem("accessToken", res.data.accessToken);
        localStorage.setItem("refreshToken", res.data.refreshToken);
        navigate('/')
      }
    })
  }

  return (
    <>
      <div>
        <div className="sign-in">
          <h1>Sign In</h1>
          <form onSubmit={handleSignIn}>
          <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)}  />
          <input type="password" value={userPassword} onChange={(e) => setUserPassword(e.target.value)} />
          <button type="submit">Sign In</button>
          </form>
        </div>
        <div className="sign-up">
          <h1>Sign Up</h1>
        </div>
      </div>
    </>
  )
}

export default Auth