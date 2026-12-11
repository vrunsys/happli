import { HandleSSOCallback, useSignIn } from '@clerk/react'
import { useNavigate, useSearchParams, Navigate } from 'react-router'

export default function CallBack() {
  const navigate = useNavigate()
  const { signIn } = useSignIn()
  const [searchParams] = useSearchParams()

  // Cancel on Google's consent screen comes back as a failed verification
  // (code oauth_access_denied). HandleSSOCallback doesn't navigate on that and
  // leaves the user stuck here, so bail out before rendering it.
  const urlError = searchParams.get('error')
  const verifyError = signIn.firstFactorVerification.error
  if (urlError || verifyError) {
    const denied =
      urlError === 'access_denied' || verifyError?.code === 'oauth_access_denied'
    return <Navigate to={`/auth?error=${denied ? 'denied' : 'cancelled'}`} replace />
  }

  return (
    <HandleSSOCallback
      navigateToApp={({ session, decorateUrl }) => {
        if (session?.currentTask) {
          navigate('/auth/continue', { replace: true })
          return
        }
        const url = decorateUrl('/')
        // decorateUrl can return an absolute URL
        if (url.startsWith('http')) window.location.href = url
        else navigate(url, { replace: true })
      }}
      // Google-only app: reaching here means cancelled / failed
      navigateToSignIn={() => navigate('/auth?error=cancelled', { replace: true })}
      // Missing fields on sign-up (if you collect any)
      navigateToSignUp={() => navigate('/auth/continue', { replace: true })}
    />
  )
}