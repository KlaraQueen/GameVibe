import { AvatarGroup, Choice } from "./styled";

const avatars = {
  initial: null,
  sushi: "🍣",
  cat: "🐱",
  robot: "🤖",
  gamepad: "🎮",
};

export default function AvatarPicker({
  value,
  initial,
  onChange,
  disabled,
  text,
}) {
  return (
    <AvatarGroup disabled={disabled}>
      <legend>{text.avatar}</legend>

      {Object.entries(avatars).map(([id, icon]) => (
        <Choice key={id}>
          <input
            type="radio"
            name="avatar"
            value={id}
            checked={value === id}
            aria-label={text.avatars[id]}
            onChange={() => onChange(id)}
          />
          <span aria-hidden="true">{icon ?? initial}</span>
        </Choice>
      ))}
    </AvatarGroup>
  );
}
