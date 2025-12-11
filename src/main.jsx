import './index.css'
import App from './App.jsx';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import DashBoard from './componetes/page/dashboard/DashBoard';
import Team from './componetes/page/team/team';
import Contacts from './componetes/page/contacts/Contacts';
import Invoices from './componetes/page/invoices/Invoices';
import Form from './componetes/page/form/Form';
import Calendar from './componetes/page/calendar/calendar';
import Faq from './componetes/page/faq/faq';
import BarChart from './componetes/page/barChart/BarChart';
import Pie from './componetes/page/pie/pie';
import Line from './componetes/page/line/line';
import Geography from './componetes/page/geography/geography';
import NotFound from './componetes/page/NotFound/NotFound';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route index element={<DashBoard />}></Route>
      <Route path='team' element={<Team />}></Route>
      <Route path='contacts' element={<Contacts />}></Route>
      <Route path='invoices' element={<Invoices />}></Route>
      <Route path='form' element={<Form />}></Route>
      <Route path='calendar' element={<Calendar />}></Route>
      <Route path='faq' element={<Faq />}></Route>
      <Route path='bar' element={<BarChart />}></Route>
      <Route path='pie' element={<Pie />}></Route>
      <Route path='line' element={<Line />}></Route>
      <Route path='geography' element={<Geography />}></Route>
      <Route path='*' element={<NotFound />}></Route>
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router}/>
  </StrictMode>,
)
