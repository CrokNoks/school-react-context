import "./App.css";
import Admin from "./components/Admin";
import Resource from "./components/Resource";
import { CreateApp } from "./components/resources/App.create";
import AppList from "./components/resources/App.list";
import fakeDataProvider from 'ra-data-fakerest';

const dataProvider = fakeDataProvider({
    apps: [
        {id:1, name: "Todo list", publicationDate: "12-12-2024", author: "Nathalie" },
        {id:2, name: "Product app", publicationDate: "13-05-2012", author: "Nathalie" },
    ],
});

function App() {
  return (
    <>
      <Admin dataProvider={dataProvider}>
        <Resource name="apps" list={AppList} create={CreateApp} />
      </Admin>
    </>
  );
}

export default App;
