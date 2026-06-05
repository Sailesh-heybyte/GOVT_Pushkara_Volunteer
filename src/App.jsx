import ErrorBoundary from "@/components/ErrorBoundary";
import EmergencySOS from "@/pages/EmergencySOS";

function App() {
  return (
    <ErrorBoundary>
      <EmergencySOS />
    </ErrorBoundary>
  );
}

export default App;
