import Games from "./Games";
import Header from "./Header";
import Info from "./Info";
import { HomePanel } from "./styled";

export default function Home() {
  return (
    <HomePanel>
      <Header />
      <Games />
      <Info />
    </HomePanel>
  );
}
