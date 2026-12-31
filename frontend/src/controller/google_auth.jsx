import { GoogleOAuthProvider ,GoogleLogin} from '@react-oauth/google';

const GoogloAuth = ({onSuccess}) => {
  return (
    <>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH} >
        <GoogleLogin
          onSuccess={onSuccess}
          onError={() => {
            console.log('Login Failed');
          }}
        />

      </GoogleOAuthProvider></>
  )
}

export default GoogloAuth;