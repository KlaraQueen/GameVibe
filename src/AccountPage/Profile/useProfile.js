import { useEffect, useState } from "react";
import { loadProfile, saveProfile } from "./profileStore";

export default function useProfile(uid) {
  const [nickname, setNickname] = useState("");
  const [avatar, setAvatar] = useState("initial");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    loadProfile(uid)
      .then((profile) => {
        if (!active) return;

        setNickname(profile?.nickname ?? "");
        setAvatar(profile?.avatar ?? "initial");
        setStatus("idle");
      })
      .catch(() => {
        if (active) setStatus("loadError");
      });

    return () => {
      active = false;
    };
  }, [uid]);

  async function save(event) {
    event.preventDefault();
    if (status === "saving") return;

    const nextNickname = nickname.trim().toLowerCase();

    if (!/^[a-z0-9_]{3,20}$/.test(nextNickname)) {
      setStatus("invalid");
      return;
    }

    setStatus("saving");

    try {
      const saved = await saveProfile(uid, nextNickname, avatar);

      if (!saved) {
        setStatus("taken");
        return;
      }

      setNickname(nextNickname);
      setStatus("saved");
    } catch {
      setStatus("saveError");
    }
  }

  return { nickname, avatar, status, setNickname, setAvatar, save };
}
