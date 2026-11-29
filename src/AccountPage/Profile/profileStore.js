export async function loadProfile(uid) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ nickname: "user_" + uid, avatar: "initial" });
    }, 500);
  });
}

export async function saveProfile(uid, nickname, avatar) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 500);
  });
}
