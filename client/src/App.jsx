import { createBrowserRouter , RouterProvider } from 'react-router-dom';
import { Mafitness, Coaching , Supplements , HomeLayout,ProfileEdit,VideosUser,Test,PrivateRoute,SingleUser,Model3,FeedBacksUser,PrivateRouteAdmin,PrivateRouteCoach,DashboardUser,Contact,Settings,OrdersUser,AddProducts,Videos, Error,Products ,Shop,Register,AdvancedSettings,Subscribers,Live,Stats,UsersList,SingleLive,Login, Orders, Checkout, Dashboard, DashboardCaoch,  StartLive, Session,SessionUser, FeedBacks, SubscribePage,Shipped,Completed,Cancelled,Processing,EditProduct } from './pages';
import SingleProductPage from './pages/SingleProductPage';
import { PrivateRoutees ,PrivateRoutee} from './components';
import Cart from './pages/Cart';
import { action as registerAction } from './pages/Register';
import { action as LoginAction } from './pages/Login';
import { action as SingleProductAction } from './pages/SingleProductPage';
import { action as AddProductAction } from './pages/AddProducts';
import { action as EditProductAction } from './pages/EditProduct';
import { action as SubscribeAction } from './pages/SubscribePage';
import { action as profileEditAction } from './pages/ProfileEdit';
import { loader as StatsLoader } from './pages/Stats';
// import { loader as SingleProductLoader} from './pages/SingleProductPage';
import { loader as EditProductLoader } from './pages/EditProduct';
const router=createBrowserRouter([

  {
    path:'/',
    element:<HomeLayout/>,
    errorElement:<Error/>,

    children:[
      {
        index:'/',
        element: <Mafitness />,
      },
      {
        path:'coaching',
        element:<Coaching/>,
      },
      {
        path:'supplements',
        element:<Supplements/>,
      },
      {
        path:'contact',
        element:<Contact/>
      },
      {
        path:'shop',
        element:<Shop/>,
      },
      {
        path:'product/:id',
        element:<SingleProductPage/>,
        // loader:SingleProductLoader,
        action:SingleProductAction,
      },
      {
        path:'cart',
        element:<Cart/>,

      },
      {
        path:'orders',
        element:<Orders/>,
      },
      {
        path:'checkout',
        element:
        <PrivateRoutee >
        <Checkout/>
        </PrivateRoutee>
      },
      {
        path:'subscribe',
        element:<SubscribePage/>,
        action:SubscribeAction,
      }
    ],
  },
  {
    path:'live',

    element:
<PrivateRoutees ><Live/></PrivateRoutees>,
    children:[
      {
      index:true,
      action:profileEditAction,
      element:       <ProfileEdit/>
      },
      {
      path:'settings',
      element:        <Settings/>,
      },
      {
      path:'orders-user',
      element:       <OrdersUser/>,
      children:[
      {
      index:true,
      element:        <Shipped/>
      },
      {
      path:'completed',
      element:      <Completed/>
      },
      {
      path:'cancelled',
      element:       <Cancelled/>
      },
      {
      path:'processing',
      element:       <Processing/>
      }
      ]
      },

    ]
  },
  {
    path:'live2',
    element: <PrivateRoute ><SingleLive/> </PrivateRoute>,
  },
  {
    path:'habib',
    element:<Test/>
  },
  {
    path:'dashboard',
    element:<PrivateRoutees >
      <PrivateRouteAdmin>
      <Dashboard /></PrivateRouteAdmin>
      </PrivateRoutees>,
    children:[
      {
        index:true,
        element:<UsersList/>,
      },
      {
        path:'user/:id',
        element:<SingleUser/>
      },
      {
        path:'stats',
        element:<Stats/>,
        loader:StatsLoader,
      },
      {
        path:'subscribers',
        element:<Subscribers/>,
      },
      {
        path:'products',
        element:<Products/>,
      },
      {
        path:'add-Products',
        element:<AddProducts/>,
        action:AddProductAction,
      },
      {
        path:'products/:id',
        element:<EditProduct/>,
        loader:EditProductLoader,
        action:EditProductAction,
      },


          {
            path:'orders',
            element:<Orders/>,
            children:[
              {
                path:':id',
                element:<Model3/>
              }
            ]
          },
      {
        path:'advanced-settings',
        element:<AdvancedSettings/>,
      },


    ],
  },
  {
    path:'dashboard-caoch',
    element:
    <PrivateRoutees >
      <PrivateRouteCoach>
    <DashboardCaoch/>
    </PrivateRouteCoach>
    </PrivateRoutees>,
    children:[
      {
        index:true,
        element:<Videos/>
      },
      {
        path:'feedbacks',
        element:<FeedBacks/>
      },
      {
        path:'sessions',
        element:<Session/>
      },
      {
        path:'start-live',
        element:<StartLive/>
      },

    ]
  },
  {
    path:'/dashboard-user',
    element:<PrivateRoutees><DashboardUser/></PrivateRoutees>,
    children:[
      {
        index:true,
        element:<VideosUser/>
      },
      {
        path:'feedbacks',
        element:<FeedBacksUser/>
      },
      {
        path:'session',
        element:<SessionUser/>
      },

    ]
  },
  {
    path:'register',
    element:<Register/>,
    action:registerAction,
},
{
    path:'login',
    element:<Login/>,
    action:LoginAction,
},
]);
const App = () => {


  return <RouterProvider router={router} />;
}

export default App
