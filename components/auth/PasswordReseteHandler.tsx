'use client'

import { useState } from "react"
import ValidateTokenForm from "./ValidateTokenForm"
import ResetPasswordForm from "./ResetPasswordForm"




export default function PasswordReseteHandler() {
    const [isValidToken, setIsvalidToken] = useState(false)
    const [token, setToken] = useState('') 
    return (
       <>
        {!isValidToken ? 
            <ValidateTokenForm
                setIsValidToken={setIsvalidToken}
                token={token}
                setToken={setToken}
            /> : 
            <ResetPasswordForm
                token={token}
            />}
       </>
    )
}
