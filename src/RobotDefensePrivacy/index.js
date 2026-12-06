import {
  BackLink,
  Content,
  Heading,
  Page,
  Section,
  SectionHeading,
} from "./styled";

export default function RobotDefensePrivacy() {
  return (
    <Page>
      <Content aria-labelledby="robot-defense-privacy-title">
        <Heading id="robot-defense-privacy-title">
          Polityka prywatności Robot Defense
        </Heading>

        <p>
          Ta polityka dotyczy aplikacji{" "}
          <strong>Robot Defense na Androida</strong> (
          <code>pl.gamevibe.robotdefense</code>). Zasady logowania i zapisu
          postępu w grze przeglądarkowej opisuje{" "}
          <a href="/polityka-prywatnosci/">polityka prywatności GameVibe</a>.
        </p>

        <Section>
          <SectionHeading>Administratorka danych i kontakt</SectionHeading>
          <p>
            Administratorką danych osobowych przetwarzanych przez GameVibe w
            związku z aplikacją jest <strong>Karolina Kulpińska</strong>. W
            sprawach prywatności napisz na{" "}
            <a href="mailto:kontakt@gamevibe.pl">kontakt@gamevibe.pl</a>.
          </p>
        </Section>

        <Section>
          <SectionHeading>Gra bez konta i zapis lokalny</SectionHeading>
          <p>
            Aplikacja na Androida nie wymaga konta ani logowania. Ustawienia,
            rekord oraz dane lokalnego rankingu są przechowywane na urządzeniu.
            Aplikacja nie wysyła tych wyników do rankingu WWW ani nie zapisuje
            postępu na koncie Firebase.
          </p>
          <p>
            Dane lokalne pozostają na urządzeniu do czasu ich usunięcia. Możesz
            je wyczyścić w ustawieniach Androida w sekcji{" "}
            <strong>Robot Defense → Pamięć → Wyczyść dane</strong>. Spowoduje to
            utratę lokalnego rekordu i ustawień.
          </p>
        </Section>

        <Section>
          <SectionHeading>Reklamy Google AdMob</SectionHeading>
          <p>
            Aplikacja korzysta z Google AdMob do wyświetlania i pomiaru reklam,
            w tym reklam z nagrodą. Pakiet reklamowy Google może przetwarzać
            adres IP, informacje o interakcjach z aplikacją i reklamami, dane
            diagnostyczne oraz identyfikatory urządzenia lub konta, zależnie od
            konfiguracji i ustawień urządzenia. Dane mogą służyć dostarczaniu i
            pomiarowi reklam, diagnostyce oraz zapobieganiu nadużyciom.
          </p>
          <p>
            Gdy przetwarzanie do danego celu reklamowego wymaga zgody, podstawą
            jest Twoja zgoda zgodnie z art. 6 ust. 1 lit. a RODO. Zgodę możesz
            wycofać w ustawieniach prywatności reklam w aplikacji, jeśli ta
            opcja jest dostępna. W sprawie ustawień możesz również skontaktować
            się z administratorką. Wycofanie zgody nie wpływa na zgodność z
            prawem wcześniejszego przetwarzania.
          </p>
          <p>
            <a href="https://policies.google.com/technologies/partner-sites?hl=pl">
              Jak Google wykorzystuje dane w aplikacjach partnerów
            </a>
          </p>
        </Section>

        <Section>
          <SectionHeading>
            Odbiorcy danych i przekazywanie poza EOG
          </SectionHeading>
          <p>
            Dane reklamowe mogą otrzymywać Google i dostawcy technologii
            uczestniczący w obsłudze reklam. Korespondencję może przetwarzać
            dostawca poczty SEOhost.
          </p>
          <p>
            Korzystanie z usług Google może wiązać się z przetwarzaniem danych
            poza Europejskim Obszarem Gospodarczym. Informacje o stosowanych
            mechanizmach przekazywania danych znajdziesz w{" "}
            <a href="https://policies.google.com/privacy?hl=pl">
              polityce prywatności Google
            </a>
            . O informacje dotyczące zabezpieczeń i sposobu uzyskania ich kopii
            możesz poprosić administratorkę.
          </p>
        </Section>

        <Section>
          <SectionHeading>Korespondencja i czas przechowywania</SectionHeading>
          <p>
            Jeśli do nas napiszesz, przetwarzamy Twój adres e-mail i treść
            wiadomości przez czas potrzebny do obsługi sprawy. Podstawą jest
            prawnie uzasadniony interes w obsłudze korespondencji zgodnie z art.
            6 ust. 1 lit. f RODO. Dane możemy zachować dłużej, jeśli jest to
            potrzebne do wykonania obowiązku prawnego lub ustalenia, dochodzenia
            albo obrony roszczeń.
          </p>
          <p>
            Okresy przechowywania danych przez Google zależą od rodzaju danych i
            celu ich przetwarzania. Szczegóły opisuje{" "}
            <a href="https://policies.google.com/technologies/retention?hl=pl">
              informacja Google o przechowywaniu danych
            </a>
            .
          </p>
        </Section>

        <Section>
          <SectionHeading>Twoje prawa</SectionHeading>
          <p>
            Możesz poprosić o dostęp do danych, ich sprostowanie, usunięcie lub
            ograniczenie przetwarzania. W przypadkach przewidzianych przez RODO
            możesz także wnieść sprzeciw albo zażądać przeniesienia danych. Masz
            prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.
          </p>
          <p>
            Wnioski dotyczące danych przetwarzanych przez GameVibe kieruj na{" "}
            <a href="mailto:kontakt@gamevibe.pl">kontakt@gamevibe.pl</a>.
          </p>
        </Section>

        <BackLink href="/">Wróć do GameVibe</BackLink>
      </Content>
    </Page>
  );
}
