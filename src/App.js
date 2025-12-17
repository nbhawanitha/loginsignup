import './App.css';

import userIcon from './icons/user.png';
import emailIcon from './icons/email.png';
import passwordIcon from './icons/password.png';


function App() {
  return (
    <div className='container'>
      <div className='header'>
        <div className='text'>Sign-Up</div>
      </div>
      <div className='inputs'>
        <div className='input'>
          <img src={userIcon}alt=''/>
          <input type='text'/>
        </div>

        <div className='input'>
          <img src={emailIcon}alt=''/>
          <input type='email'/>
        </div>

        <div className='input'>
          <img src={passwordIcon}alt=''/>
          <input type='password'/>
        </div>
      </div>
      <div className='forgot-password'>Lost password? <span>Click here</span></div>
      <div className='sumbit-container'>
        <div className='sumbit'>Sign Up</div>
           <div className='sumbit'>Login</div>
      </div>
    </div>
  );
}

export default App;
