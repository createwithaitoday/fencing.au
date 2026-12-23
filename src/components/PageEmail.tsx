import { emailForPath } from "@/data/site";

export function PageEmail({ path }: { path: string }) {
  const email = emailForPath(path);
  return (
    <p className="page-email">
      {email.label}: <a href={`mailto:${email.address}`}>{email.address}</a>
    </p>
  );
}
