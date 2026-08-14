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
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
        <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <div className="sign-in">
            <h1 className="mb-6 text-2xl font-bold text-gray-900">Sign In</h1>
            <form onSubmit={handleSignIn} className="flex flex-col gap-4">
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Username"
                className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                placeholder="Password"
                className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="mt-2 h-10 w-full rounded-md bg-blue-600 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700"
              >
                Sign In
              </button>
            </form>
          </div>
          <div className="sign-up mt-6 border-t border-gray-200 pt-6">
            <h1 className="text-2xl font-bold text-gray-900">Sign Up</h1>
          </div>
        </div>
      </div>
    </>
  )
}

export default Auth