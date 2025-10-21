import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Order from './pages/Order'; // added

const App: React.FC = () => {
  return (
    <Router>
      <>
        <Header />
        <main className="container">
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/order/:id" component={Order} /> {/* new route */}
          </Switch>
        </main>
      </>
    </Router>
  );
};

export default App;