export default function maskEmail(email) {
  const [local, domain = ""] = email.split("@");
  const visibleStart = Array.from(local).slice(0, 2).join("");
  const lastDot = domain.lastIndexOf(".");
  const suffix = lastDot > 0 ? domain.slice(lastDot) : "";

  return `${visibleStart}••••@••••${suffix}`;
}
