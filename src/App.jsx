// ===app.jsx===

import "./App.css";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import Contact from "./Contact";
import About from "./About";
import ServicePage from "./ServicePage";
import History from "./History";
import Team from "./Team";
import Faq from "./Faq";
import Shop from "./Shop";
import Element from "./Element";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import ElementalAna from "./ElementalAna";
import Gridview from "./Gridview";
import Blogview from "./Blogview";
import ChemicalRes from "./ChemicalRes";
import PathoTest from "./PathoTest";
import ArtiInte from "./ArtiInte";
import HealthCare from "./HealthCare";
import Diabetes from "./Diabetes";
import Robotics from "./Robotics";
import PathologyTest from "./PathologyTest";
import Alternative from "./Alternative";

function App() {
  return (
    <div className="App">
      <Router>
        <Switch>
          <Route path="/blogmasonryview">
            <Blogview></Blogview>
          </Route>
          <Route path="/masonryview">
            <Gridview></Gridview>
          </Route>
          <Route path="/alternativeenergy">
            <Alternative></Alternative>
          </Route>
          <Route path="/patholohytestings">
            <PathologyTest></PathologyTest>
          </Route>
          <Route path="/advancedrobotics">
            <Robotics></Robotics>
          </Route>
          <Route path="/diabetestesting">
            <Diabetes></Diabetes>
          </Route>
          <Route path="/healthcarelabs">
            <HealthCare></HealthCare>
          </Route>
          <Route path="/artificialintelligence">
            <ArtiInte></ArtiInte>
          </Route>
          <Route path="/pathologytesting">
            <PathoTest></PathoTest>
          </Route>
          <Route path="/chemicalresearch">
            <ChemicalRes></ChemicalRes>
          </Route>
          <Route path="/elementalanalysis">
            <ElementalAna></ElementalAna>
          </Route>
          <Route path="/element">
            <Element></Element>
          </Route>
          <Route path="/shop">
            <Shop></Shop>
          </Route>
          <Route path="/faq">
            <Faq></Faq>
          </Route>
          <Route path="/ourteam">
            <Team></Team>
          </Route>
          <Route path="/ourhistory">
            <History></History>
          </Route>
          <Route path="/aboutus">
            <About></About>
          </Route>
          <Route path="/contact">
            <Contact></Contact>
          </Route>
          <Route path="/ourservice">
            <ServicePage></ServicePage>
          </Route>
          <Route path="/service">
            <ServicePage></ServicePage>
          </Route>
          <Route path="/">
            <Home></Home>
          </Route>
        </Switch>
      </Router>
    </div>
  );
}

export default App;

// Rs33eHODvLCOWzaL
