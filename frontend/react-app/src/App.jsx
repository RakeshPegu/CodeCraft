import {createBrowserRouter, RouterProvider} from 'react-router'
import Register from './routes/Register';
import Login from './routes/Login';
import Home from './routes/Home'
import {Layout, AuthRequireLayout } from './components/Layout';
import ProjectForm from './routes/ProjectForm';
import ErrorPage from './routes/Error';
import Profile from './routes/Profile';
import VerifyOtp from './routes/Otp';
import { ContactFormContextProvider } from './context/cardContextProvider';

function App(){

   const router = createBrowserRouter([
    {
      path:"/",
      errorElement:<ErrorPage/>,
      element:<Layout/>,
      children:[
    {
      path:"",
      element:<Home/>
    },

   
      ]
    },
    {
      path:"/verify_otp",
      element:<VerifyOtp/>

    },
    {
      path:"/register",
      element:<Register/>
    },
    {
      path:'/login',
      element:<Login/>
    },
    {
      path:'/',
      element:<AuthRequireLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
            path:"project",
            element:<ProjectForm/>
        },
        {
          path:"profile",
          element:<Profile/>
        }
   
      ]
    }


  ])
   return (
    <ContactFormContextProvider>
       <RouterProvider router={router}/>
    </ContactFormContextProvider>
  );
}

export default App
