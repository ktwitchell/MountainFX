import { createBrowserRouter, RouterProvider, useParams } from 'react-router-dom';
import PageHome from './pages/home';
import PageProducts from './pages/products';
import PageReset from './pages/reset';
import Pedal_Empire from './pages/products/pedals/Empire';
import Pedal_BackBreaker from './pages/products/pedals/BackBreaker';
import Page_Admin_SN from './pages/admin/products/sn/sn_manager';
import RegisterPedal from './pages/admin/products/sn/register_pedal';
import QRRedirect from './pages/qr_redirect';
import LayoutDefault from './components/ui/layout/layout_default';

const router = createBrowserRouter([
  {
    path: '/',
    element: <LayoutDefault />,
    children: [
      { index: true, element: <PageHome /> },
      { path: 'products', element: <PageProducts /> },
      { path: 'products/pedals', element: <PageProducts /> },
      { path: 'products/pedals/backbreaker/v1', element: <Pedal_BackBreaker /> },
      { path: 'products/pedals/empire/v1', element: <Pedal_Empire /> },
      { path: 'admin', element: <RegisterPedal />},
      { path: 'qr/:qr_code_alias', element: <QRRedirect />},
      { path: 'reset', element: <PageReset /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
