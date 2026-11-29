import accountLabels from "../data/accountLabels";
import myGamesLabels from "../data/myGamesLabels";
import Header from "../Home/Header";
import { useLanguage } from "../Language";
import MyGames from "./MyGames";
import Profile from "./Profile";
import SignOut from "./SignOut";
import { AccountMain, AccountShell } from "./styled";
import useAccountUser from "./useAccountUser";

export default function AccountPage() {
  const { language } = useLanguage();
  const { user, ready } = useAccountUser();
  const text = accountLabels[language] ?? accountLabels.pl;
  const gamesText = myGamesLabels[language] ?? myGamesLabels.pl;

  return (
    <AccountShell>
      <Header />

      <AccountMain aria-labelledby="account-title">
        <a href="/#gry">{text.back}</a>
        <h1 id="account-title">{text.title}</h1>

        {!ready && <p role="status">{text.loading}</p>}
        {ready && !user && <p>{text.signIn}</p>}

        {user && (
          <>
            <Profile key={user.uid} user={user} text={text} />
            <MyGames key={user.uid} uid={user.uid} text={gamesText} />
            <SignOut key={`sign-out-${user.uid}`} text={text} />
          </>
        )}
      </AccountMain>
    </AccountShell>
  );
}
