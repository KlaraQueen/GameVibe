import styled from "styled-components";

export const AvatarGroup = styled.fieldset`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;

  > legend {
    margin-bottom: 8px;
    padding: 0;
  }
`;

export const Choice = styled.label`
  position: relative;

  > input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  > span {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid #788391;
    border-radius: 12px;
    font-size: 1.25rem;
  }

  > input:checked + span {
    border-color: #edbf88;
    background: #edbf88;
    color: #222;
  }

  > input:focus-visible + span {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`;
