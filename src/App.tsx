import "./App.css";
import { useToastNotification } from "./components/ToastNotification/ToastProvider";

function App() {
  const addNotification = useToastNotification();
  const handleShowNotification = () => {
    addNotification();
  };

  return (
    <main>
      <button onClick={handleShowNotification}>Show</button>
    </main>
  );
}

export default App;
