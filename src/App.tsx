import { ToastProvider } from "./components/ToastProvider";
import ContactsDashboard from "./pages/ContactsDashboard";

function App() {
  return (
    <ToastProvider>
      <ContactsDashboard />
    </ToastProvider>
  );
}

export default App;
