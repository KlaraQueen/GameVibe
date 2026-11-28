import Games from "./Games";
import Header from "./Header";
import Info from "./Info";
import Sidebar from "./Sidebar";
import { Content, HomeLayout, HomePanel } from "./styled";

export default function Home() {
  return (
    <HomeLayout>
      <Header />

      <HomePanel>
        <Sidebar />

        <Content>
          <Games />
          <Info />
        </Content>
      </HomePanel>
    </HomeLayout>
  );
}
