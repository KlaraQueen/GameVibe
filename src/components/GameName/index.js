import { Icon, Name } from "./styled";

export default function GameName({ game }) {
  return (
    <Name>
      {game.icon && <Icon src={game.icon} alt="" />}
      <span>{game.title}</span>
    </Name>
  );
}
