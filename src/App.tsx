import AppRouter from "./routes/AppRouter";
import WhatsAppWidget from "./components/WhatsAppWidget";

export default function App() {
  return (
    <>
      <AppRouter />
      <WhatsAppWidget />
    </>
  );
}