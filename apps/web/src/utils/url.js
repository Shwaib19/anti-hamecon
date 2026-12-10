export function splitUrl(value) {
  const match = /^(https?:\/\/)([^/?#]+)(.*)$/i.exec(value || "");
  return match ? { scheme: match[1], host: match[2], rest: match[3] } : null;
}
