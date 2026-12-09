import { RouterProvider } from 'react-router';
import { router } from './routes';

if (typeof document !== 'undefined') {
  document.title = 'ZAHRA PEINTURE - غسيل السيارات بالبخار';
}

export default function App() {
  return <RouterProvider router={router} />;
}