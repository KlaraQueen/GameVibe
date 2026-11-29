import {
  doc,
  getDocFromServer,
  getFirestore,
  runTransaction,
} from "firebase/firestore";

export async function loadProfile(uid) {
  const db = getFirestore();
  const profileRef = doc(db, "playerProfiles", uid);
  const snapshot = await getDocFromServer(profileRef);

  return snapshot.exists() ? snapshot.data() : null;
}

export async function saveProfile(uid, nickname, avatar) {
  const db = getFirestore();
  const normalizedNickname = nickname.trim().toLowerCase();
  const profileRef = doc(db, "playerProfiles", uid);
  const nicknameRef = doc(db, "playerNicknames", normalizedNickname);

  return runTransaction(db, async (transaction) => {
    const profile = await transaction.get(profileRef);
    const reservation = await transaction.get(nicknameRef);

    if (reservation.exists() && reservation.data().uid !== uid) {
      return false;
    }

    const previousNickname = profile.data()?.nickname;

    if (!reservation.exists()) {
      transaction.set(nicknameRef, { uid });
    }

    transaction.set(profileRef, {
      nickname: normalizedNickname,
      avatar,
    });

    if (previousNickname && previousNickname !== normalizedNickname) {
      transaction.delete(doc(db, "playerNicknames", previousNickname));
    }

    return true;
  });
}
