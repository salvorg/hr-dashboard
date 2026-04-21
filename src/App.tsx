import {BrowserRouter as Router} from 'react-router-dom';
import {Provider} from "react-redux";
import {store} from "@/store";
import {AppRoutes} from './routes';
import {Toaster} from "sonner";

function App() {
    return (
        <Provider store={store}>
            <Router>
                <div className="min-h-screen bg-gray-50">
                    <AppRoutes/>
                </div>
            </Router>
            <Toaster position="top-center" richColors />
        </Provider>
    );
}

export default App;