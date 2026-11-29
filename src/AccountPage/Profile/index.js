import AvatarPicker from "./AvatarPicker";
import maskEmail from "./maskEmail";
import { Email, Field, Panel, ProfileForm, SaveButton } from "./styled";
import useProfile from "./useProfile";

export default function Profile({ user, text }) {
  const { nickname, avatar, status, setNickname, setAvatar, save } = useProfile(
    user.uid,
  );

  const isSaving = status === "saving";

  return (
    <Panel aria-labelledby="profile-title">
      <h2 id="profile-title">{text.profile}</h2>

      {user.email && (
        <Email>
          <span>{text.email}</span>
          <span>{maskEmail(user.email)}</span>
        </Email>
      )}

      {status === "loading" && <p role="status">{text.loading}</p>}
      {status === "loadError" && <p role="alert">{text.loadError}</p>}

      {status !== "loading" && status !== "loadError" && (
        <ProfileForm onSubmit={save}>
          <Field>
            {text.nickname}
            <input
              type="text"
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              aria-describedby="nickname-hint"
              maxLength={20}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              disabled={isSaving}
              required
            />
            <small id="nickname-hint">{text.nicknameHint}</small>
          </Field>

          <AvatarPicker
            value={avatar}
            initial={nickname.trim().charAt(0).toUpperCase() || "?"}
            onChange={setAvatar}
            disabled={isSaving}
            text={text}
          />

          <SaveButton type="submit" disabled={isSaving}>
            {isSaving ? text.saving : text.save}
          </SaveButton>

          <div role="status">
            {["saved", "taken", "invalid", "saveError"].includes(status) &&
              text[status]}
          </div>
        </ProfileForm>
      )}
    </Panel>
  );
}
